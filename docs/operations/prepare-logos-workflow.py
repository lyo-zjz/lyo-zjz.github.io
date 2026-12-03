"""Prepare the website preview and viewer from finalized Archify HTML and its light SVG export."""
import hashlib
import json
from pathlib import Path
import sys
from xml.etree import ElementTree as ET

here = Path(__file__).resolve().parent
public = here.parents[1] / 'src/public/project-homepage'
spec = json.loads((here / 'logos-workflow.archify.json').read_text())
viewer = Path(sys.argv[1]).read_text()
export = ET.parse(sys.argv[2]).getroot()
ns = {'s': 'http://www.w3.org/2000/svg'}
svg = ET.Element('svg', xmlns=ns['s'], viewBox=export.get('viewBox'), role='img',
                 attrib={'aria-labelledby': 'title description'})
ET.SubElement(svg, 'title', id='title').text = spec['meta']['title']
ET.SubElement(svg, 'desc', id='description').text = (
    'Catalog and dispatch, four source channels and cross-validation, optical production and '
    'human review. Publication leads to metadata and inheritance checks. Revision and '
    'specification changes feed back into acquisition and rendering.')
ET.SubElement(svg, 'style').text = (
    'text{font-family:"OpenAI Sans",sans-serif;text-anchor:middle;dominant-baseline:middle;fill:#191919}'
    '@media(prefers-reduced-motion:reduce){.pulse{display:none}}')
defs = ET.SubElement(svg, 'defs')
arrow = ET.SubElement(defs, 'marker', id='arrow', viewBox='0 0 10 10', refX='10',
                      refY='5', markerWidth='7', markerHeight='7', orient='auto')
ET.SubElement(arrow, 'path', d='M0 0L10 5L0 10Z', fill='#555555')
ET.SubElement(svg, 'rect', width='100%', height='100%', fill='#ffffff')

def text(parent, x, y, label, size, weight='400'):
    ET.SubElement(parent, 'text', x=str(x), y=str(y),
                  attrib={'font-size': str(size), 'font-weight': weight}).text = label

def frame(parent, rect, fill, stroke):
    box = {k: rect.get(k) for k in ('x', 'y', 'width', 'height')}
    ET.SubElement(parent, 'rect', **box, rx='0', fill=fill, stroke=stroke)
    return (float(box['x'])+float(box['width'])/2, float(box['y']))

groups = {g['label']:g for g in spec['boundaries']}
mermaid = ['flowchart LR']
for rect in export.findall('.//s:rect[@data-graph-role="structural-frame"]',ns):
    label = rect.attrib['data-composition-frame-label']
    group_id = {'Catalog': 'CAT', 'Discovery': 'DISC', 'Optical': 'ENG', 'Workspace': 'HITL'}[label.split()[0].rstrip(',')]
    group = ET.SubElement(svg, 'g', id='group-'+group_id)
    x,y = frame(group,rect,'#fcfcfc','#888888')
    text(group,x,y+12,label,13,'600')
    mermaid.append(f'    subgraph {group_id}["{label}"]')
    for key in groups[label]['wraps']:
        node = next(n for n in spec['components'] if n['id']==key)
        mermaid.append(f'        {key}["{node["label"]}"]')
    mermaid.extend(['    end',''])

paths = {}
for edge in spec['connections']:
    key = edge['id']
    raw = export.find(f'.//s:path[@data-edge-id="{key}"]',ns)
    paths[key] = raw.attrib['d']
    dashed = edge.get('variant') == 'dashed'
    attrs = {'id':'edge-'+key, 'd':paths[key], 'fill':'none', 'stroke':'#666666',
             'marker-end':'url(#arrow)', 'stroke-width':'1.6'}
    if dashed:
        attrs['stroke-dasharray'] = '6 5'
    ET.SubElement(svg,'path',attrs)
    mermaid.append(f'    {edge["from"]} {"-.->" if dashed else "-->"} {edge["to"]}')

# Use the exported connectors themselves so the pulse stays on the drawn route.
route = []
stage = 'SW'
while stage != 'SITES':
    step = next(e for e in spec['connections'] if e['from'] == stage and e.get('variant') != 'dashed')
    route.append(step['id'])
    stage = step['to']
for i,key in enumerate(route):
    dot = ET.SubElement(svg,'circle',r='3',fill='#555555',opacity='0',attrib={'class':'pulse'})
    timing = dict(dur='18s', begin=f'{18*i/len(route):g}s', repeatCount='indefinite',
                  keyTimes=f'0;{1/len(route)};1')
    ET.SubElement(dot,'animateMotion',path=paths[key],calcMode='linear',keyPoints='0;1;1',**timing)
    ET.SubElement(dot,'animate',attributeName='opacity',values='1;0;0',calcMode='discrete',**timing)

for node in spec['components']:
    raw = export.find(f'.//s:g[@data-node-id="{node["id"]}"]',ns)
    rect = raw.find('s:rect',ns)
    group = ET.SubElement(svg,'g',id='node-'+node['id'])
    x,y = frame(group,rect,'#eeeeee','#999999')
    mid = y + float(rect.get('height')) / 2
    text(group,x,mid-8,node['label'],14,'600')
    text(group,x,mid+10,node['sublabel'],11)

for edge in spec['connections']:
    if not edge.get('label'): continue
    raw = export.find(f'.//s:g[@data-edge-id="{edge["id"]}"]/s:text',ns)
    x,y = float(raw.get('x')),float(raw.get('y'))
    width = len(edge['label'])*7.5+10
    ET.SubElement(svg,'rect',x=str(x-width/2),y=str(y-8),width=str(width),height='16',fill='#ffffff')
    text(svg,x,y,edge['label'],12)

# Apply only visual rules to the standalone viewer; its executable blocks remain byte-identical.
light = 'html[data-theme="light"] svg[data-preset="classic"]'
rules = {
    '[data-node-id] > rect:not(.c-mask)': 'fill:#eee;stroke:#999;rx:0;filter:none',
    '[data-node-id] > rect.c-mask': 'rx:0',
    '[data-node-id] > text[data-node-label]': 'font-size:14px;fill:#171717',
    '[data-node-id] > text.t-muted': 'font-size:11px;fill:#444',
    '[data-node-id] > text:last-child': 'font-size:12px;fill:#444',
    '[data-graph-role="structural-frame"]': 'fill:#fcfcfc;stroke:#888;rx:0',
    '[data-edge-from][d]': 'stroke:#666',
    '[data-boundary-label]': 'fill:#333;font-size:12px',
    '.c-grid': 'stroke:transparent',
}
style='\n'.join(light+' '+key+'{'+value.replace(';','!important;')+'!important}' for key,value in rules.items())
viewer=viewer.replace('</head>', '<style>'+style+'</style>\n</head>',1)
folder=public/'logos'
folder.mkdir(exist_ok=True)
(folder/'system-architecture.html').write_text(viewer)
(here/'logos-system-architecture.sha256').write_text(hashlib.sha256(viewer.encode()).hexdigest()+'  system-architecture.html\n')
ET.indent(svg)
(public/'project-logos-workflow.svg').write_bytes(ET.tostring(svg,encoding='utf-8')+b'\n')
(here/'logos-workflow.mmd').write_text('\n'.join(mermaid)+'\n')
