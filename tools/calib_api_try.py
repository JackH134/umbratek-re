"""Attempt multi-turn calibration on one joint via the HTTP API.

Prints every step so the outcome is unambiguous, and polls cal_status with a
hard timeout. Single joint only.
"""
import json
import sys
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
PW = "pw123"
JOINT = int(sys.argv[1]) if len(sys.argv) > 1 else 4
TIMEOUT = int(sys.argv[2]) if len(sys.argv) > 2 else 90


def p(path, body=None, timeout=25):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


def servo(which):
    return (p("/api/get_servo_version", {"ids": [which]}).get("versions") or [{}])[0]


print("connect           :", p("/api/connect", {"ip": "192.168.1.84"}))
print("before  motion_en :", p("/api/get_motion_en"))
print(f"before  J{JOINT}    :", servo(JOINT))
print("ctrl error        :", p("/api/get_error_code"))

print("\ndisabling all joints so 42s clear ...")
print("  set_motion_en(0,0):", p("/api/set_motion_en", {"axis": 0, "en": 0}))
time.sleep(1)
print("  motion_en now     :", p("/api/get_motion_en"))

print(f"\nselecting J{JOINT} ...")
print("  select_servo      :", p("/api/select_servo", {"pw": PW, "id": JOINT}))

print(f"\nissuing cal_multi on J{JOINT} ...")
start = p("/api/set_servo_info", {"pw": PW, "info_type": "cal_multi", "value": 0})
print("  cal_multi         :", start)

if not start.get("success"):
    print("\nREFUSED — the controller would not start calibration.")
    raise SystemExit(1)

print(f"\npolling cal_status (max {TIMEOUT}s): 1=busy, 0=done, -1=failed")
t0 = time.time()
final = None
while time.time() - t0 < TIMEOUT:
    r = p("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"})
    val = r.get("value")
    v = servo(JOINT)
    print(f"  {time.time() - t0:5.1f}s  cal_status={val}  err={v.get('error')} "
          f"temp={v.get('temperature')} volt={v.get('volt')}")
    if val != 1:
        final = val
        break
    time.sleep(1.5)

print("\nresult:", {0: "calibration completed", -1: "calibration FAILED",
                   None: "still busy at timeout"}.get(final, f"unknown ({final})"))
print(f"after   J{JOINT}    :", servo(JOINT))
print("after   motion_en :", p("/api/get_motion_en"))
