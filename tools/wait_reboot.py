"""Wait for the controller to come back after a reboot, then report bus state."""
import json
import time

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def post(path, body, timeout=8):
    return requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout).json()


print("waiting for controller...")
up = False
for i in range(60):
    try:
        r = requests.get(BASE + "/api/check_controller_run", timeout=3)
        if r.status_code == 200:
            print(f"  responding after ~{i * 3}s")
            up = True
            break
    except Exception:
        pass
    time.sleep(3)

if not up:
    print("controller did not come back within 180s")
    raise SystemExit(1)

time.sleep(5)
print("connect    :", post("/api/connect", {"ip": "192.168.1.84"}))
print("controller :", post("/api/check_controller_run", {}))
print("run/mode   :", post("/api/get_motion_mode", {}), post("/api/get_motion_en", {}))

for i in range(10):
    r = post("/api/get_servo_msg", {})
    print(f"  t+{i * 3:>2}s servo_msg={r.get('rxdata')}")
    raw = (r.get("rxdata") or "").split()
    if raw and any(int(x) != -3 for x in raw[:6]):
        print("  >>> servo bus is answering")
        break
    time.sleep(3)
