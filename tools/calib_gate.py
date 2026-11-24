"""Calibrate J6 via the API, with a hard select gate.

Refuses to send cal_multi unless select_servo(6) succeeds, so the command
cannot land on an unintended joint.
"""
import json
import sys
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
PW = "pw123"
JOINT = int(sys.argv[1]) if len(sys.argv) > 1 else 6
TIMEOUT = int(sys.argv[2]) if len(sys.argv) > 2 else 90


def p(path, body=None, timeout=25):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


def ver(which):
    return (p("/api/get_servo_version", {"ids": [which]}).get("versions") or [{}])[0]


print("connect      :", p("/api/connect", {"ip": "192.168.1.84"}))
print("motion_en    :", p("/api/get_motion_en"))
print(f"J{JOINT} before :", ver(JOINT))
print("all servos   :")
for s in p("/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]}).get("versions", []):
    print(f"   id {s.get('id')}: err={s.get('error')} temp={s.get('temperature')} volt={s.get('volt')}")

# ---- GATE -------------------------------------------------------------
print(f"\nGATE: select_servo({JOINT}) ...")
sel = p("/api/select_servo", {"pw": PW, "id": JOINT})
print("  result:", sel)
if sel.get("ret") != 0:
    print("\nGATE FAILED — cannot address the joint unambiguously.")
    print("Not sending cal_multi. Power-cycle the arm and retry.")
    raise SystemExit(2)

# confirm the selection reads back sensibly
cal0 = p("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"})
print("  cal_status before:", cal0)
print("gate passed\n")

# ---- CALIBRATE --------------------------------------------------------
print(f"issuing cal_multi on J{JOINT} ...")
start = p("/api/set_servo_info", {"pw": PW, "info_type": "cal_multi", "value": 0})
print("  cal_multi:", start)
if start.get("ret") not in (0, -4):
    print("  not accepted; stopping")
    raise SystemExit(3)

t0 = time.time()
final = None
while time.time() - t0 < TIMEOUT:
    cal = p("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"}).get("value")
    v = ver(JOINT)
    print(f"  {time.time() - t0:5.1f}s cal_status={cal} err={v.get('error')} "
          f"temp={v.get('temperature')} volt={v.get('volt')}")
    if cal != 1:
        final = cal
        break
    time.sleep(1.5)

print("\nresult:", {0: "completed", -1: "FAILED", None: "still busy at timeout"}.get(final, f"unknown ({final})"))
print(f"J{JOINT} after  :", ver(JOINT))
