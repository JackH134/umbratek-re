"""Reconnect the dashboard session and read the bus."""
import json
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def p(path, body=None, timeout=20):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


print("disconnect:", p("/api/disconnect"))
time.sleep(2)
print("connect   :", p("/api/connect", {"ip": "192.168.1.84"}))
time.sleep(1)
print("check     :", p("/api/checkConnect"))
print("ctrl run  :", p("/api/check_controller_run"))
print("uuid      :", p("/api/get_uuid"))

v = p("/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]})
print("\nget_servo_version ret:", v.get("ret"))
for s in v.get("versions", []):
    print(f"  id {s.get('id')}: err={s.get('error')} temp={s.get('temperature')} volt={s.get('volt')}")
print("servo_msg:", p("/api/get_servo_msg").get("rxdata"))
