"""Restore device_connect_conf to the values captured before it was cleared."""
import json

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}

ORIGINAL = {
    "data": False,
    "ip": "192.168.1.215",
    "init_position": {"J1": "41", "J2": "45", "J3": "45", "J4": "12", "J5": "12", "J6": 0},
    "joint_motion": {"acc": 69, "val": 25},
    "line_motion": {"acc": 3821, "val": 25},
}

print("before :", requests.get(B + "/api/device_connect_conf", timeout=10).text.strip()[:200])
r = requests.post(B + "/api/device_connect_conf", data=json.dumps(ORIGINAL), headers=H, timeout=15)
print("restore:", r.status_code, r.text.strip()[:200])
print("after  :", requests.get(B + "/api/device_connect_conf", timeout=10).text.strip()[:400])
