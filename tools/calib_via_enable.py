"""Test: does select_servo work when a HEALTHY joint is enabled?

Uses J3 (error 0) as the keepalive, then selects J6. If select succeeds it
immediately runs the J6 calibration, polling cal_status throughout, and finally
restores the disabled state.
"""
import json
import sys
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
PW = "pw123"
KEEPALIVE = 3
TARGET = 6
DO_CAL = "--cal" in sys.argv
TIMEOUT = 90


def p(path, body=None, timeout=20):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


def ver(which):
    return (p("/api/get_servo_version", {"ids": [which]}).get("versions") or [{}])[0]


def disable_all():
    p("/api/set_motion_en", {"axis": 0, "en": 0})


p("/api/connect", {"ip": "192.168.1.84"})
print("start motion_en:", p("/api/get_motion_en"))

print(f"\nenabling healthy J{KEEPALIVE} as keepalive ...")
print("  ->", p("/api/set_motion_en", {"axis": KEEPALIVE, "en": 1}))
time.sleep(1.5)
en = p("/api/get_motion_en")
print("  motion_en now :", en)

print(f"\nselecting J{TARGET} ...")
ok = False
for i in range(3):
    r = p("/api/select_servo", {"pw": PW, "id": TARGET})
    print(f"  select({TARGET}) -> ret={r.get('ret')} success={r.get('success')}")
    if r.get("ret") == 0:
        ok = True
        break
    time.sleep(0.8)

if not ok:
    print("\nselect still fails; not calibrating. Restoring state.")
    disable_all()
    print("motion_en:", p("/api/get_motion_en"))
    raise SystemExit(2)

print("\nselect OK. cal_status before:", p("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"}))

if not DO_CAL:
    print("dry stop (pass --cal to actually calibrate). Restoring state.")
    disable_all()
    raise SystemExit(0)

print(f"\nissuing cal_multi on J{TARGET} ...")
print("  ->", p("/api/set_servo_info", {"pw": PW, "info_type": "cal_multi", "value": 0}))

t0 = time.time()
final = None
while time.time() - t0 < TIMEOUT:
    cal = p("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"}).get("value")
    v = ver(TARGET)
    print(f"  {time.time() - t0:5.1f}s cal_status={cal} err={v.get('error')} "
          f"temp={v.get('temperature')} volt={v.get('volt')}")
    if cal != 1:
        final = cal
        break
    time.sleep(1.5)

print("\nresult:", {0: "completed", -1: "FAILED", None: "busy at timeout"}.get(final, f"unknown ({final})"))
print(f"J{TARGET} after:", ver(TARGET))

print("\nrestoring: disabling all joints")
disable_all()
print("motion_en:", p("/api/get_motion_en"))
