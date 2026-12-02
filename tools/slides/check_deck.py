"""Sanity-check the generated .pptx: slide count, text per slide, encoding."""
import re
import sys
import zipfile
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

p = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(
    r"C:\Users\jack\Documents\Default Project\umbratek-re\docs\reverse-engineering-umbratek.pptx")
z = zipfile.ZipFile(p)
slides = sorted([n for n in z.namelist() if re.match(r"ppt/slides/slide\d+\.xml$", n)],
                key=lambda n: int(re.search(r"(\d+)\.xml", n).group(1)))

print(f"file   : {p.name}  {p.stat().st_size/1024:.0f} KB")
print(f"slides : {len(slides)}")
print(f"notes  : {len([n for n in z.namelist() if n.startswith('ppt/notesSlides/')])}")
print()

bad = 0
for n in slides:
    xml = z.read(n).decode("utf-8", "replace")
    texts = re.findall(r"<a:t>([^<]*)</a:t>", xml)
    joined = " | ".join(t.strip() for t in texts if t.strip())
    if "\ufffd" in joined:
        bad += 1
    idx = int(re.search(r"(\d+)\.xml", n).group(1))
    print(f"{idx:>2}. {joined[:110]}")
    if len(texts) == 0:
        print("     !! no text on this slide")

print()
print("encoding damage:", "none" if bad == 0 else f"{bad} slide(s)")
print("media files   :", [n for n in z.namelist() if n.startswith("ppt/media/")] or "none (all native shapes)")
