"""Watch J4 after the cal_multi attempt."""
import json
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def p(path, body=None, timeout=15):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


p("/api/connect", {"ip": "192.168.1.84"})
print(f"{'t':>4}  J4 temp/volt/err        comm(J1..J6)")
for i in range(20):
    v = (p("/api/get_servo_version", {"ids": [4]}).get("versions") or [{}])[0]
    msg = p("/api/get_servo_msg").get("rxdata")
    comm = (msg or "").split()[:6]
    print(f"{i * 3:>4}s  temp={v.get('temperature')} volt={v.get('volt')} err={v.get('error')}   {comm}")
    time.sleep(3)
