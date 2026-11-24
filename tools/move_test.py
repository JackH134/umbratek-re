"""One small, slow joint move, with before/after verification.

    python move_test.py <joint 1-6> <delta_rad>

Sequence matches what the UI does: set_state(0) -> move -> set_state(4).
"""
import json
import subprocess
import sys
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
TOOLS = r"C:\Users\jack\Documents\Default Project\umbratek-re\tools"
NODE = r"C:\Program Files\nodejs\node.exe"

JOINT = int(sys.argv[1]) if len(sys.argv) > 1 else 6
DELTA = float(sys.argv[2]) if len(sys.argv) > 2 else 0.05


def p(path, body=None, timeout=20):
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
print("motion_en:", p("/api/get_motion_en"))
if (p("/api/get_motion_en").get("ables") or 0) == 0:
    print("enabling all ...", p("/api/set_motion_en", {"axis": 100, "en": 1}))
    time.sleep(1)

before = joints()
if before is None:
    print("cannot read joints; aborting")
    raise SystemExit(1)
print("before:", [round(v, 5) for v in before])

target = list(before)
target[JOINT - 1] = before[JOINT - 1] + DELTA
print(f"target: J{JOINT} {before[JOINT - 1]:.5f} -> {target[JOINT - 1]:.5f} rad "
      f"({DELTA:+.3f} rad = {DELTA * 57.2958:+.2f} deg)")

print("set_state(0):", p("/api/set_state", {"state": 0}))
time.sleep(0.4)
print("set_joint_pos:", p("/api/set_joint_pos", {"pos": target, "velo": 0.1, "acc": 20}))

for i in range(10):
    time.sleep(0.8)
    j = joints()
    if j is None:
        print(f"  {i}: no feedback")
        continue
    print(f"  {i}: J{JOINT}={j[JOINT - 1]:+.5f}  all={[round(v, 4) for v in j]}")
    if abs(j[JOINT - 1] - target[JOINT - 1]) < 0.005:
        print("  target reached")
        break

print("set_state(4):", p("/api/set_state", {"state": 4}))
after = joints()
print("after:", [round(v, 5) for v in after] if after else None)
