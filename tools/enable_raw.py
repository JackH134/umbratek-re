"""Call set_motion_en directly and show the RAW response."""
import json

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def raw(path, body=None, timeout=15):
    try:
        if body is None:
            r = requests.get(B + path, headers=H, timeout=timeout)
        else:
            r = requests.post(B + path, data=json.dumps(body), headers=H, timeout=timeout)
        return r.status_code, r.text.strip()[:300]
    except Exception as exc:
        return "EXC", f"{type(exc).__name__}: {exc}"


print("connect        :", raw("/api/connect", {"ip": "192.168.1.84"}))
print("motion_en now  :", raw("/api/get_motion_en", {}))
print()
for axis in (100, 1, 6):
    print(f"set_motion_en({axis},1):", raw("/api/set_motion_en", {"axis": axis, "en": 1}))
    print("   motion_en after :", raw("/api/get_motion_en", {}))
