# /// script
# requires-python = ">=3.10"
# dependencies = ["pymupdf==2.2", "fonttools==4.69.1", "brotli==1.2.1"]
# ///
"""Build both public résumé formats from the versioned content."""
from hashlib import sha256
from pathlib import Path
from xml.etree import ElementTree

import pymupdf

from resume_typography import typeset
from resume_web import render_web

ops = Path(__file__).resolve().parent
public = ops.parents[1] / "src/public/project-homepage"
source = ElementTree.parse(ops / "master-resume.xml").getroot()
edition, projects, semantics = typeset(source, public)
pdf = pymupdf.open(stream=edition, filetype="pdf")
if len(pdf) != 5 or any(p.rect != pymupdf.Rect(0, 0, 612, 792) for p in pdf):
    raise ValueError("Review layout for a new page count or paper size")
destinations = [link["uri"] for page in pdf for link in page.get_links() if "/projects/" in link["uri"]]
if sorted(destinations) != sorted(set(projects.values())):
    raise ValueError("Expected one link per project detail page")
render_web(pdf, public, projects, semantics)
filename = "resume/Lyo_Master_Resume.pdf"
(public / "resume").mkdir(exist_ok=True)
(public / filename).write_bytes(edition)
(ops / "master-resume.sha256").write_text(f"{sha256(edition).hexdigest()}  {filename}\n")
