# /// script
# dependencies = ["fonttools[woff]==4.69.1", "pillow==13.0.0"]
# ///
"""Bake natural-width OpenAI Sans into standalone SVGs and Archify's inline charts."""
import base64
import hashlib
import html
import io
import re
import argparse
from pathlib import Path
from xml.etree import ElementTree as ET

from fontTools import subset
from fontTools.ttLib import TTFont
from PIL import ImageFont

here = Path(__file__).resolve().parent
public = here.parents[1] / 'src/public/project-homepage'
font_names = {400: 'regular', 500: 'medium', 600: 'semibold', 700: 'bold'}
faces = {}
for weight, name in font_names.items():
    file = public / f'openai-sans-v2-{name}.woff2'
    font = TTFont(file, recalcTimestamp=False)
    font.flavor = None
    stream = io.BytesIO()
    font.save(stream)
    faces[weight] = ImageFont.truetype(io.BytesIO(stream.getvalue()), 100)


def embedded_type(chars, weights):
    rules = []
    for weight in sorted(weights):
        source = public / f'openai-sans-v2-{font_names[weight]}.woff2'
        font = TTFont(source, recalcTimestamp=False)
        glyphs = subset.Subsetter()
        glyphs.populate(text=chars)
        glyphs.subset(font)
        out = io.BytesIO()
        font.save(out)
        data = base64.b64encode(out.getvalue()).decode()
        rules.append(f'@font-face{{font-family:"OpenAI Sans";font-style:normal;font-weight:{weight};src:url(data:font/woff2;base64,{data}) format("woff2")}}')
    return '<style id="project-diagram-type">' + '\n'.join(rules) + '\nsvg[role="img"] text,svg text tspan,text{font-family:"OpenAI Sans",sans-serif!important}</style>'


def size_mask(match):
    group = match.group()
    label = re.search(r'<text\b([^>]+)>([^<]+)</text>', group)
    rect = re.search(r'<rect\b[^>]+>', group)
    if not label or not rect:
        return group
    attrs = dict(re.findall(r'([\w-]+)="([^"]*)"', label[1]))
    size = float(attrs['font-size'])
    x, y = float(attrs['x']), float(attrs['y'])
    text = html.unescape(label[2])
    advance = max(faces[w].getlength(text) for w in (400, 500, 600)) * size / 100
    width = advance + 8
    box = rect[0]
    for attr, value in dict(width=width, x=x-width/2, y=y-size, height=size*1.33).items():
        box = re.sub(fr'\b{attr}="[^"]+"', f'{attr}="{value:.2f}"', box)
    return group[:rect.start()] + box + group[rect.end():]


def style_chart(svg):
    svg = re.sub(r'<style id="project-diagram-type">.*?</style>\s*', '', svg, flags=re.S)
    svg = re.sub(r'@font-face\s*\{[^}]+\}', '', svg)
    svg = re.sub(r'font-family="[^"]*"', 'font-family="OpenAI Sans"', svg)
    svg = re.sub(r'font-family\s*:\s*[^;{}]+', 'font-family:"OpenAI Sans",sans-serif', svg)
    svg = re.sub(r'\s+(?:textLength|lengthAdjust)="[^"]+"', '', svg)
    svg = re.sub(r'<g\b[^>]*\bdata-edge-id="[^"]+"[^>]*>\s*<rect\b.*?</g>', size_mask, svg, flags=re.S)
    root = ET.fromstring(svg)
    labels = root.findall('.//{*}text')
    chars = ''.join(''.join(t.itertext()) for t in labels)
    weights = {400}
    for weight in re.findall(r'font-weight(?:="|:\s*)([1-9]\d\d)', svg):
        weights.add(min(font_names, key=lambda w: abs(w-int(weight))))
    close = svg.rindex('</svg>')
    return svg[:close] + embedded_type(chars, weights) + svg[close:]


def update(path, value):
    if path.read_text() != value:
        path.write_text(value)


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('project', choices=['all', 'auvren', 'ios-ota', 'cartofolio'], nargs='?', default='all')
project = parser.parse_args().project
if project == 'all':
    svgs = [*sorted(public.glob('project-*.svg')), public/'nodus/app-architecture.svg']
    viewers = [public/'nodus/app-architecture.html', *public.glob('*/system-architecture.html')]
elif project == 'auvren':
    svgs = [public/'project-auvren-arch.svg']
    viewers = [public/'auvren/system-architecture.html']
else:
    svgs = [public / f'project-{project}-architecture.svg']
    viewers = []

for path in svgs:
    update(path, style_chart(path.read_text()))

for path in viewers:
    source = path.read_text()
    chart = re.search(r'<svg viewBox="[^"]+" role="img" lang="en" aria-labelledby="archify-diagram-title[^>]*>[\s\S]*?</svg>', source)
    if not chart:
        raise ValueError(f'Missing main chart in {path}')
    update(path, source[:chart.start()]+style_chart(chart.group())+source[chart.end():])

for stem, root in [('nodus-system', here.parents[1]), ('nodus-app', public/'nodus'),
                   ('logos-system', public/'logos'), ('auvren-system', public/'auvren')]:
    if project != 'all' and stem != project+'-system':
        continue
    manifest = here/(stem+'-architecture.sha256')
    files = [line.split('  ',1)[1] for line in manifest.read_text().splitlines()]
    update(manifest, ''.join(hashlib.sha256((root/name).read_bytes()).hexdigest()+'  '+name+'\n' for name in files))
