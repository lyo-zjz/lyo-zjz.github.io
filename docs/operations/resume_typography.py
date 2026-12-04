"""Typeset the résumé on its source baselines using the site's OpenAI Sans."""
from dataclasses import dataclass
from io import BytesIO

import pymupdf as fitz
from fontTools.ttLib import TTFont

HOME = "https://lyo-zjz.github.io/"
RIGHT_MARGIN = 570.25


def public_url(uri):
    if uri.startswith("https://zjz.one/"):
        return HOME + uri.removeprefix("https://zjz.one/")
    if uri == "https://vuelibre.com/logos/":
        return HOME + "vuelibre/logos/"
    if uri.startswith("https://github.com/"):
        return uri
    raise ValueError(f"Review publication destination: {uri}")


@dataclass
class Face:
    resource: str
    data: bytes
    font: fitz.Font


def load_face(public, weight):
    source = TTFont(public / f"openai-sans-v2-{weight}.woff2", recalcTimestamp=False)
    source.flavor = None
    buffer = BytesIO()
    source.save(buffer)
    data = buffer.getvalue()
    return Face("OpenAI" + weight.capitalize(), data, fitz.Font(fontbuffer=data))


def runs(page, faces, projects):
    heading = None
    annotations = page.get_links()
    for block in page.get_text("dict")["blocks"]:
        for line in block.get("lines", []):
            content = "".join(span["text"] for span in line["spans"])
            if content.startswith("▌"):
                heading = content.lstrip("▌ ").split(" | ")[0].strip()
            if heading and "↗" in content:
                span = line["spans"][0]
                yield span["origin"], [("Project details ↗", faces["bold"], span["size"], span["color"], projects[heading])]
                continue
            spans = []
            for span in line["spans"]:
                original = span["text"]
                text = {"JUNZE ZHOU (Lyo)": "Junze Zhou (Lyo)", "zjz.one": "lyo-zjz.github.io"}.get(original, original)
                face = faces["bold" if span["flags"] & 16 else "regular"]
                x, y = span["origin"]
                rect = fitz.Rect(span["bbox"])
                center = fitz.Point((rect.x0 + rect.x1) / 2, y - span["size"] * .3)
                uri = next((public_url(a["uri"]) for a in annotations if a["from"].contains(center)), None)
                spans.append((text, face, span["size"], span["color"], uri))
            yield line["spans"][0]["origin"], spans


def advance(text, face, size):
    # The source's section marker is a graphical half block. The font has no
    # such character; draw its ink in the allocated em and keep the text live.
    return face.font.text_length(text.replace("▌", ""), fontsize=size) + text.count("▌") * size * .6


def draw_background(page, dest):
    for drawing in page.get_drawings():
        if drawing["type"] == "f":
            dest.draw_rect(drawing["rect"], color=None, fill=drawing["fill"])
        elif drawing["type"] == "s" and len(drawing["items"]) == 1:
            _, start, end = drawing["items"][0]
            if drawing["color"][2] > drawing["color"][0] + .1:
                continue  # Link underlines follow the new glyphs below.
            dest.draw_line(start, end, color=drawing["color"], width=drawing["width"])
        else:
            raise ValueError("Review new source drawing type")


def typeset(original, public, projects):
    source = fitz.open(stream=original, filetype="pdf")
    faces = {w: load_face(public, w) for w in ("regular", "bold")}
    pages = [list(runs(page, faces, projects)) for page in source]
    # A single point-size adjustment keeps body type consistent, preserves the
    # original line breaks and avoids condensing individual glyphs or long rows.
    body_fit = min([1.] + [(RIGHT_MARGIN - xy[0]) / sum(advance(t, f, s) for t, f, s, _, _ in line)
                          for lines in pages for xy, line in lines if max(r[2] for r in line) <= 9.5])
    out = fitz.open()
    out.set_metadata({"title": "Junze Zhou (Lyo) — Master Resume", "author": "Junze Zhou"})
    for number, lines in enumerate(pages):
        src = source[number]
        dest = out.new_page(width=src.rect.width, height=src.rect.height)
        draw_background(src, dest)
        for face in faces.values():
            dest.insert_font(fontname=face.resource, fontbuffer=face.data)
        for (left, y), spans in lines:
            scale = body_fit if max(r[2] for r in spans) <= 9.5 else 1.
            width = sum(advance(t, f, s * scale) for t, f, s, _, _ in spans)
            x = (src.rect.width - width) / 2 if number == 0 and y < 81 else left
            if x + width > RIGHT_MARGIN + .05:
                raise ValueError(f"Line exceeds margin on page {number+1}: {spans[0][0]}")
            links = {}
            for text, face, size, rgb, uri in spans:
                size *= scale
                color = fitz.sRGB_to_pdf(rgb)
                if text.startswith("▌"):
                    dest.draw_rect(fitz.Rect(x, y-size*.8, x+size*.29, y+size*.12), color=None, fill=color)
                    x += size * .6
                    text = text[1:]
                if not text:
                    continue
                end = x + advance(text, face, size)
                dest.insert_text((x, y), text, fontname=face.resource, fontsize=size, color=color)
                if uri:
                    rect = fitz.Rect(x, y-size*face.font.ascender, end, y-size*face.font.descender)
                    links[uri] = links[uri] | rect if uri in links else rect
                    if text.strip() != "↗":
                        dest.draw_line((x,y+1),(end,y+1),color=color,width=.5)
                x = end
            for uri, rect in links.items():
                dest.insert_link({"kind":fitz.LINK_URI,"from":rect,"uri":uri})
    return out.tobytes(garbage=4, deflate=True, no_new_id=True)
