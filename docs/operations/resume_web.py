"""Translate the release PDF into one reflowable HTML text tree and CSS geometry."""
from html import escape
from itertools import groupby
from pathlib import Path

import pymupdf

from resume_typography import LINK_INK

ANCHORS = {
    "PROFESSIONAL PROFILE": "profile", "TECHNICAL SKILLS": "skills",
    "EDUCATION": "education", "PROFESSIONAL EXPERIENCE": "experience",
    "ENGINEERING PROJECTS — AI INFRASTRUCTURE": "projects",
}


def percent(points, extent):
    return f"{100 * points / extent:.5f}%"


def color(rgb):
    return "#" + "".join(f"{round(channel * 255):02x}" for channel in rgb)


def marks(page, rules):
    """The reviewed PDF uses only filled rectangles and horizontal strokes."""
    drawings = []
    seen = set()
    for drawing in page.get_drawings():
        r = drawing["rect"]
        x, y, width, height = r.x0, r.y0, r.width, r.height
        if drawing["type"] == "f":
            ink = color(drawing["fill"])
        elif drawing["type"] == "s" and r.height < .01:
            ink = color(drawing["color"])
            height = drawing["width"]
            y -= height / 2
        else:
            raise ValueError("Review a new shape in the resume")
        geometry = (x, y, width, height, ink)
        if geometry in seen:
            continue
        seen.add(geometry)
        key = f"mark-{page.number + 1}-{len(drawings) + 1}"
        rules.append(f"#{key} {{ left:{percent(x,612)}; top:{percent(y,792)}; "
                     f"width:{percent(width,612)}; height:{percent(height,792)}; background:{ink}; }}")
        drawings.append(f'<i id="{key}"></i>')
    return '<div class="marks" aria-hidden="true">' + "".join(drawings) + "</div>"


def page_html(page, rules, names, semantics):
    annotations = page.get_links()
    groups = []
    line_roles = iter(semantics)
    for block in page.get_text("dict")["blocks"]:
        for line in block.get("lines", []):
            spans = line["spans"]
            first = spans[0]
            x, y = first["origin"]
            size = first["size"]
            text = "".join(s["text"] for s in spans).strip()
            baseline, source_kind, continued = next(line_roles)
            if abs(y - baseline) > .02:
                raise ValueError(f"PDF and HTML line positions differ at {y}")
            kind = {"heading":"section-title", "role":"role-title", "school":"school-title",
                    "text":"summary"}.get(source_kind, source_kind)
            n = len(rules) + 1
            key = ANCHORS.get(text, f"line-{n}")
            # The CSS line box uses the actual embedded face's ascent + descent.
            top = y - size * first["ascender"]
            rules.append(f"#{key} {{ left:{percent(x,612)}; top:{percent(top,792)}; "
                         f"font-size:{100*size/612:.5f}cqw; }}")
            pieces = []
            for span in spans:
                label = escape(span["text"])
                if source_kind == "bullet" and not continued and not pieces and label.startswith("• "):
                    label = '<span class="bullet-mark" aria-hidden="true">• </span>' + label[2:]
                rect = pymupdf.Rect(span["bbox"])
                center = pymupdf.Point((rect.x0 + rect.x1) / 2, span["origin"][1] - span["size"] * .3)
                link = next((a["uri"] for a in annotations if a["from"].contains(center)), None)
                if link:
                    name = names.get(link)
                    attrs = f' aria-label="{escape(name, quote=True)} — Project details"' if name else ""
                    label = f'<a href="{escape(link, quote=True)}"{attrs}>{label}</a>'
                if span["flags"] & 16:
                    label = f"<strong>{label}</strong>"
                pieces.append(label)
            markup = f'<span class="line" id="{key}">' + "".join(pieces) + "</span>"
            if continued:
                _, lines = groups[-1]
                # Explicit PDF line wraps become spaces on small screens. A
                # hyphenated compound keeps the original hyphen without a space.
                separator = "" if lines[-1][1].endswith("-") else " "
                lines.append((separator + markup, text))
            else:
                groups.append((kind, [(markup, text)]))
    if next(line_roles, None) is not None:
        raise ValueError("Missing text lines in the PDF transcription")
    body = []
    for is_list, chunk in groupby(groups, key=lambda g: g[0] == "bullet"):
        if is_list:
            body.append('<ul role="list">')
        for kind, lines in chunk:
            tag = {"bullet":"li", "name":"h1", "section-title":"h2", "role-title":"h3", "school-title":"h3"}.get(kind, "p")
            body.append(f'<{tag} class="{kind}">' + "".join(markup for markup, _ in lines) + f"</{tag}>")
        if is_list:
            body.append('</ul>')
    return (f'<section class="sheet" aria-label="Page {page.number + 1} of {len(page.parent)}">\n'
            + marks(page, rules) + "\n" + "\n".join(body) + "\n</section>")


def render_web(pdf, public: Path, projects, semantics):
    rules = []
    names = {url: name for name, url in projects.items()}
    sheets = "\n".join(page_html(page, rules, names, semantics[page.number]) for page in pdf)
    (public / "master-resume-layout.css").write_text(
        "/* Derived from the released PDF, in Letter-page coordinates. */\n"
        f":root {{ --resume-link: {color(LINK_INK)}; }}\n"
        "@media print, screen and (min-width: 78rem) {\n" + "\n".join(rules) + "\n}\n")
    (public / "master-resume.html").write_text(f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Junze - Master Resume</title>
  <link rel="canonical" href="https://zjz.one/master-resume/">
  <link rel="icon" href="/project-homepage/favicon.svg">
  <link rel="preload" href="/project-homepage/openai-sans-v2-regular.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/project-homepage/openai-sans-v2-bold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/project-homepage/master-resume.css">
  <link rel="stylesheet" href="/project-homepage/master-resume-layout.css">
</head>
<body>
<nav aria-label="Resume navigation"><a href="https://lyo-zjz.github.io/">Homepage</a>
<a href="/project-homepage/resume/Lyo_Master_Resume.pdf" download="Lyo_Master_Resume.pdf">Download PDF</a></nav>
<main aria-label="Master Resume">
{sheets}
</main>
</body>
</html>
''')
