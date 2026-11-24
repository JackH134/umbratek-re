"""Accurate state read: WS frame + Uxbus cmd 37/36."""
import json
import socket
import subprocess
import sys

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}

# Uxbus view
sys.path.insert(0, r"C:\Users\jack\Documents\Default Project\umbratek-re\client")
from umbratek import ControllerClient, TcpTransport, UxbusClient  # noqa: E402

try:
    with UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1, timeout=1.0) as ux:
        ctl = ControllerClient(ux)
        print("run_state (cmd 37):", ctl.get_run_state(), "  (4 = e-stop)")
        print("servo errors (36) :", ctl.get_servo_errors())
        print("motion_enable (33):", bin(ctl.get_motion_enable()))
        print("brake (34)        :", hex(ctl.get_brake_enable()))
except Exception as exc:
    print("uxbus failed:", exc)

print("\nhttp:")
for p in ("/api/get_error_code", "/api/get_servo_msg", "/api/get_motion_en"):
    try:
        r = requests.post(BASE + p, data="{}", headers=H, timeout=8)
        print(f"  {p:24s} {r.text.strip()[:140]}")
    except Exception as exc:
        print(f"  {p:24s} ERR {exc}")
