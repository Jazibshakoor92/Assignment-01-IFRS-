"""Convert a Markdown deliverable to a formatted .docx.

Usage: python3 tools/md_to_docx.py <in.md> <out.docx>
Requires pandoc. Styles: Calibri body, Cambria headings in dark green,
tables with a shaded header row, borders, 9.5pt text and right-aligned numbers.
"""
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor, Cm

GREEN = RGBColor(0x1B, 0x43, 0x32)
NUMERIC = re.compile(r"^[\s(−\-–+]*[\d,.]+[)%x]*\s*$|^[–-]$|^\*\*[\d,.()−-]+\*\*$")


def reference_doc(path):
    data = subprocess.run(["pandoc", "-o", str(path), "--print-default-data-file", "reference.docx"], check=True)
    doc = Document(str(path))
    st = doc.styles
    st["Normal"].font.name = "Calibri"
    st["Normal"].font.size = Pt(11)
    for name, size in [("Title", 24), ("Heading 1", 18), ("Heading 2", 14), ("Heading 3", 12)]:
        s = next(x for x in st if x.name == name)
        s.font.name = "Cambria"
        s.font.size = Pt(size)
        s.font.bold = True
        s.font.color.rgb = GREEN
        rpr = s.element.get_or_add_rPr()
        fonts = rpr.find(qn("w:rFonts"))
        if fonts is None:
            fonts = OxmlElement("w:rFonts")
            rpr.append(fonts)
        for a in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
            fonts.set(qn(a), "Cambria")
        for a in ("w:asciiTheme", "w:hAnsiTheme", "w:cstheme", "w:eastAsiaTheme"):
            if fonts.get(qn(a)) is not None:
                del fonts.attrib[qn(a)]
    for sec in doc.sections:
        sec.left_margin = sec.right_margin = Cm(2.0)
        sec.top_margin = sec.bottom_margin = Cm(2.0)
    doc.save(str(path))


def shade(cell, hex_fill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_fill)
    tcPr.append(shd)


def borders(table):
    tblPr = table._tbl.tblPr
    b = OxmlElement("w:tblBorders")
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        e = OxmlElement(f"w:{edge}")
        e.set(qn("w:val"), "single")
        e.set(qn("w:sz"), "4")
        e.set(qn("w:color"), "BFC9C4")
        b.append(e)
    tblPr.append(b)


def set_widths(t, total_cm=17.0):
    ncol = len(t.columns)
    weights, mins = [], []
    for c in range(ncol):
        texts = [row.cells[c].text.strip() for row in t.rows]
        longest = max((len(x) for x in texts), default=1)
        token = max((len(w) for x in texts for w in x.split()), default=1)
        weights.append(min(max(longest, 4), 70))
        mins.append(max(1.0, token * 0.2 + 0.4))
    # start from minimums, share the rest by weight
    spare = max(total_cm - sum(mins), 0)
    tw = sum(weights)
    widths = [m + spare * w / tw for m, w in zip(mins, weights)]
    scale = total_cm / sum(widths)
    widths = [w * scale for w in widths]
    tblPr = t._tbl.tblPr
    lay = OxmlElement("w:tblLayout")
    lay.set(qn("w:type"), "fixed")
    tblPr.append(lay)
    for el in tblPr.findall(qn("w:tblW")):
        tblPr.remove(el)
    tw_el = OxmlElement("w:tblW")
    tw_el.set(qn("w:w"), str(int(total_cm * 567)))
    tw_el.set(qn("w:type"), "dxa")
    tblPr.append(tw_el)
    grid = t._tbl.tblGrid
    for i, gc in enumerate(grid.findall(qn("w:gridCol"))):
        gc.set(qn("w:w"), str(int(widths[i] * 567)))
    for row in t.rows:
        for i, cell in enumerate(row.cells):
            cell.width = Cm(widths[i])


def format_tables(doc):
    for t in doc.tables:
        t.alignment = WD_TABLE_ALIGNMENT.CENTER
        borders(t)
        set_widths(t)
        for r_i, row in enumerate(t.rows):
            # repeat header row on page breaks
            if r_i == 0:
                trPr = row._tr.get_or_add_trPr()
                h = OxmlElement("w:tblHeader")
                h.set(qn("w:val"), "true")
                trPr.append(h)
            for c_i, cell in enumerate(row.cells):
                text = cell.text.strip()
                if r_i == 0:
                    shade(cell, "1B4332")
                for p in cell.paragraphs:
                    p.paragraph_format.space_before = Pt(1)
                    p.paragraph_format.space_after = Pt(1)
                    if c_i > 0 and r_i > 0 and NUMERIC.match(text):
                        p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
                    for run in p.runs:
                        run.font.size = Pt(9.5)
                        run.font.name = "Calibri"
                        if r_i == 0:
                            run.font.bold = True
                            run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
                if r_i > 0 and text.startswith("**") is False and any(
                        run.bold for p in cell.paragraphs for run in p.runs) and c_i == 0:
                    for cc in row.cells:
                        shade(cc, "EEF3F0")


def main(src, out):
    md = Path(src).read_text(encoding="utf-8")
    md = re.sub(r"^---\n.*?\n---\n", "", md, flags=re.S)  # H1 in body carries the title
    with tempfile.TemporaryDirectory() as td:
        ref = Path(td) / "ref.docx"
        reference_doc(ref)
        tmp_md = Path(td) / "in.md"
        tmp_md.write_text(md, encoding="utf-8")
        subprocess.run(["pandoc", str(tmp_md), "-f", "markdown", "-t", "docx",
                        "--reference-doc", str(ref), "-o", out], check=True)
    doc = Document(out)
    format_tables(doc)
    doc.core_properties.author = "Saher Distributors Limited, Financial Reporting"
    doc.save(out)
    print(out)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
