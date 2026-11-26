"""QA pass: broken relative links (incl. anchors), replacement chars, fences."""
import re
from pathlib import Path

ROOT = Path(r"C:\Users\jack\Documents\Default Project\umbratek-re")
problems = []

md_files = [p for p in
            (list(ROOT.glob("*.md")) + list((ROOT / "docs").glob("*.md")) + list(ROOT.glob("tools/*.md")))
            if p.is_file()]

link_re = re.compile(r"\]\(([^)]*)\)")


def slug(heading: str) -> str:
    s = heading.strip().lower()
    s = re.sub(r"[^\w\s-]", "", s)
    # GitHub replaces each whitespace character with a hyphen and does NOT
    # collapse runs, so "warning — connection" -> "warning--connection".
    return re.sub(r"\s", "-", s)


def anchors(path: Path) -> set:
    out = set()
    for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
        m = re.match(r"^#{1,6}\s+(.*)$", line)
        if m:
            out.add(slug(m.group(1)))
    return out


for p in md_files:
    text = p.read_text(encoding="utf-8", errors="replace")
    rel = p.relative_to(ROOT)

    if "\ufffd" in text:
        problems.append(f"{rel}: contains U+FFFD replacement char")

    fences = sum(1 for l in text.splitlines() if l.strip().startswith("```"))
    if fences % 2:
        problems.append(f"{rel}: unbalanced code fences ({fences})")

    for m in link_re.finditer(text):
        raw = m.group(1).strip()
        if not raw or raw.startswith(("http://", "https://", "mailto:")):
            continue
        target, _, frag = raw.partition("#")
        target = target.split()[0] if target else ""
        base = p.parent if not target else (p.parent / target)
        if target and not base.resolve().exists():
            problems.append(f"{rel}: broken link -> {raw}")
            continue
        if frag:
            doc = base.resolve() if target else p
            if doc.suffix == ".md" and frag not in anchors(doc):
                problems.append(f"{rel}: dead anchor -> {raw}")

print(f"checked {len(md_files)} markdown files")
if problems:
    print(f"\n{len(problems)} issue(s):")
    for x in problems:
        print("  -", x)
else:
    print("links, anchors, encoding and fences all OK")
