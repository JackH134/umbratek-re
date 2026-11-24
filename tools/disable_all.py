"""Disable all joints, then verify positions and errors return to normal."""
import json
import subprocess
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
TOOLS = r"C:\Users\jack\Documents\Default Project\umbratek-re\tools"
NODE = r"C:\Program Files\nodejs\node.exe"


def p(path, body=None, timeout=15):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


def joints():
    out = subprocess.run([NODE, f"{TOOLS}\\ws_joints.js", "192.168.1.84"],
                         capture_output=True, text=True, timeout=15)
    try:
        return json.loads(out.stdout.strip().splitlines()[-1])
    except Exception:
        return None


p("/api/connect", {"ip": "192.168.1.84"})
print("motion_en before:", p("/api/get_motion_en"))
print("joints before   :", joints())

print("\ndisabling all ...")
print("  ->", p("/api/set_motion_en", {"axis": 100, "en": 0}))
time.sleep(3)

print("motion_en after :", p("/api/get_motion_en"))
print("joints after    :", joints())
time.sleep(2)
print("joints again    :", joints())

v = p("/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]})
print("\nservo errors:")
for s in v.get("versions", []):
    print(f"  id {s.get('id')}: err={s.get('error')} temp={s.get('temperature')} volt={s.get('volt')}")
print("ctrl error:", p("/api/get_error_code"))
