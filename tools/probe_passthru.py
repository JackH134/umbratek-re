"""Try the dashboard's raw RS485 pass-through with a real Uxbus frame."""
import json

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def crc16(data):
    crc = 0xFFFF
    for b in data:
        crc ^= b
        for _ in range(8):
            crc = (crc >> 1) ^ 0xA001 if crc & 1 else crc >> 1
    return [crc & 0xFF, (crc >> 8) & 0xFF]


def frame(slave, cmd, data=(), rw=0):
    body = [0xAA, slave, len(data) + 1, ((rw & 1) << 7) | (cmd & 0x7F), *data]
    return body + crc16(body)


def post(path, body=None):
    return requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=15).text.strip()


# session needed first
print("connect:", post("/api/connect", {"ip": "192.168.1.84"}))

tests = [
    ("servo1 get_sw_version", frame(1, 2)),
    ("servo2 get_sw_version", frame(2, 2)),
    ("servo1 get_uuid", frame(1, 1)),
    ("controller get_uuid", frame(1, 1)),
]
for name, f in tests:
    body = {"data": f}
    print(f"{name:24s} tx={bytes(f).hex(' ')}")
    print("   ->", post("/api/set_pass_rs485_que", body)[:300])
