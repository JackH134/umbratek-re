"""Ordered motion test: resume -> enable -> move -> stop -> disable.

Records joint feedback at every stage so we can see whether the controller's
state stays healthy through a full cycle.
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
DELTA = float(sys.argv[2]) if len(sys.argv) > 2 else 0.03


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


def report(tag):
    j = joints()
    en = p("/api/get_motion_en").get("ables")
    err = p("/api/get_error_code").get("error")
    shown = [round(v, 4) for v in j] if j else None
    print(f"  {tag:<22} joints={shown}  able={en}  ctrl_err={err}")
    return j


p("/api/connect", {"ip": "192.168.1.84"})
print("stage log:")
before = report("after reboot")
if not before or before[JOINT - 1] == 0:
    print("\njoint feedback is zero/missing after reboot - not moving. Reboot again.")
    raise SystemExit(1)

print("\n1) set_state(0):", p("/api/set_state", {"state": 0}))
time.sleep(0.5)
report("resumed")

print("2) enable all:", p("/api/set_motion_en", {"axis": 100, "en": 1}))
time.sleep(1.5)
report("enabled")

target = list(before)
target[JOINT - 1] = before[JOINT - 1] + DELTA
print(f"3) moving J{JOINT} {before[JOINT - 1]:+.4f} -> {target[JOINT - 1]:+.4f} rad")
print("   ->", p("/api/set_joint_pos", {"pos": target, "velo": 0.1, "acc": 20}))
for _ in range(6):
    time.sleep(0.8)
    j = joints()
    if j:
        print(f"   J{JOINT}={j[JOINT - 1]:+.4f}")

print("4) set_state(4):", p("/api/set_state", {"state": 4}))
time.sleep(0.5)
print("5) disable all:", p("/api/set_motion_en", {"axis": 100, "en": 0}))
time.sleep(2.5)
final = report("stopped+disabled")

print("\nverdict:",
      "HEALTHY - feedback survived the cycle" if final and any(final)
      else "DEGRADED - feedback zeroed again, reboot needed")
