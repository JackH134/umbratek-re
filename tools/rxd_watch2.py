"""20 s listen with aggressive controller-side polling.

Fires several bus-touching endpoints in parallel so the servo pair carries as
much traffic as possible, making the adapter's RXD LED unmistakable.
"""
import json
import threading
import time

import requests
import serial

H = {"Content-Type": "application/json; charset=utf-8"}
BASE = "http://192.168.1.84"
stop = threading.Event()
counts = {"walk": 0, "version": 0}


def post(path, body, timeout):
    try:
        requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout)
        return True
    except Exception:
        return False


def walker():
    post("/api/connect", {"ip": "192.168.1.84"}, 8)
    while not stop.is_set():
        post("/api/get_servos_rigster", {"ids": [1, 2, 3, 4, 5, 6]}, 12)
        counts["walk"] += 1


def versioner():
    while not stop.is_set():
        post("/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]}, 8)
        counts["version"] += 1


ser = serial.Serial("COM3", 921600, timeout=0.05)
ser.reset_input_buffer()
print(f"[{time.strftime('%H:%M:%S')}] listening 20 s -- WATCH THE RXD LED", flush=True)
threads = [threading.Thread(target=walker, daemon=True), threading.Thread(target=versioner, daemon=True)]
for t in threads:
    t.start()

buf = b""
t0 = time.time()
while time.time() - t0 < 20:
    buf += ser.read(512)
    if int(time.time() - t0) % 5 == 0:
        pass

stop.set()
ser.close()
print(f"[{time.strftime('%H:%M:%S')}] done: {len(buf)} bytes received; "
      f"{counts['walk']} register walks, {counts['version']} version polls issued")
