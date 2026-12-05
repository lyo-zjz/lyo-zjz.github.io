"""Check local page dependencies and keep SVG product documents inert on Pages."""
import json
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit

site = Path(sys.argv[1])
origin = "https://lyo-zjz.github.io"
prefix = "/vuelibre/logos/"
forbidden = {"zjz.one", "vuelibre.com"}

class CheckLinks(HTMLParser):
    def handle_starttag(self, tag, attrs):
        for attr, value in attrs:
            if attr not in {"src", "href", "poster", "data-src", "data-hd", "data-av1"} or not value or value.startswith("#"):
                continue
            url = urlsplit(urljoin(self.base, value))
            assert url.hostname not in forbidden, (self.base, value)
            if url.hostname != "lyo-zjz.github.io":
                continue
            target = site / url.path.lstrip("/")
            assert target.is_file() or (target / "index.html").is_file(), (self.base, value)

for doc in site.rglob("index.html"):
    parser = CheckLinks()
    parser.base = origin + "/" + str(doc.relative_to(site))
    parser.feed(doc.read_text())
for route in ("index.html", "projects/index.html", "projects/logos/index.html"):
    html = (site / route).read_text()
    assert 'src="' + prefix in html, route
carto = '/vuelibre/cartofolio/chinois/'
project = (site / 'projects/cartofolio/index.html').read_text()
assert 'src="' + carto + '"' in project and 'href="' + carto + '"' in project
explorer = site / carto.strip('/')
assert (explorer / 'index.html').is_file()
for guide in ('restaurants','black-pearl/restaurants'):
    feed = json.loads((explorer / ('api/'+guide+'.json')).read_text())
    assert feed['count'] == len(feed['restaurants']) > 0
for section in ('hotels', 'culture'):
    feed = json.loads((explorer / ('api/'+section+'.json')).read_text())
    assert (feed.get('error') == 'Catalogue temporarily unavailable' or
            feed['count'] == len(feed['places']) > 0)
hotels=json.loads((explorer/'api/hotels.json').read_text()).get('places', [])
assert len(list((explorer/'api/hotel-detail').glob('*.json'))) == len(hotels)
for hotel in hotels:
    detail=json.loads((explorer/'api/hotel-detail'/(hotel['id']+'.json')).read_text())
    assert detail['id'] == hotel['id'] and isinstance(detail.get('rooms'),list)
assert (explorer/'api/dining-photos.json').is_file()
for svg in (site / "vuelibre/logos/product/products").glob("*.svg"):
    tree = ET.parse(svg)
    for elem in tree.iter():
        tag = elem.tag.split("}")[-1].lower()
        assert tag not in {"script", "foreignobject", "iframe", "embed", "object"}, svg
        for name, value in elem.attrib.items():
            attr = name.split("}")[-1].lower()
            assert not attr.startswith("on"), svg
            if attr == "href":
                assert value.strip().lower().startswith(("#", "data:image/png", "data:image/jpeg", "data:image/webp")), svg
all_bytes = sum(p.stat().st_size for p in site.rglob("*") if p.is_file())
assert all_bytes <= 1_000_000_000, "GitHub Pages site size limit reached"
print(f"Verified local links, embeds and SVGs ({all_bytes:,} bytes).")
