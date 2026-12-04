# /// script
# requires-python = ">=3.10"
# dependencies = ["pymupdf==2.2", "fonttools==4.69.1", "brotli==1.2.1"]
# ///
"""Build the downloadable print edition. The HTML résumé owns the project links."""
from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path
import sys

import pymupdf

from resume_typography import typeset


class ProjectLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = {}

    def handle_starttag(self, tag, attrs):
        link = dict(attrs)
        if tag == "a" and "data-project" in link:
            name = link["data-project"]
            if name in self.links:
                raise ValueError(f"Duplicate project link: {name}")
            self.links[name] = link["href"]


ops = Path(__file__).resolve().parent
public = ops.parents[1] / "src/public/project-homepage"
projects = ProjectLinks()
projects.feed((public / "master-resume.html").read_text())
edition = typeset(Path(sys.argv[1]).read_bytes(), public, projects.links)
pdf = pymupdf.open(stream=edition, filetype="pdf")
if len(pdf) != 5 or any(p.rect != pymupdf.Rect(0, 0, 612, 792) for p in pdf):
    raise ValueError("Review layout for a new page count or paper size")
destinations = [link["uri"] for page in pdf for link in page.get_links()
                if "/projects/" in link["uri"]]
if sorted(destinations) != sorted(projects.links.values()):
    raise ValueError("Print project links differ from the HTML edition")

filename = "resume/Lyo_Master_Resume.pdf"
(public / "resume").mkdir(exist_ok=True)
(public / filename).write_bytes(edition)
(ops / "master-resume.sha256").write_text(f"{sha256(edition).hexdigest()}  {filename}\n")
