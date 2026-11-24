"""Does select_servo need at least one joint enabled?

Enables J6 only (STO is active, so no motion expected), tests select, then
restores the disabled state.
"""
import json
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
PW = "pw123"


def p(path, body=None, timeout=12):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


def ver(which):
    return (p("/api/get_servo_version", {"ids": [which]}).get("versions") or [{}])[0]


p("/api/connect", {"ip": "192.168.1.84"})
print("before  motion_en:", p("/api/get_motion_en"), " J6:", ver(6))

print("\nenabling J6 only ...")
print("  set_motion_en(6,1):", p("/api/set_motion_en", {"axis": 6, "en": 1}))
time.sleep(1.5)
print("  motion_en now     :", p("/api/get_motion_en"))
print("  J6 now            :", ver(6))

print("\nselecting J6 while enabled ...")
for i in range(3):
    r = p("/api/select_servo", {"pw": PW, "id": 6})
    print(f"  select(6) -> ret={r.get('ret')} success={r.get('success')}")
    time.sleep(0.6)

print("\ncal_status read:", p("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"}))

print("\nrestoring disabled state ...")
print("  set_motion_en(0,0):", p("/api/set_motion_en", {"axis": 0, "en": 0}))
time.sleep(1)
print("  motion_en final   :", p("/api/get_motion_en"))
print("  J6 final          :", ver(6))
