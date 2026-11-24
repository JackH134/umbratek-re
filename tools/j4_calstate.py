"""Read J4 calibration state explicitly."""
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
for i in range(6):
    sel = p("/api/select_servo", {"pw": PW, "id": 4})
    cal = p("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"})
    err = p("/api/get_servo_info", {"pw": PW, "info_type": "get_error"})
    en = p("/api/get_servo_info", {"pw": PW, "info_type": "enable"})
    v = (p("/api/get_servo_version", {"ids": [4]}).get("versions") or [{}])[0]
    print(f"{i * 4:>3}s select={sel.get('ret')} cal={cal.get('value')} err={err.get('value')} "
          f"en={en.get('value')}  version_err={v.get('error')}")
    time.sleep(4)
