"""Poll the per-joint comm/error view a few times to see if the bus is alive."""
import json
import time

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def post(path, body, timeout=20):
    return requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout).json()


post("/api/connect", {"ip": "192.168.1.84"})
for i in range(6):
    r = post("/api/get_servo_msg", {})
    n = post("/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]})
    print(f"t+{i * 2}s  servo_msg={r.get('rxdata')}  version_ret={n.get('ret')}")
    time.sleep(2)
