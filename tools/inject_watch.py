"""Use the controller's own RS485 injector as a guaranteed traffic source.

If the adapter sits on the pair the controller transmits on, these injected
frames must appear on the wire.
"""
import json
import time

import requests
import serial

H = {"Content-Type": "application/json; charset=utf-8"}
BASE = "http://192.168.1.84"


def crc16(data):
    crc = 0xFFFF
    for b in data:
        crc ^= b
        for _ in range(8):
            crc = (crc >> 1) ^ 0xA001 if crc & 1 else crc >> 1
    return [crc & 0xFF, (crc >> 8) & 0xFF]


def frame(slave, cmd):
    body = [0xAA, slave, 1, cmd]
    return body + crc16(body)


def post(path, body, timeout=8):
    try:
        r = requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout)
        return r.text.strip()[:160]
    except Exception as exc:
        return f"<{type(exc).__name__}>"


print("diagnostic - does the register walk actually run?")
print("  get_servos_rigster ->", post("/api/get_servos_rigster", {"ids": [1, 2, 3, 4, 5, 6]}, 15))
print("  connect            ->", post("/api/connect", {"ip": "192.168.1.84"}))

for baud in (921600, 115200):
    ser = serial.Serial("COM3", baud, timeout=0.05)
    ser.reset_input_buffer()
    sent = 0
    t0 = time.time()
    buf = b""
    while time.time() - t0 < 8:
        for dev in range(1, 4):
            post("/api/set_pass_rs485_que", {"data": frame(dev, 2)}, 4)
            sent += 1
        buf += ser.read(512)
    ser.close()
    print(f"\n{baud} bps: injected {sent} frames via controller -> adapter saw {len(buf)} bytes")
    if buf:
        print("   first bytes:", buf[:48].hex(" "))
