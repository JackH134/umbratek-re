"""State check before attempting motion/calibration."""
import json

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def post(path, body=None, timeout=10):
    try:
        return requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": str(exc)}


print("connect      :", post("/api/connect", {"ip": "192.168.1.84"}))
print("run_state    :", post("/api/get_motion_mode", {}))
print("motion_en    :", post("/api/get_motion_en", {}))
print("controller err:", post("/api/get_error_code", {}))
print("servo_msg    :", post("/api/get_servo_msg", {}))

for sid in (1, 4):
    post("/api/select_servo", {"pw": "pw123", "id": sid})
    print(f"J{sid} enable    :", post("/api/get_servo_info", {"pw": "pw123", "info_type": "enable"}))
    print(f"J{sid} brake     :", post("/api/get_servo_info", {"pw": "pw123", "info_type": "brake"}))
    print(f"J{sid} error     :", post("/api/get_servo_info", {"pw": "pw123", "info_type": "get_error"}))
