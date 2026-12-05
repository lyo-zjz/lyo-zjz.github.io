# /// script
# dependencies = ["pillow==13.0.0", "fonttools[woff]==4.69.1"]
# ///
"""Prepare a project’s inline system map and standalone viewer from an Archify HTML render."""
import argparse
import base64
import io
import math
import re
from pathlib import Path
from xml.etree import ElementTree as ET

from PIL import Image, ImageFont
from fontTools.ttLib import TTFont

public = Path(__file__).resolve().parents[2] / "src/public/project-homepage"
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("project", choices=["nodus", "auvren"])
parser.add_argument("html", type=Path)
args = parser.parse_args()
viewer = args.html.read_text()
chart = re.search(r'<svg viewBox="[^"]+" role="img" lang="en" aria-labelledby="archify-diagram-title[^>]*>[\s\S]*?</svg>', viewer)
graph = ET.fromstring(chart.group())
_, _, width, height = graph.get("viewBox").split()
frames = graph.findall('rect[@data-graph-role="structural-frame"]')
titles = graph.findall('.//text[@data-boundary-label]')
for caption in graph.findall('g[@data-graph-role="structural-frame-label"]'):
    caption.remove(caption.find('rect'))
for frame, title in zip(frames, titles, strict=True):
    x, y, w, h = [float(frame.get(a)) for a in ("x", "y", "width", "height")]
    if args.project == "auvren" or frame.get("data-composition-frame-id") == "0":
        # Keep frame headings above the return path crossing the top of the group.
        frame.set("height", str(h + 42))
        y -= 42
        frame.set("y", str(y))
    frame.set("rx", "0")
    title.attrib.update(x=str(x + w / 2), y=str(y + 18), **{"text-anchor":"middle", "font-size":"16"})

for node in graph.findall('g[@data-node-id]'):
    for rect in node.findall("rect"):
        rect.set("rx", "0")
    rect = node.find("rect")
    for label in node.findall("text"):
        level = label.get("data-detail")
        label.set("font-size", "13" if level == "fine" else "14" if level == "context" else "18")
    key = node.get("data-node-id")
    if args.project == "auvren" or len(node.findall("text")) == 3:
        # Center the complete caption by its visible glyphs, including the smaller tag.
        lines = []
        for label in node.findall("text"):
            weight = "semibold" if label.get("data-node-label") is not None else "regular"
            font = TTFont(public / f"openai-sans-v2-{weight}.woff2")
            font.flavor = None
            buf = io.BytesIO()
            font.save(buf)
            face = ImageFont.truetype(io.BytesIO(buf.getvalue()), int(label.get("font-size")) * 4)
            _, top, _, bottom = face.getbbox(label.text, anchor="ls")
            lines.append((label, top / 4, bottom / 4))
        gap = 10 if args.project == "auvren" or len(lines) == 2 else 4
        height_used = sum(bottom-top for _, top, bottom in lines) + gap * (len(lines)-1)
        y = float(rect.get("y")) + (float(rect.get("height")) - height_used) / 2
        for label, top, bottom in lines:
            label.set("y", str(y - top))
            y += bottom - top + gap
    if key in ("ios_app", "viarc_net", "owner_app"):
        product = {"ios_app": "nodus", "viarc_net": "viarc", "owner_app": "auvren"}[key]
        with Image.open(public / product / "app-icon.png") as icon:
            icon.thumbnail((80, 80))
            encoded = io.BytesIO()
            icon.save(encoded, format="PNG")
        label = node.find("text")
        cx = float(label.get("x")) - {"ios_app": 38, "viarc_net": 70, "owner_app": 35}[key]
        cy = float(label.get("y")) - 6
        points = []
        for i in range(80):
            angle = i * math.tau / 80
            a, b = math.cos(angle), math.sin(angle)
            points.append(f"{cx + 12 * math.copysign(abs(a)**0.4, a):.2f},{cy + 12 * math.copysign(abs(b)**0.4, b):.2f}")
        clip_id = "icon-" + product
        clip = ET.SubElement(node, "clipPath", id=clip_id)
        ET.SubElement(clip, "polygon", points=" ".join(points))
        ET.SubElement(node, "image", x=str(cx-12), y=str(cy-12), width="24", height="24",
                      href="data:image/png;base64," + base64.b64encode(encoded.getvalue()).decode(),
                      attrib={"clip-path":f"url(#{clip_id})"})
        label.set("x", str(float(label.get("x")) + 10))

for group in graph.findall('g[@data-edge-id]'):
    label = group.find('text')
    if label is not None:
        label.set('font-size', '15')
        group.find('rect').set('rx','0')

colors = """
.c-mask { fill:#fff; }
.c-region { fill:#fcfcfc;stroke:#888888;stroke-width:1;stroke-dasharray:none; }
.c-security-group { fill:#fff;stroke:#999999;stroke-width:1;stroke-dasharray:4 3; }
[data-node-id] > rect:not(.c-mask) { fill:#eeeeee;stroke:#999999;stroke-width:1; }
[data-edge-from][d] { fill:none;stroke:#666666;stroke-width:1.4; }
.a-dashed { stroke-dasharray:5 4; }
.a-emphasis { stroke:#444444; }
marker polygon { fill:#555; }
text { fill:#222; }
.t-muted { fill:#444; }
.c-grid { opacity:0; }
"""
light_rules = re.sub(r'(?m)^([^\s{}][^{}]*?) \{', r'html[data-theme="light"] svg \1 {', colors)
viewer = viewer[:chart.start()] + ET.tostring(graph, encoding='unicode') + viewer[chart.end():]
viewer = viewer.replace('<html lang="en" data-theme="dark"', '<html lang="en" data-theme="light"', 1)
viewer = viewer.replace('</head>', '<style>'+light_rules+'</style></head>',1)
(public/args.project/'system-architecture.html').write_text(viewer)
graph.attrib.update(xmlns="http://www.w3.org/2000/svg", width=width, height=height)
graph.attrib.pop('data-animation', None)
for style in graph.findall("style"):
    graph.remove(style)
ET.SubElement(graph, "style").text = colors
background = graph.find("rect")
background.set("fill", "#ffffff")
ET.indent(graph)
(public/f'project-{args.project}-arch.svg').write_text(ET.tostring(graph, encoding="unicode")+'\n')
