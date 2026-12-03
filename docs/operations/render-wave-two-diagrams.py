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

def render(slug, title, groups, nodes, edges, icon=None, pulse=False):
    regions, lines, boxes = [], [], []
    blocked, traffic = set(), Counter()
    def obstacle(x, y, w, h, gap):
        for px in range(math.ceil((x-gap)/STEP)*STEP, int(x+w+gap)+1, STEP):
            for py in range(math.ceil((y-gap)/STEP)*STEP, int(y+h+gap)+1, STEP):
                blocked.add((px,py))
    for key, label, x,y,w,h in groups:
        cx, cy = x+w/2, y+24
        obstacle(cx-len(label)*4.8,cy-12,len(label)*9.6,24,4)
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
        obstacle(x,y,w,h,6)
        ports[key]=[((x,cy),(-STEP,0)),((x+w,cy),(STEP,0)),((cx,y),(0,-STEP)),((cx,y+h),(0,STEP))]
        ty=cy+28 if key==icon else cy-10 if sub else cy
        badge=f'<image x="{cx-24}" y="{cy-38}" width="48" height="48" href="data:image/png;base64,{icon_data}"/>' if key==icon else ''
        secondary=f'<text x="{cx}" y="{cy+12}" font-size="14">{escape(sub)}</text>' if sub else ''
        animation=(f'<animate attributeName="stroke-width" values="1;3;1;1" keyTimes="0;0.03;0.08;1" begin="{i*0.41:.2f}s" dur="18s" repeatCount="indefinite"/>' if pulse else '')
        boxes.append(f'<g id="node-{key}" class="node"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="0" fill="#eeeeee" stroke="#999999" stroke-width="1">{animation}</rect>{badge}<text x="{cx}" y="{ty}" font-size="17" font-weight="600">{escape(label)}</text>{secondary}</g>')
    for edge_index, (a,b,dashed) in enumerate(edges):
        route = find_route(ports[a],ports[b],blocked,traffic)
        simple=[route[0]]
        for i in range(1,len(route)-1):
            p,q,r=route[i-1:i+2]
            if (p[0]==q[0]==r[0]) or (p[1]==q[1]==r[1]): continue
            simple.append(q)
        simple.append(route[-1])
        for p,q in zip(route,route[1:]):
            traffic[tuple(sorted((p,q)))]+=1
        path='M '+' L '.join(f'{x} {y}' for x,y in simple)
        dash=' stroke-dasharray="6 5"' if dashed else ''
        lines.append(f'<path id="edge-{a}-{b}" class="edge" data-from="{a}" data-to="{b}" d="{path}" fill="none" stroke="#666666" stroke-width="1.5"{dash} marker-end="url(#arrow)"/>')
        if pulse:
            phase=(edge_index+1)/(len(edges)+3)
            end=phase+1.8/(len(edges)+3)
            times=f'0;{phase:.4f};{end:.4f};1'
            lines.append(f'<path d="{path}" pathLength="100" fill="none" stroke="#444444" stroke-width="3" stroke-dasharray="16 125" stroke-dashoffset="16" opacity="0"><animate attributeName="stroke-dashoffset" keyTimes="{times}" values="16;16;-100;-100" dur="18s" repeatCount="indefinite"/><animate attributeName="opacity" keyTimes="{times}" values="0;1;0;0" dur="18s" repeatCount="indefinite"/></path>')
    name='project-rag.svg' if pulse else f'project-{slug}-architecture.svg'
    (ASSETS/name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{WIDTH}" height="{HEIGHT}" viewBox="0 0 {WIDTH} {HEIGHT}" role="img" aria-labelledby="title">\n<title id="title">{escape(title)}</title><rect width="{WIDTH}" height="{HEIGHT}" fill="#ffffff"/>\n<defs><marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#444444"/></marker></defs>\n<g font-family="Arial, sans-serif" text-anchor="middle" dominant-baseline="central" fill="#222222">\n'+'\n'.join(regions+lines+boxes)+'\n</g></svg>\n')

def find_route(starts, targets, obstacles, traffic):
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
            if not (10<=nx<=WIDTH-10 and 10<=ny<=HEIGHT-10): continue
            step=1+5*((dx,dy)!=(ex,ey))+7*traffic[tuple(sorted(((x,y),(nx,ny))))]
            new=cost+step; key=(nx,ny,ex,ey)
            if new<costs.get(key,math.inf):
                costs[key]=new;parent[key]=state
                heapq.heappush(queue,(new+estimate(nx,ny),new,key))
    raise ValueError('No clear orthogonal path')

def connections(spec):
    return [(a,b,op=='~') for a,op,b in re.findall(r'(\w+)([>~])(\w+)',spec)]

def cartofolio():
    render('cartofolio','Cartofolio · coordinate, collection and camera ownership',[
        ('data','Published collections',280,30,780,395),('queries','Resident query engine',1100,30,990,395),
        ('datum','Coordinate policy',280,475,780,330),('map','Map interaction',1100,475,990,330)],[
        ('app','Cartofolio',130,440,200,''),
        ('snap','Versioned snapshots',470,220,260,'Decode once per dataset'),
        ('hotel','Hotel facets',850,130,260,'Chains and brands'),('dine','Dining distinctions',850,230,260,'Michelin and Black Pearl'),
        ('culture','Culture ordering',850,330,260,'Tier, then rank score'),
        ('index','Resident indexes',1350,230,300,'Normalized venue records'),('viewport','Viewport query',1820,230,300,'Spatially bounded candidates'),
        ('source','Source coordinate',470,650,260,'WGS84 or GCJ-02'),('project','Provider projection',850,650,260,'Pass through or convert'),
        ('pins','Visible annotations',1820,570,300,'Current query result'),('camera','Camera reducer',1400,690,280,'Latest pending command'),
        ('gesture','Selection or gesture',1820,730,300,'Commit or cancel movement')],
        connections('app>snap app>source snap>hotel snap>dine snap>culture hotel>index dine>index culture>index index>viewport viewport>pins source>project project>pins gesture>camera camera>viewport pins~gesture'), 'app')

def swift():
    render('swiftui-ios','SwiftUI iOS · declaration evidence, shared lookup and native examples',[
        ('sdk','SDK evidence',300,30,750,320),('build','Catalog publication',1090,30,990,320),
        ('lookup','Human and agent discovery',300,420,750,380),('reader','Native handbook',1090,420,990,380)],[
        ('app','SwiftUI iOS',140,430,220,''),
        ('sdk','Installed iOS SDK',480,190,260,'Framework ownership'),('extract','Symbol graph extraction',850,190,310,'Declaration identity'),
        ('manifest','Catalog manifests',1310,190,300,'Examples, states and decisions'),('snapshot','Bundled snapshot',1790,190,310,'Read-only projection'),
        ('human','Library and Search',490,550,270,'Framework or Design'),('agent','Agent source lookup',490,700,270,'Versioned manifests and code'),
        ('example','Shared example ID',870,600,270,'One identity across indexes'),
        ('gallery','Gallery entry',1320,600,280,'Published state evidence'),('preview','Compiled native demo',1800,530,310,'Live interaction'),
        ('capture','Device-state images',1800,690,310,'Captured presentation')],
        connections('app>human app>agent sdk>extract extract>manifest manifest>snapshot agent>manifest manifest>example human>example example>gallery snapshot>gallery gallery>preview gallery>capture'),'app')

def cards():
    render('cards','Cards · issuer review, reusable layers and release authority',[
        ('acquire','Acquisition and bank review',30,35,860,300),('produce','Production candidates',950,35,1130,300),
        ('tokens','Tokenized card components',30,425,860,370),('release','Assembly, QA and wallet handoff',950,425,1130,370)],[
        ('issuer','Issuer evidence',190,190,250,'Official catalog and faces'),('review','Bank-scoped review',640,190,300,'Identity, references and color'),
        ('firefly','Firefly MCP',1150,130,280,'Optional authoring surface'),('candidates','Candidate selection',1600,220,310,'Exact image bytes'),
        ('background','Background token',220,560,310,'Bank, product and variant'),('element','Reusable element token',220,710,310,'Shared asset identity'),
        ('layout','Face geometry',680,680,290,'Position, size and z-order'),('assembly','2D face assembly',1150,610,290,'Background plus ordered elements'),
        ('qa','Human QA',1530,520,240,'Approve exact assembly'),('release','Current release',1900,520,280,'QA-gated contract'),
        ('studio','3D studio showcase',1510,710,290,'Presentation of card faces'),('wallet','Auvren card-face ID',1900,710,280,'Consumer handoff')],
        connections('issuer>review review>candidates review~firefly firefly>candidates candidates>background candidates~element element>layout layout>assembly background>assembly assembly>qa qa>release qa~review assembly~studio release~wallet'))

def rag():
    text=(HERE/'rag-memory.mmd').read_text()
    frames={'GW':(20,20,430,325),'RET':(490,20,1000,325),'CAP':(20,440,430,380),'PIPE':(490,440,1000,380),'GOV':(1530,130,570,575)}
    positions={'AG':(130,150,180),'MCP':(320,250,200),'PACK':(120,280,180),
        'L0':(630,150,200),'L1':(890,150,200),'L2':(1170,150,220),'MEM':(660,280,240),'KNW':(970,280,240),'SKL':(1300,280,220),
        'BUF':(220,550,260),'BFL':(220,660,310),'ARC':(220,760,260),
        'W':(650,550,220),'RV':(920,550,220),'PR':(1240,550,240),'IN':(1250,670,220),'AU':(910,670,220),'LP':(650,670,220),'OPS':(940,770,280),
        'TEL':(1820,280,350),'FALS':(1820,440,370),'RED':(1820,600,380)}
    groups=[(key,label,*frames[key]) for key,label in re.findall(r'^\s*subgraph (\w+)\["([^"]+)"\]',text,re.M)]
    nodes=[(key,label,*positions[key],'') for key,label in re.findall(r'^\s*(\w+)\["([^"]+)"\]',text,re.M)]
    edges=[(a,b,arrow=='-.->') for a,arrow,b in re.findall(r'^\s*(\w+) (-->|-\.->) (\w+)$',text,re.M)]
    render('rag','Agentic Memory System · five-layer technical roadmap',groups,nodes,edges,pulse=True)

if __name__=='__main__':
    cartofolio(); swift(); cards(); rag()
