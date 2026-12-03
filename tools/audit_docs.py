"""Audit the documentation: consistency, stale claims, numbers, structure."""
import re
import sys
from collections import Counter
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
ROOT = Path(r"C:\Users\jack\Documents\Default Project\umbratek-re")
docs = sorted((ROOT / "docs").glob("*.md")) + [ROOT / "README.md"]

# phrases that were true at some point and are now wrong or misleading
RISK = [
    (r"E-?stop cuts", "claims E-stop cuts servo power (disproved)"),
    (r"cells? (are|is) dead", "claims dead cells (disproved)"),
    (r"dead cell", "claims dead cell"),
    (r"battery is (flat|dead)|flat cell", "battery theory"),
    (r"deliberately \*\*not\*\* tested|deliberately not tested", "stale 'not tested' claim"),
    (r"was not tested|were not executed due", "check if still true"),
    (r"never (reached|got) the", "check"),
    (r"TODO|FIXME|XXX", "unfinished marker"),
]

text_all = {}
for p in docs:
    text_all[p.name] = p.read_text(encoding="utf-8", errors="replace")

print("=" * 70)
print("1. stale-claim scan")
print("=" * 70)
hits = 0
for name, text in text_all.items():
    for line_no, line in enumerate(text.splitlines(), 1):
        for pat, why in RISK:
            if re.search(pat, line, re.I):
                hits += 1
                print(f"  {name}:{line_no}  [{why}]\n     {line.strip()[:110]}")
print(f"  -> {hits} hit(s)")

print()
print("=" * 70)
print("2. key numbers, per file")
print("=" * 70)
NUMBERS = ["144", "70 ", "23 ", "62 ", "77 ", "112", "260", "9540", "9,540",
           "0.19", "2.4 V", "45.7", "48.1", "944"]
for name, text in text_all.items():
    found = Counter()
    for n in NUMBERS:
        c = len(re.findall(re.escape(n), text))
        if c:
            found[n.strip()] = c
    if found:
        print(f"  {name:<40} {dict(found)}")

print()
print("=" * 70)
print("3. structure: headings per document")
print("=" * 70)
for name, text in text_all.items():
    h2 = [l for l in text.splitlines() if l.startswith("## ")]
    print(f"  {name:<40} {len(h2):>2} sections, {len(text.splitlines()):>4} lines")

print()
print("=" * 70)
print("4. cross-references to docs/ files that exist")
print("=" * 70)
existing = {p.name for p in (ROOT / "docs").glob("*.md")}
bad = 0
for name, text in text_all.items():
    for m in re.finditer(r"docs/([0-9][\w.-]*\.md)", text):
        if m.group(1) not in existing:
            bad += 1
            print(f"  {name}: references missing docs/{m.group(1)}")
print(f"  -> {bad} broken reference(s)")
