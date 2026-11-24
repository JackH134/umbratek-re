"""Motion test v2: enable first, then set_state(0) immediately before the move."""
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


p("/api/connect", {"ip": "192.168.1.84"})
before = joints()
print("before :", [round(v, 4) for v in before] if before else None,
      " able=", p("/api/get_motion_en").get("ables"))

print("\n1) enable all      :", p("/api/set_motion_en", {"axis": 100, "en": 1}))
time.sleep(1.0)

target = list(before)
target[JOINT - 1] = before[JOINT - 1] + DELTA
print(f"2) set_state(0)    :", p("/api/set_state", {"state": 0}))
print(f"3) move J{JOINT} -> {target[JOINT - 1]:+.4f}:", 
      p("/api/set_joint_pos", {"pos": target, "velo": 0.1, "acc": 20}))

moved = False
for i in range(8):
    time.sleep(0.7)
    j = joints()
    if j:
        print(f"   {i}: J{JOINT}={j[JOINT - 1]:+.4f}")
        if abs(j[JOINT - 1] - target[JOINT - 1]) < 0.005:
            moved = True
            break

print("\n4) set_state(4)    :", p("/api/set_state", {"state": 4}))
print("5) disable all     :", p("/api/set_motion_en", {"axis": 100, "en": 0}))
time.sleep(1.5)
print("final  :", [round(v, 4) for v in (joints() or [])],
      " able=", p("/api/get_motion_en").get("ables"),
      " err=", p("/api/get_error_code").get("error"))
print("\nMOVE:", "SUCCESS" if moved else "DID NOT MOVE")
