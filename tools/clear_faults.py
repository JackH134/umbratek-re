"""Clear latched controller faults, then re-read run state."""
import json
import sys
import time

import requests

sys.path.insert(0, r"C:\Users\jack\Documents\Default Project\umbratek-re\client")
from umbratek import ControllerClient, TcpTransport, UxbusClient  # noqa: E402

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def post(path, body=None, timeout=15):
    try:
        return requests.post(BASE + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": f"{type(exc).__name__}"}


def state():
    with UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1, timeout=1.0) as u:
        c = ControllerClient(u)
        return {"run_state": c.get_run_state(), "en": c.get_motion_enable(),
                "err": c.get_error_code(), "servo": c.get_servo_errors()}


print("before      :", state())
print("error_code  :", post("/api/get_error_code"))

print("\nclearing error (POST /api/clean_err) ...")
print("  ->", post("/api/clean_err"))
time.sleep(1.5)

print("\nafter       :", state())
print("error_code  :", post("/api/get_error_code"))
print("motion_mode :", post("/api/get_motion_mode"))
