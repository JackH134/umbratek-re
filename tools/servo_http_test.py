"""Can we reach servo-level operations over Ethernet? Test the servo endpoints."""
import json
import time

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def post(path, body=None, timeout=20):
    try:
        r = requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout)
        return r.text.strip()[:220]
    except Exception as exc:
        return f"<{type(exc).__name__}>"


print("connect            :", post("/api/connect", {"ip": "192.168.1.84"}))
time.sleep(1)

print("\n-- per-servo version (ids 1..6) --")
print(" ", post("/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]}))

for sid in (1, 3, 4):
    print(f"\n-- select_servo({sid}) --")
    print(" ", post("/api/select_servo", {"pw": "pw123", "id": sid}))
    for info in ("enable", "brake", "cal_status", "get_error"):
        print(f"  get_servo_info({info:10s}):", post("/api/get_servo_info", {"pw": "pw123", "info_type": info}))

print("\n-- raw inject (write-only path) --")
print(" ", post("/api/set_pass_rs485_que", {"data": [170, 1, 1, 2, 240, 109]}))

