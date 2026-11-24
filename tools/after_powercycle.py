"""Post-power-cycle state: does multi-turn data survive?"""
import json

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def p(path, body=None, timeout=25):
    try:
        return requests.post(B + path, data=json.dumps(body or {}), headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


p("/api/connect", {"ip": "192.168.1.84"})

v = p("/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]})
print("get_servo_version ret:", v.get("ret"))
print(f"{'id':>3} {'temp':>6} {'volt':>7} {'error':>8}")
for s in v.get("versions", []):
    print(f"{str(s.get('id')):>3} {str(s.get('temperature')):>6} {str(s.get('volt')):>7} {str(s.get('error')):>8}")

print("\nservo_msg :", p("/api/get_servo_msg").get("rxdata"))
print("ctrl error:", p("/api/get_error_code"))
print("motion_en :", p("/api/get_motion_en"))
