"""Is the controller's motion process actually running?"""
import json

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def p(path, body=None, timeout=12):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


p("/api/connect", {"ip": "192.168.1.84"})
for ep in ("/api/check_controller_run", "/api/get_motion_mode", "/api/get_motion_en",
           "/api/get_error_code", "/api/get_servo_msg", "/api/parameter"):
    print(f"{ep:28s} {p(ep)}")
