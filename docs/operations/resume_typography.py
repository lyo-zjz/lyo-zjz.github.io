"""Lay out the editable résumé once for the PDF and its HTML transcription."""
from io import BytesIO
from itertools import groupby
import re

import pymupdf as fitz
from fontTools.ttLib import TTFont

HOME = "https://lyo-zjz.github.io/"
LEFT, RIGHT, LEADING = 41.85, 570.25, 15.0
INK = fitz.sRGB_to_pdf(0x1B2127)
BLUE = fitz.sRGB_to_pdf(0x1A2BC3)
SHADE = fitz.sRGB_to_pdf(0xF1F2F2)
SIZES = {"name":16, "identity":9, "heading":10.5, "role":10, "text":9, "details":9.25, "bullet":9.25}


def font_bytes(public, weight):
    font = TTFont(public / f"openai-sans-v2-{weight}.woff2", recalcTimestamp=False)
    font.flavor = None
    buffer = BytesIO()
    font.save(buffer)
    return buffer.getvalue()


def rich_text(element, bold=False, link=None):
    if element.text:
        yield element.text, bold, link
    for child in element:
        if child.tag not in {"b", "a"}:
            raise ValueError(f"Unsupported inline element: {child.tag}")
        yield from rich_text(child, bold or child.tag in {"b", "a"}, child.get("href", link))
        if child.tail:
            yield child.tail, bold, link


def wrap(parts, fonts, size, first_width, next_width):
    # A word may span a bold boundary, e.g. a plain comma after a bold phrase.
    words, word = [], []
    for text, bold, link in parts:
        for token in re.findall(r"\s+|\S+", text):
            if token.isspace():
                if word:
                    words.append(word)
                    word = []
            else:
                word.append((token, bold, link))
    if word:
        words.append(word)
    lines, line = [], []
    used = 0
    for word in words:
        width = sum(fonts[b].text_length(t, fontsize=size) for t, b, _ in word)
        space = fonts[line[-1][1]].text_length(" ", fontsize=size) if line else 0
        limit = next_width if lines else first_width
        if line and used + space + width > limit:
            lines.append(line)
            line, used = [], 0
        if line:
            _, previous_bold, previous_link = line[-1]
            line.append((" ", previous_bold, previous_link if previous_link == word[0][2] else None))
            used += space
        line.extend(word)
        used += width
    if line:
        lines.append(line)
    return [[("".join(part[0] for part in group), bold, link)
             for (bold, link), group in groupby(line, key=lambda part: part[1:])] for line in lines]


def typeset(source, public):
    data = {bold: font_bytes(public, weight) for bold, weight in [(False,"regular"), (True,"bold")]}
    fonts = {bold: fitz.Font(fontbuffer=buf) for bold, buf in data.items()}
    out = fitz.open()
    out.set_metadata({"title":"Junze Zhou (Lyo) — Master Resume", "author":"Junze Zhou"})
    projects = {}
    for page_number, content in enumerate(source.findall("page"), 1):
        page = out.new_page(width=612, height=792)
        for bold, buf in data.items():
            page.insert_font(fontname="OpenAIBold" if bold else "OpenAIRegular", fontbuffer=buf)
        y, title = 0, ""
        for element in content:
            kind = element.tag
            size = SIZES[kind]
            parts = list(rich_text(element, kind in {"role", "heading", "name"}))
            if kind == "role":
                title = element.text.split(" | ")[0]
            elif kind == "details":
                url = HOME + "projects/" + element.attrib["project"] + "/"
                if not title or title in projects:
                    raise ValueError(f"Unexpected project link: {title}")
                projects[title] = url
                parts = [("Project details ↗", True, url)]
            elif kind == "bullet":
                parts.insert(0, ("• ", False, None))
            first_x = LEFT + (6 if kind == "role" else 0)
            next_x = LEFT + (8 if kind == "bullet" else 0)
            lines = wrap(parts, fonts, size, RIGHT-first_x, RIGHT-next_x)
            if not lines:
                raise ValueError(f"Missing text in {kind}")
            gap = {"bullet":2.5, "heading":6, "role":3}.get(kind, 0)
            y = y + LEADING + gap if y else (48.9 if kind == "name" else 45.2)
            bottom = y + (len(lines)-1)*LEADING
            if bottom+3 > 761:
                raise ValueError(f"Page {page_number} overflows at {bottom:.1f} pt: {element.text}")
            if kind == "role":
                page.draw_rect((LEFT, y-10, RIGHT, bottom+3), color=None, fill=SHADE)
                page.draw_rect((LEFT, y-8, LEFT+2.9, y+1.2), color=None, fill=INK)
            if kind == "heading":
                page.draw_line((LEFT,y+2.7), (RIGHT,y+2.7), color=(.545,)*3, width=.6)
            for i,line in enumerate(lines):
                baseline = y + i*LEADING
                x = next_x if i else first_x
                if kind in {"name", "identity"}:
                    width = sum(fonts[b].text_length(t,fontsize=size) for t,b,_ in line)
                    x = (612-width)/2
                for text,bold,link in line:
                    font = fonts[bold]
                    end = x + font.text_length(text, fontsize=size)
                    if end > RIGHT+.05:
                        raise ValueError(f"Line exceeds right margin: {text}")
                    page.insert_text((x,baseline), text, fontname="OpenAIBold" if bold else "OpenAIRegular",
                                     fontsize=size, color=BLUE if link else INK)
                    if link:
                        page.draw_line((x,baseline+1), (end,baseline+1), color=BLUE, width=.5)
                        rect = fitz.Rect(x,baseline-size*font.ascender,end,baseline-size*font.descender)
                        page.insert_link({"kind":fitz.LINK_URI,"from":rect,"uri":link})
                    x = end
            y = bottom
    return out.tobytes(garbage=4, deflate=True, no_new_id=True), projects
