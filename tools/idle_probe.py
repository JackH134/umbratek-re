"""Is the controller idling/sleeping, or is the bus genuinely dead?"""
import json
import time

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def post(path, body=None, timeout=15):
    try:
        r = requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout)
        return r.json()
    except Exception as exc:
        return {"error": f"{type(exc).__name__}"}


def get(path, timeout=15):
    try:
        return requests.get(BASE + path, headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": f"{type(exc).__name__}"}


print("connect        :", post("/api/connect", {"ip": "192.168.1.84"}))
print("controller_run :", post("/api/check_controller_run", {}))
print("motion_mode    :", post("/api/get_motion_mode", {}))
print("motion_en      :", post("/api/get_motion_en", {}))
print("error_code     :", post("/api/get_error_code", {}))
print("sleep GET      :", get("/api/sleep_instruction"))
print("sleep POST{}    :", post("/api/sleep_instruction", {}))
print("getNetwork     :", post("/api/getNetwork", {}))

print("\npolling servo_msg while a dashboard WebSocket is held open:")
for i in range(12):
    r = post("/api/get_servo_msg", {})
    print(f"  t+{i * 2:>2}s  {r.get('rxdata')}")
    time.sleep(2)
