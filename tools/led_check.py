"""LED-based adapter check.

Phase 1 (0-6 s):  transmit continuously  -> the TXD LED on the adapter should blink.
Phase 2 (6-14 s): stay silent and trigger a controller-side register walk
                  -> the RXD LED should blink *if* we are on the live servo bus.
"""
import json
import threading
import time

import requests
import serial

PORT = "COM3"
H = {"Content-Type": "application/json; charset=utf-8"}
BASE = "http://192.168.1.84"


def walk():
    try:
        requests.post(BASE + "/api/connect", data=json.dumps({"ip": "192.168.1.84"}), headers=H, timeout=10)
        requests.post(BASE + "/api/get_servos_rigster", data=json.dumps({"ids": [1, 2, 3, 4, 5, 6]}),
                      headers=H, timeout=25)
    except Exception:
        pass


ser = serial.Serial(PORT, 921600, timeout=0.05)
print(f"[{time.strftime('%H:%M:%S')}] PHASE 1 - transmitting for 6 s. WATCH THE **TXD** LED.")
t0 = time.time()
sent = 0
while time.time() - t0 < 6:
    ser.write(bytes([0x55] * 32))
    ser.flush()
    sent += 32
    time.sleep(0.01)
print(f"[{time.strftime('%H:%M:%S')}] phase 1 done, {sent} bytes written")
print(f"[{time.strftime('%H:%M:%S')}] PHASE 2 - silent for 8 s while the controller walks the drives.")
print("             WATCH THE **RXD** LED.")
threading.Thread(target=walk, daemon=True).start()
buf = b""
t0 = time.time()
while time.time() - t0 < 8:
    buf += ser.read(1024)
ser.close()
print(f"[{time.strftime('%H:%M:%S')}] phase 2 done, {len(buf)} bytes received")
