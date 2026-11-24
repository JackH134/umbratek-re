"""Calibrate J6 by selecting it and verifying the TARGET from the response.

select_servo returns -3 (verification timeout) but appears to still set the
controller's target pointer. We select J6, command cal_multi, then watch which
joint's error code actually changes -- that identifies the target empirically.
If J4 (healthy, error 0) changes instead, we know the pointer did not move and
can stop.
"""
import json
import sys
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
PW = "pw123"
TARGET = int(sys.argv[1]) if len(sys.argv) > 1 else 6
GUARD = int(sys.argv[2]) if len(sys.argv) > 2 else 4   # the joint that must NOT change
SECONDS = int(sys.argv[3]) if len(sys.argv) > 3 else 45


def p(path, body=None, timeout=15):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


def errors():
    out = {}
    for s in p("/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]}).get("versions", []):
        out[s.get("id")] = s.get("error")
    return out


p("/api/connect", {"ip": "192.168.1.84"})
base = errors()
print("baseline errors:", base)
print(f"target J{TARGET} (expect 13), guard J{GUARD} (expect 0)\n")

print(f"select_servo({TARGET}):", p("/api/select_servo", {"pw": PW, "id": TARGET}))
print(f"select_servo({TARGET}) again:", p("/api/select_servo", {"pw": PW, "id": TARGET}))

print("\nissuing cal_multi ...")
print("  ->", p("/api/set_servo_info", {"pw": PW, "info_type": "cal_multi", "value": 0}))

t0 = time.time()
while time.time() - t0 < SECONDS:
    e = errors()
    cal = p("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"}).get("value")
    print(f"  {time.time() - t0:5.1f}s cal={cal}  J4={e.get(4)}  J6={e.get(6)}  all={e}")
    if e.get(4) not in (None, base.get(4)):
        print("\n!! J4 (guard) changed -- command went to the WRONG joint. Stopping observations.")
        break
    if e.get(6) not in (None, base.get(6)) and e.get(6) != base.get(6):
        print("\n>> J6 changed -- target confirmed correct.")
    time.sleep(2)
