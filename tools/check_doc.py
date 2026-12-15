"""Pass/fail checker for the Markdown deliverables.

Usage: python3 tools/check_doc.py <file.md>

Reports:
- body word count (excludes YAML front matter, tables, the References section
  and the 'Items Claude could not verify' section)
- every IFRS 18 / IAS 7 / IAS 33 / IAS 34 paragraph cited, and whether it is
  in sources/verified-source-notes.md
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VERIFIED = (ROOT / "sources" / "verified-source-notes.md").read_text(encoding="utf-8")

# Paragraphs verified in the source notes, by standard.
def verified_paras():
    ok = {"IFRS 18": set(), "IAS 7": set(), "IAS 33": set(), "IAS 34": set()}
    section = "IFRS 18"
    for line in VERIFIED.splitlines():
        if line.startswith("## IAS 7"):
            section = "IAS 7"
        elif line.startswith("## IAS 34 and IAS 33"):
            section = "IAS 34/33"
        elif line.startswith("## SECP"):
            section = None
        m = re.match(r"\|\s*([^|]+?)\s*\|", line)
        if not m or section is None:
            continue
        cell = m.group(1)
        if section == "IAS 34/33":
            for std, p in re.findall(r"(IAS 3[34])\.([0-9A-Za-z()]+(?:–[0-9A-Z]+)?)", cell):
                for x in expand(p):
                    ok[std].add(x)
            continue
        for part in re.split(r",\s*", cell):
            for x in expand(part.strip()):
                ok[section].add(x)
    return ok


def expand(token):
    """'C4–C5' -> {C4, C5}; '119–120' -> {119, 120}; '53(c)' -> {53}."""
    token = re.sub(r"\(.*?\)", "", token).strip()
    m = re.match(r"^([A-Z]?)(\d+)([A-Z]?)\s*–\s*([A-Z]?)(\d+)([A-Z]?)$", token)
    if m and not m.group(3) and not m.group(6):
        pre = m.group(1)
        return {f"{pre}{i}" for i in range(int(m.group(2)), int(m.group(5)) + 1)}
    if m:  # e.g. 34A–34D
        base, a, b = m.group(2), m.group(3), m.group(6)
        return {f"{base}{chr(c)}" for c in range(ord(a), ord(b) + 1)}
    return {token} if token else set()


def body_text(md):
    md = re.sub(r"^---\n.*?\n---\n", "", md, flags=re.S)
    out, skip = [], False
    for line in md.splitlines():
        if re.match(r"^#{1,3} (References|Items Claude could not verify|Glossary)", line):
            skip = True
            continue
        if skip and re.match(r"^#{1,2} ", line):
            skip = False
        if skip or line.strip().startswith("|"):
            continue
        out.append(line)
    return "\n".join(out)


TOKEN = r"[A-Z]?\d+[A-Z]?(?:\([a-z0-9]+\))*(?:–[A-Z]?\d+[A-Z]?(?:\([a-z0-9]+\))*)?"


def cited(md):
    refs = []
    for std in ["IFRS 18", "IAS 7", "IAS 33", "IAS 34"]:
        pat = re.escape(std) + r"\.(" + TOKEN + r"(?:,\s*" + TOKEN + r")*)"
        for m in re.finditer(pat, md):
            for part in re.split(r",\s*", m.group(1)):
                for x in expand(part):
                    refs.append((std, x))
    return refs


def main(path):
    md = Path(path).read_text(encoding="utf-8")
    words = len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'’.,%/-]*", body_text(md)))
    print(f"Body word count: {words}")
    ok = verified_paras()
    bad = sorted({(s, p) for s, p in cited(md) if p not in ok[s] and not re.match(r"^\d+\.\d", p)})
    total = len(set(cited(md)))
    print(f"Distinct paragraph citations: {total}")
    if bad:
        print("Citations NOT in verified-source-notes.md:")
        for s, p in bad:
            print(f"  {s}.{p}")
    else:
        print("All paragraph citations are in verified-source-notes.md")


if __name__ == "__main__":
    main(sys.argv[1])
