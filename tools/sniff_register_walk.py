"""Sniff the bus while forcing a full servo register walk via the HTTP API."""
import json
import sys
import threading
import time

import requests
import serial

PORT = sys.argv[1] if len(sys.argv) > 1 else "COM3"
BAUDS = [921600, 500000, 115200]
H = {"Content-Type": "application/json; charset=utf-8"}
BASE = "http://192.168.1.84"


def walk():
    """Ask the controller to read every register of every drive."""
    try:
        requests.post(BASE + "/api/connect", data=json.dumps({"ip": "192.168.1.84"}), headers=H, timeout=10)
        requests.post(BASE + "/api/get_servos_rigster", data=json.dumps({"ids": [1, 2, 3, 4, 5, 6]}),
                      headers=H, timeout=25)
    except Exception as exc:
        print("  (walk request ended:", type(exc).__name__, ")")


for baud in BAUDS:
    try:
        ser = serial.Serial(PORT, baud, timeout=0.05)
    except Exception as exc:
        print(f"{baud}: open failed {exc}")
        continue
    ser.reset_input_buffer()
    t = threading.Thread(target=walk, daemon=True)
    t.start()
    buf = b""
    t0 = time.time()
    while time.time() - t0 < 6:
        buf += ser.read(1024)
    t.join(timeout=20)
    ser.close()
    print(f"{baud:>7} bps -> {len(buf)} bytes captured during register walk")
    if buf:
        print("   first 64:", buf[:64].hex(" "))
