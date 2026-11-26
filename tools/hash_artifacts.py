"""Hash the evidence artifacts so claims can be re-checked against exact bytes."""
import hashlib
import json
from pathlib import Path

ROOT = Path(r"C:\Users\jack\Documents\Default Project\umbratek-re")
ASAR_INSTALL = Path(r"C:\Users\jack\Downloads\umbratek_assistant")

TARGETS = [
    ("app.asar (vendor install)", ASAR_INSTALL / "resources" / "app.asar"),
    ("main.js (vendor bundle)", ROOT / "asar" / "dist" / "electron" / "main.js"),
    ("renderer.js (vendor bundle)", ROOT / "asar" / "dist" / "electron" / "renderer.js"),
    ("dashboard app.js (off device)", ROOT / "dashboard" / "app.d79af0a3.js"),
    ("main.pretty.js (derived)", ROOT / "main.pretty.js"),
    ("renderer.pretty.js (derived)", ROOT / "renderer.pretty.js"),
    ("dashboard/app.pretty.js (derived)", ROOT / "dashboard" / "app.pretty.js"),
    ("servo-registers.json (capture)", ROOT / "servo-registers.json"),
]


def sha256(p: Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


rows = []
for label, path in TARGETS:
    if not path.exists():
        rows.append({"artifact": label, "path": str(path), "sha256": None,
                     "bytes": None, "state": "absent"})
        continue
    rows.append({"artifact": label, "path": str(path), "sha256": sha256(path),
                 "bytes": path.stat().st_size, "state": "present"})

print(json.dumps(rows, indent=1))
with open(ROOT / "docs" / "_artifact-hashes.json", "w", encoding="utf-8") as fh:
    json.dump(rows, fh, indent=1)
print("\nwritten docs/_artifact-hashes.json")
