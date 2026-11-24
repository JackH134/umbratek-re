"""Quantify servo-bus read stability."""
import json
import time

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}

requests.post(BASE + "/api/connect", data=json.dumps({"ip": "192.168.1.84"}), headers=H, timeout=8)
seen = []
for i in range(8):
    r = requests.post(BASE + "/api/get_servo_msg", data="{}", headers=H, timeout=8).json()
    raw = r.get("rxdata")
    seen.append(raw)
    print(f"{i}: {raw}")
    time.sleep(0.8)

print("\nunique payloads:", len(set(seen)), "of", len(seen))
if len(set(seen)) > 1:
    print("=> reads disagree: the controller is not getting clean frames from the bus")
