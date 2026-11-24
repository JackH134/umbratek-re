"""Is select_servo broken globally, or only for some joints?"""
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


p("/api/connect", {"ip": "192.168.1.84"})
print("motion_en:", p("/api/get_motion_en"))
print("ctrl err :", p("/api/get_error_code"))

for attempt in range(2):
    print(f"\n--- pass {attempt + 1} ---")
    for sid in range(1, 7):
        r = p("/api/select_servo", {"pw": PW, "id": sid})
        print(f"  select_servo({sid}) -> {r.get('ret')}  success={r.get('success')}")
        time.sleep(0.4)

print("\nnow try reading cal_status right after selecting 6:")
print("  select(6):", p("/api/select_servo", {"pw": PW, "id": 6}))
print("  cal_status:", p("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"}))
