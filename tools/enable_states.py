"""Per-joint enable state, and whether select_servo works now."""
import json
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
PW = "pw123"


def p(path, body=None, timeout=15):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


p("/api/connect", {"ip": "192.168.1.84"})
print("motion_en (bitfield):", p("/api/get_motion_en"))
print()
print(f"{'id':>3} {'select':>7} {'enable':>7} {'brake':>6} {'err':>6} {'volt':>7}")

for sid in range(1, 7):
    sel = p("/api/select_servo", {"pw": PW, "id": sid})
    en = p("/api/get_servo_info", {"pw": PW, "info_type": "enable"}).get("value")
    br = p("/api/get_servo_info", {"pw": PW, "info_type": "brake"}).get("value")
    v = (p("/api/get_servo_version", {"ids": [sid]}).get("versions") or [{}])[0]
    print(f"{sid:>3} {str(sel.get('ret')):>7} {str(en):>7} {str(br):>6} "
          f"{str(v.get('error')):>6} {str(v.get('volt')):>7}")
    time.sleep(0.4)
