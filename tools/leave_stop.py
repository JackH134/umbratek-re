"""Read run state, then attempt to leave STOP via set_state(0)."""
import json
import sys
import time

import requests

sys.path.insert(0, r"C:\Users\jack\Documents\Default Project\umbratek-re\client")
from umbratek import ControllerClient, TcpTransport, UxbusClient  # noqa: E402

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def p(path, body=None, timeout=15):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


def state():
    with UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1, timeout=1.0) as u:
        c = ControllerClient(u)
        return c.get_run_state(), c.get_motion_enable(), c.get_error_code()


p("/api/connect", {"ip": "192.168.1.84"})
print("before  run/en/err:", state())

print("\nPOST /api/set_state {state:0} ...")
print("  ->", p("/api/set_state", {"state": 0}))
time.sleep(2)
print("after   run/en/err:", state())

print("\nPOST /api/set_motion_mode {mode:0} ...")
print("  ->", p("/api/set_motion_mode", {"mode": 0}))
time.sleep(1)
print("after   run/en/err:", state())
