"""Watch one joint return after a calibration command."""
import json
import sys
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
JOINT = int(sys.argv[1]) if len(sys.argv) > 1 else 5
ROUNDS = int(sys.argv[2]) if len(sys.argv) > 2 else 30


def p(path, body=None, timeout=12):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


p("/api/connect", {"ip": "192.168.1.84"})
print(f"{'t':>4}  J{JOINT} err / temp / volt")
codes = []
for i in range(ROUNDS):
    s = (p("/api/get_servo_version", {"ids": [JOINT]}).get("versions") or [{}])[0]
    e, t, v = s.get("error"), s.get("temperature"), s.get("volt")
    print(f"{i * 3:>4}s  err={e} temp={t} volt={v}")
    if e not in (None, "-"):
        codes.append(str(e))
    time.sleep(3)
print(f"\nJ{JOINT} codes observed: {codes[-6:] if codes else 'none'}")
