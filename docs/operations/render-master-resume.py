# /// script
# requires-python = ">=3.10"
# dependencies = ["pymupdf==2.2", "fonttools==4.69.1", "brotli==1.2.1"]
# ///
"""Prepare the five-page public resume from the supplied original PDF."""
from hashlib import sha256
from html import escape
from pathlib import Path
import sys
from urllib.parse import urlsplit

import pymupdf

from resume_typography import HOME, typeset

ops = Path(__file__).resolve().parent
public = ops.parents[1] / "src/public/project-homepage"
release = public / "resume"
original = Path(sys.argv[1]).read_bytes()
edition = typeset(original, public)
pdf = pymupdf.open(stream=edition, filetype="pdf")
if len(pdf) != 5 or any(p.rect != pymupdf.Rect(0, 0, 612, 792) for p in pdf):
    raise ValueError("Review layout for a new page count or paper size")

assets = {"Lyo_Master_Resume.pdf": edition}
sheets = []
for page in pdf:
    number = page.number + 1
    filename = f"page-{number}.svg"
    assets[filename] = page.get_svg_image(text_as_path=True).encode()
    words = page.get_text("words")
    links = []
    for link in page.get_links():
        uri = link["uri"]
        if urlsplit(uri).scheme != "https":
            raise ValueError(f"Unexpected link on page {number}")
        rect = pymupdf.Rect(link["from"])
        label = " ".join(w[4] for w in words if rect.contains(
            pymupdf.Point((w[0] + w[2]) / 2, (w[1] + w[3]) / 2)))
        links.append(
            f'<a href="{escape(uri, quote=True)}" aria-label="{escape(label or uri, quote=True)}">'
            f'<rect x="{rect.x0:.3f}" y="{rect.y0:.3f}" width="{rect.width:.3f}" height="{rect.height:.3f}"/></a>'
        )
    text = "\n".join(f'<p>{escape(" ".join(block[4].split()))}</p>' for block in page.get_text("blocks") if block[6] == 0)
    overlay = ('<svg class="annotations" viewBox="0 0 612 792" aria-label="Document links">\n'
               + "\n".join(links) + "\n</svg>") if links else ""
    sheets.append(f'''
    <section class="paper" aria-label="Page {number} of {len(pdf)}">
      <img src="/project-homepage/resume/{filename}" alt="" width="612" height="792">
      <div class="transcript">{text}</div>
{overlay}
    </section>'''.rstrip())

release.mkdir(exist_ok=True)
for name, content in assets.items():
    (release / name).write_bytes(content)
(ops / "master-resume.sha256").write_text("".join(
    f"{sha256(content).hexdigest()}  resume/{name}\n" for name, content in assets.items()))
(public / "master-resume.html").write_text(f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Junze - Master Resume</title>
  <link rel="canonical" href="https://zjz.one/master-resume/">
  <link rel="icon" href="/project-homepage/favicon.svg">
  <link rel="stylesheet" href="/project-homepage/master-resume.css">
</head>
<body>
  <nav aria-label="Resume navigation">
    <a href="{HOME}">Homepage</a>
    <a href="/project-homepage/resume/Lyo_Master_Resume.pdf" download="Lyo_Master_Resume.pdf">Download PDF</a>
  </nav>
  <main aria-label="Junze Zhou — Master Resume">{"".join(sheets)}
  </main>
</body>
</html>
''')
