# /// script
# requires-python = ">=3.10"
# dependencies = ["pymupdf==2.2", "fonttools==4.69.1", "brotli==1.2.1"]
# ///
"""Build the print edition and its responsive HTML transcription."""
from hashlib import sha256
from pathlib import Path
import sys

import pymupdf

from resume_typography import HOME, typeset
from resume_web import render_web


PROJECTS = {
    "Government of Manitoba — Education and Early Childhood Learning": HOME + "projects/manitoba-student-archives/",
    "Nodus": HOME + "projects/nodus/",
    "Auvren": HOME + "projects/auvren/",
    "Viarc": HOME + "projects/viarc/",
    "iOS OTA": HOME + "projects/ios-ota/",
    "Logos": HOME + "projects/logos/",
    "Cards": HOME + "projects/cards/",
    "Agentic Memory System": HOME + "projects/rag/",
    "Cartofolio": HOME + "projects/cartofolio/",
    "Roven": HOME + "projects/roven/",
    "SwiftUI iOS": HOME + "projects/swiftui-ios/",
}

ops = Path(__file__).resolve().parent
public = ops.parents[1] / "src/public/project-homepage"
edition = typeset(Path(sys.argv[1]).read_bytes(), public, PROJECTS)
pdf = pymupdf.open(stream=edition, filetype="pdf")
if len(pdf) != 5 or any(p.rect != pymupdf.Rect(0, 0, 612, 792) for p in pdf):
    raise ValueError("Review layout for a new page count or paper size")
destinations = [link["uri"] for page in pdf for link in page.get_links()
                if "/projects/" in link["uri"]]
if sorted(destinations) != sorted(PROJECTS.values()):
    raise ValueError("Print project links differ from the HTML edition")

render_web(pdf, public, PROJECTS)

filename = "resume/Lyo_Master_Resume.pdf"
(public / "resume").mkdir(exist_ok=True)
(public / filename).write_bytes(edition)
(ops / "master-resume.sha256").write_text(f"{sha256(edition).hexdigest()}  {filename}\n")
