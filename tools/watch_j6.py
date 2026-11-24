"""Watch J6 return after cal_multi."""
import json
import time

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
print(f"{'t':>4}  J6 err / temp / volt")
seen = []
for i in range(25):
    s = (p("/api/get_servo_version", {"ids": [6]}).get("versions") or [{}])[0]
    e = s.get("error")
    print(f"{i * 3:>4}s  err={e} temp={s.get('temperature')} volt={s.get('volt')}")
    if e is not None and e != "-":
        seen.append(str(e))
    time.sleep(3)

print("\nobserved codes after command:", seen[-5:] if seen else "none (no replies)")
