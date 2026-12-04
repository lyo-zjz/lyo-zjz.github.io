"""Build the editorial diagrams. Positions express ownership; routing avoids nodes and titles."""
import base64
import heapq
import math
import re
import subprocess
import tempfile
from collections import Counter
from pathlib import Path
from xml.sax.saxutils import escape

HERE = Path(__file__).resolve().parent
ASSETS = HERE.parents[1] / 'src/public/project-homepage'
WIDTH, HEIGHT, STEP = 2120, 860, 10

def render(slug, title, groups, nodes, edges, icon=None, pulse=False, size=(WIDTH,HEIGHT), routes=None):
    regions, lines, boxes = [], [], []
    width,height=size
    routes=routes or {}
    geometry={}
    keep_clear=[]
    routed={}
    blocked, traffic = set(), Counter()
    def obstacle(x, y, w, h, gap):
        for px in range(math.ceil((x-gap)/STEP)*STEP, int(x+w+gap)+1, STEP):
            for py in range(math.ceil((y-gap)/STEP)*STEP, int(y+h+gap)+1, STEP):
                blocked.add((px,py))
    for key, label, x,y,w,h in groups:
        cx, cy = x+w/2, y+24
        # Captions may sit near a region boundary but must never erase its border.
        keep_clear.extend([(x-1,y-1,x+w+1,y+1),(x-1,y+h-1,x+w+1,y+h+1),
                           (x-1,y,x+1,y+h),(x+w-1,y,x+w+1,y+h)])
        title_width=len(label)*11
        obstacle(cx-title_width/2,cy-15,title_width,30,12)
        keep_clear.append((cx-title_width/2, cy-17, cx+title_width/2, cy+17))
        regions.append(f'<g id="group-{key}" class="region"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="0" fill="#fcfcfc" stroke="#888888" stroke-width="1"/><text x="{cx}" y="{cy}" font-size="18" font-weight="600">{escape(label)}</text></g>')
    icon_data = ''
    if icon:
        with tempfile.TemporaryDirectory() as tmp:
            thumb = Path(tmp)/'node.png'
            subprocess.run(['sips','-Z','96',str(ASSETS/slug/'app-icon.png'),'--out',str(thumb)],check=True,stdout=subprocess.DEVNULL)
            icon_data=base64.b64encode(thumb.read_bytes()).decode()
    ports={}
    for i,(key,label,cx,cy,w,sub) in enumerate(nodes):
        w = math.ceil(w / (2*STEP)) * 2*STEP
        h = 120 if key==icon else 60
        x,y=cx-w//2,cy-h//2
        geometry[key]=(cx,cy,w,h)
        keep_clear.append((x-3,y-3,x+w+3,y+h+3))
        obstacle(x,y,w,h,6)
        ports[key]=[((x,cy),(-STEP,0)),((x+w,cy),(STEP,0)),((cx,y),(0,-STEP)),((cx,y+h),(0,STEP))]
        ty=cy+28 if key==icon else cy-10 if sub else cy
        badge=f'<image x="{cx-24}" y="{cy-38}" width="48" height="48" href="data:image/png;base64,{icon_data}"/>' if key==icon else ''
        secondary=f'<text x="{cx}" y="{cy+12}" font-size="14">{escape(sub)}</text>' if sub else ''
        animation=(f'<animate attributeName="stroke-width" values="1;3;1;1" keyTimes="0;0.03;0.08;1" begin="{i*0.41:.2f}s" dur="18s" repeatCount="indefinite"/>' if pulse else '')
        boxes.append(f'<g id="node-{key}" class="node"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="0" fill="#eeeeee" stroke="#999999" stroke-width="1">{animation}</rect>{badge}<text x="{cx}" y="{ty}" font-size="17" font-weight="600">{escape(label)}</text>{secondary}</g>')
    axis_use = Counter() if pulse else None
    # Reserve authored corridors first, so automatic segments can avoid crossing them.
    order = sorted(enumerate(edges), key=lambda item: item[1][:2] not in routes)
    for edge_index, (a,b,dashed) in order:
        if (a,b) in routes:
            first, bends, last = routes[a,b]
            route = [port(geometry[a],first), *bends, port(geometry[b],last)]
        else:
            route = find_route(ports[a],ports[b],blocked,traffic,size,axis_use)
        simple=[route[0]]
        for i in range(1,len(route)-1):
            p,q,r=route[i-1:i+2]
            if (p[0]==q[0]==r[0]) or (p[1]==q[1]==r[1]): continue
            simple.append(q)
        simple.append(route[-1])
        for (x,y),(xx,yy) in zip(simple,simple[1:]):
            if x!=xx and y!=yy:
                raise ValueError(f'Diagonal {a} → {b}: {(x,y),(xx,yy)}')
            dx=(xx>x)-(xx<x)
            dy=(yy>y)-(yy<y)
            while (x,y)!=(xx,yy):
                nx=x+dx*min(STEP,abs(xx-x))
                ny=y+dy*min(STEP,abs(yy-y))
                traffic[tuple(sorted(((x,y),(nx,ny))))]+=1
                if axis_use is not None:
                    gx,gy=round(x/STEP)*STEP,round(y/STEP)*STEP
                    axis_use[gx,gy,'v' if dx==0 else 'h']+=1
                x,y=nx,ny
        routed[a,b]=simple
        path='M '+' L '.join(f'{x} {y}' for x,y in simple)
        dash=' stroke-dasharray="6 5"' if dashed else ''
        lines.append(f'<path id="edge-{a}-{b}" class="edge" data-from="{a}" data-to="{b}" d="{path}" fill="none" stroke="#666666" stroke-width="1.5"{dash} marker-end="url(#arrow)"/>')
        if pulse:
            phase=(edge_index+1)/(len(edges)+3)
            end=phase+1.8/(len(edges)+3)
            times=f'0;{phase:.4f};{end:.4f};1'
            lines.append(f'<path d="{path}" pathLength="100" fill="none" stroke="#444444" stroke-width="3" stroke-dasharray="16 125" stroke-dashoffset="16" opacity="0"><animate attributeName="stroke-dashoffset" keyTimes="{times}" values="16;16;-100;-100" dur="18s" repeatCount="indefinite"/><animate attributeName="opacity" keyTimes="{times}" values="0;1;0;0" dur="18s" repeatCount="indefinite"/></path>')
    captions = edge_captions(slug,routed,keep_clear,size)
    name='project-rag.svg' if pulse else f'project-{slug}-architecture.svg'
    # WebKit centers text runs when the baseline is explicit on each text element.
    body='\n'.join(regions+lines+boxes+captions).replace('<text ', '<text dominant-baseline="central" ')
    (ASSETS/name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title">\n<title id="title">{escape(title)}</title><rect width="{width}" height="{height}" fill="#ffffff"/>\n<defs><marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#444444"/></marker></defs>\n<g font-family="OpenAI Sans" text-anchor="middle" dominant-baseline="central" fill="#222222">\n'+body+'\n</g></svg>\n')

def port(box, anchor):
    side,offset=anchor
    x,y,w,h=box
    return {'L':(x-w//2,y+offset),'R':(x+w//2,y+offset),
            'T':(x+offset,y-h//2),'B':(x+offset,y+h//2)}[side]


CAPTIONS = {
    'cartofolio': {('assets','sort'):'media',('datum','verify'):'same datum',
                   ('verify','pin'):'matched',('verify','review'):'conflict',
                   ('resorts','tiers'):'cross-list match',('fix','project'):'WGS84',
                   ('project','app'):'GCJ-02'},
    'swiftui-ios': {('extract','manifest'):'symbol graph',('manifest','snapshot'):'manifests',
                    ('snapshot','gallery'):'snapshot',('example','gallery'):'example ID',
                    ('gallery','preview'):'live render',('gallery','capture'):'captures'},
    'cards': {('issuer','review'):'official refs',('review','firefly'):'optional gen',
              ('candidates','background'):'selected bytes',('background','assembly'):'bg token',
              ('layout','assembly'):'elements + z-order',('qa','release'):'QA gate',
              ('release','wallet'):'card-face ID',('qa','review'):'rework'},
}


def edge_captions(slug,routed,keep_clear,size):
    # Offset captions from their own line as well. The white backing is cosmetic:
    # no connector should pass underneath a label.
    segments=[]
    for path in routed.values():
        for (x,y),(xx,yy) in zip(path,path[1:]):
            segments.append((min(x,xx)-2,min(y,yy)-2,max(x,xx)+2,max(y,yy)+2))
    def intersects(a,b):
        return a[0]<b[2] and b[0]<a[2] and a[1]<b[3] and b[1]<a[3]
    result=[]
    for edge,text in CAPTIONS.get(slug,{}).items():
        path=routed[edge]
        w=len(text)*8+14
        choices=[]
        for (x,y),(xx,yy) in zip(path,path[1:]):
            horizontal=y==yy
            length=abs(xx-x)+abs(yy-y)
            for fraction in (.5,.35,.65,.2,.8,.05,.95,0,1):
                for offset in (-16,16,-32,32,-48,48,-60,60):
                    cx=x+(xx-x)*fraction+(0 if horizontal else (1 if offset>0 else -1)*(w/2+abs(offset)-11))
                    cy=y+(yy-y)*fraction+(offset if horizontal else 0)
                    rect=(cx-w/2,cy-10,cx+w/2,cy+10)
                    if rect[0]<3 or rect[1]<3 or rect[2]>size[0]-3 or rect[3]>size[1]-3: continue
                    if not any(intersects(rect,other) for other in keep_clear+segments):
                        choices.append((min(length,300) - abs(fraction-.5)*60 + 30*horizontal - 2*abs(offset),rect,cx,cy))
        if not choices: raise ValueError(f'No caption space for {edge}')
        _,rect,cx,cy=max(choices,key=lambda choice:choice[0])
        keep_clear.append(rect)
        result.append(f'<g class="edge-label" data-edge="{edge[0]}-{edge[1]}"><rect x="{rect[0]}" y="{rect[1]}" width="{w}" height="20" fill="#ffffff"/><text x="{cx}" y="{cy}" font-size="14">{escape(text)}</text></g>')
    return result


def find_route(starts, targets, obstacles, traffic, size, axis_use):
    # Multi-source A* considers four ports on each box. Turns and shared
    # segments cost more than an extra grid step.
    directions=[(STEP,0),(0,STEP),(-STEP,0),(0,-STEP)]
    destinations={(x+dx,y+dy):((x,y),(-dx,-dy)) for (x,y),(dx,dy) in targets}
    def estimate(x,y):
        return min(abs(x-tx)+abs(y-ty) for tx,ty in destinations)//STEP
    queue=[]; costs={}; parent={}
    for (x,y),(dx,dy) in starts:
        state=(x+dx,y+dy,dx,dy)
        if state[:2] in obstacles: continue
        cost=0 if dx==STEP else 2
        costs[state]=cost; parent[state]=(x,y)
        heapq.heappush(queue,(cost+estimate(*state[:2]),cost,state))
    while queue:
        _,cost,state=heapq.heappop(queue)
        if costs.get(state)!=cost: continue
        x,y,dx,dy=state
        if (x,y) in destinations:
            port,final_dir=destinations[x,y]
            if final_dir!=(-dx,-dy):
                path=[port]
                while len(state)==4:
                    path.append(state[:2]);state=parent[state]
                return [state]+path[::-1]
        for ex,ey in directions:
            nx,ny=x+ex,y+ey
            if (ex,ey)==(-dx,-dy) or (nx,ny) in obstacles: continue
            if not (10<=nx<=size[0]-10 and 10<=ny<=size[1]-10): continue
            step=1+5*((dx,dy)!=(ex,ey))+7*traffic[tuple(sorted(((x,y),(nx,ny))))]
            if axis_use is not None:
                step += 18 * min(1,axis_use[nx,ny,'h' if ex==0 else 'v'])
            new=cost+step; key=(nx,ny,ex,ey)
            if new<costs.get(key,math.inf):
                costs[key]=new;parent[key]=state
                heapq.heappush(queue,(new+estimate(nx,ny),new,key))
    raise ValueError('No clear orthogonal path')

def connections(spec):
    return [(a,b,op=='~') for a,op,b in re.findall(r'(\w+)([>~])(\w+)',spec)]

def cartofolio():
    render('cartofolio', 'Cartofolio · building a verified China discovery map', [
        ('media','Hotel photography',20,20,1310,420),
        ('locations','China location verification',20,460,1310,370),
        ('lists','Guide distinctions and editorial research',1360,20,740,300),
        ('map','China discovery map',1360,350,740,480),
    ], [
        ('assets','Property media',160,250,235,''),
        ('sort','Agent curation',470,250,220,'Acquire and sort photos'),
        ('property','Property and shared spaces',800,100,258,''),
        ('room','Guest room',800,180,230,''),
        ('bath','Guest-room bathroom',800,250,230,''),
        ('suite','Suite',800,320,230,''),
        ('suitebath','Suite bathroom',800,390,230,''),
        ('gallery','Property gallery',1150,250,235,'Keep each room with its bath'),
        ('local','Local map provider',180,550,235,'AMap point of interest'),
        ('official','First-party location',180,640,235,'Property or venue'),
        ('third','Third-party platforms',180,740,235,'Independent place listings'),
        ('datum','Align coordinate systems',500,640,240,'WGS84 and GCJ-02'),
        ('verify','Reconcile the place',820,640,220,'Name, address and position'),
        ('pin','Verified venue pin',1150,600,245,'AMap coordinates'),
        ('review','Review disagreement',1150,760,245,''),
        ('dining','Michelin and Black Pearl',1540,110,265,'Restaurant listings'),
        ('awards','Guide distinctions',1920,110,240,'Keep the issuing guide'),
        ('resorts','Resort lists',1540,240,265,'Match the same destination'),
        ('tiers','Editorial resort tiers',1920,240,240,'Combine list evidence'),
        ('records','Published snapshots',1540,540,240,'Hotel, dining and culture'),
        ('app','Cartofolio',1920,540,250,''),
        ('fix','Core Location fix',1540,740,240,'Original GPS coordinates'),
        ('project','AMap GPS conversion',1920,740,250,'Project for display'),
    ], connections('assets>sort sort>property sort>room sort>bath sort>suite sort>suitebath '
                   'property>gallery room>gallery bath>gallery suite>gallery suitebath>gallery '
                   'local>datum official>datum third>datum datum>verify verify>pin verify~review '
                   'dining>awards resorts>tiers gallery>records pin>records awards>records '
                   'records>app fix>project project>app'), 'app',
        routes={('awards','records'):(('R',0),[(2070,110),(2070,330),(1540,330)],('T',0))})

def swift():
    render('swiftui-ios','SwiftUI iOS · declaration evidence, shared lookup and native examples',[
        ('sdk','SDK evidence',300,30,750,320),('build','Catalog publication',1090,30,990,320),
        ('lookup','Human and agent discovery',300,420,750,380),('reader','Native handbook',1090,420,990,380)],[
        ('app','SwiftUI iOS',140,430,220,''),
        ('sdk','Installed iOS SDK',480,190,260,'Framework ownership'),('extract','Symbol graph extraction',850,190,310,'Declaration identity'),
        ('manifest','Catalog manifests',1310,190,300,'Examples, states and decisions'),('snapshot','Bundled snapshot',1790,190,310,'Read-only projection'),
        ('human','Library and Search',490,550,270,'Framework or Design'),('agent','Agent source lookup',490,700,270,'Versioned manifests and code'),
        ('example','Shared example ID',810,600,270,'One identity across indexes'),
        ('gallery','Gallery entry',1380,600,280,'Published state evidence'),('preview','Compiled native demo',1800,530,310,'Live interaction'),
        ('capture','Device-state images',1800,690,310,'Captured presentation')],
        connections('app>human app>agent sdk>extract extract>manifest manifest>snapshot agent>manifest manifest>example human>example example>gallery snapshot>gallery gallery>preview gallery>capture'),'app')

def cards():
    render('cards','Cards · issuer review, reusable layers and release authority',[
        ('acquire','Acquisition and bank review',20,190,600,420),('produce','Production candidates',670,50,660,310),
        ('tokens','Tokenized card components',670,420,660,380),('release','Assembly, QA and wallet handoff',1380,190,720,610)],[
        ('issuer','Issuer evidence',140,340,200,'Official catalog and faces'),('review','Bank-scoped review',480,340,230,'Identity, references and color'),
        ('firefly','Firefly MCP',840,180,250,'Optional authoring surface'),('candidates','Candidate selection',1150,270,280,'Exact image bytes'),
        ('background','Background token',860,550,280,'Bank, product and variant'),('element','Reusable element token',1160,550,270,'Shared asset identity'),
        ('layout','Face geometry',1160,710,270,'Position, size and z-order'),('assembly','2D face assembly',1570,550,290,'Background plus ordered elements'),
        ('qa','Human QA',1570,340,240,'Approve exact assembly'),('release','Current release',1910,340,280,'QA-gated contract'),
        ('studio','3D studio showcase',1570,720,290,'Presentation of card faces'),('wallet','Auvren card-face ID',1910,550,280,'Consumer handoff')],
        connections('issuer>review review>candidates review~firefly firefly>candidates candidates>background candidates~element element>layout layout>assembly background>assembly assembly>qa qa>release qa~review assembly~studio release~wallet'), routes={
            ('qa','review'):(('T',0),[(1570,20),(480,20)],('T',0)),
            ('candidates','background'):(('B',-60),[(1090,390),(860,390)],('T',0)),
            ('candidates','element'):(('B',60),[(1210,390),(1250,390)],('T',90)),
            ('background','assembly'):(('B',0),[(860,630),(1370,630),(1370,550)],('L',0)),
            ('layout','assembly'):(('R',0),[(1390,710),(1390,575)],('L',25)),
        })

def rag():
    text=(HERE/'rag-memory.mmd').read_text()
    frames={'GW':(20,110,490,335),'RET':(550,110,1310,355),'CAP':(20,510,490,355),
            'PIPE':(550,510,1310,355),'GOV':(1900,110,555,755)}
    positions={'AG':(140,340,180),'MCP':(370,340,210),'PACK':(140,210,210),
        'L0':(710,310,200),'L1':(960,310,200),'L2':(1240,310,220),
        'MEM':(1610,210,260),'KNW':(1610,310,260),'SKL':(1610,410,260),
        'BUF':(350,620,250),'BFL':(180,750,290),'ARC':(350,810,250),
        'W':(710,620,220),'RV':(940,720,190),'PR':(1170,720,210),'IN':(1190,610,210),
        'AU':(1600,610,220),'LP':(1670,770,210),'OPS':(1030,810,250),
        'TEL':(2180,260,350),'FALS':(2180,600,370),'RED':(2180,790,380)}
    # Upper corridor: domain reads enter separate top ports of the context pack.
    # Return to the agent is local. Evaluation feedback travels outside the worker band.
    routes={
        ('PACK','AG'):(('B',0),[],('T',0)),
        ('PACK','TEL'):(('R',0),[(490,210),(490,92),(2415,92),(2415,240)],('R',-20)),
        ('MCP','BUF'):(('B',0),[(370,475),(490,475),(490,565),(350,565)],('T',0)),
        ('IN','L2'):(('R',0),[(1460,610),(1460,480),(1310,480)],('B',70)),
        ('RED','PR'):(('B',70),[(2250,925),(1200,925)],('B',30)),
        ('LP','OPS'):(('B',60),[(1730,895),(1110,895)],('B',80)),
        ('TEL','LP'):(('L',0),[(1880,260),(1880,760)],('R',-10)),
        ('FALS','LP'):(('B',0),[(2180,745),(1800,745),(1800,780)],('R',10)),
    }
    for j,domain in enumerate(('MEM','KNW','SKL')):
        y=positions[domain][1]
        outside=1770+30*j
        roof=75-22*j
        entrance=105-28*j
        routes[domain,'PACK']=(('R',-10),[(outside,y-10),(outside,roof),(entrance,roof)],('T',entrance-140))
        # The three governance replies enter domain-specific right ports using
        # parallel outer tracks; promotion and retrieval enter on the left.
        track=1960-18*j
        routes['RED',domain]=(('L',-16+j*16),[(track,774+j*16),(track,y+12)],('R',12))
    groups=[(key,label,*frames[key]) for key,label in re.findall(r'^\s*subgraph (\w+)\["([^"]+)"\]',text,re.M)]
    nodes=[(key,label,*positions[key],'') for key,label in re.findall(r'^\s*(\w+)\["([^"]+)"\]',text,re.M)]
    edges=[(a,b,arrow=='-.->') for a,arrow,b in re.findall(r'^\s*(\w+) (-->|-\.->) (\w+)$',text,re.M)]
    render('rag','Agentic Memory System · five-layer technical roadmap',groups,nodes,edges,pulse=True,size=(2480,960),routes=routes)

if __name__=='__main__':
    cartofolio(); swift(); cards(); rag()
