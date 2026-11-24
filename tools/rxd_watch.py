"""15 s listen at 921600 while forcing repeated register walks.

Purpose: make the adapter's RXD LED observable. Any traffic on the pair the
adapter is connected to will make it flicker, regardless of baud framing.
"""
import json
import threading
import time

import requests
import serial

H = {"Content-Type": "application/json; charset=utf-8"}
BASE = "http://192.168.1.84"


def walker():
    for _ in range(4):
        try:
            requests.post(BASE + "/api/connect", data=json.dumps({"ip": "192.168.1.84"}), headers=H, timeout=8)
            requests.post(BASE + "/api/get_servos_rigster",
                          data=json.dumps({"ids": [1, 2, 3, 4, 5, 6]}), headers=H, timeout=12)
        except Exception:
            pass


ser = serial.Serial("COM3", 921600, timeout=0.05)
ser.reset_input_buffer()
print("listening 15 s -- WATCH THE RXD LED", flush=True)
threading.Thread(target=walker, daemon=True).start()
buf = b""
t0 = time.time()
while time.time() - t0 < 15:
    buf += ser.read(512)
ser.close()
print(f"done: {len(buf)} bytes received")
