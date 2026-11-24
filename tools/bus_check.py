"""One-shot RS485 bus check.

Phase A: passive listen            -> any bytes at all?
Phase B: listen during a controller register walk
Phase C: send a read to ids 1..6   -> does a drive answer?

Reports *raw byte counts*, so "wrong baud" (bytes but no valid frames) is
distinguishable from "not on the bus" (zero bytes).
"""
import json
import threading
import time

import requests
import serial

PORT = "COM3"
BAUDS = [921600, 500000, 115200]
H = {"Content-Type": "application/json; charset=utf-8"}
BASE = "http://192.168.1.84"


def crc16(data):
    crc = 0xFFFF
    for b in data:
        crc ^= b
        for _ in range(8):
            crc = (crc >> 1) ^ 0xA001 if crc & 1 else crc >> 1
    return [crc & 0xFF, (crc >> 8) & 0xFF]


def frame(slave, cmd, data=(), rw=0):
    body = [0xAA, slave, len(data) + 1, ((rw & 1) << 7) | (cmd & 0x7F), *data]
    return bytes(body + crc16(body))


def walk():
    try:
        requests.post(BASE + "/api/connect", data=json.dumps({"ip": "192.168.1.84"}), headers=H, timeout=8)
        requests.post(BASE + "/api/get_servos_rigster", data=json.dumps({"ids": [1, 2, 3, 4, 5, 6]}),
                      headers=H, timeout=25)
    except Exception:
        pass


def frames(buf):
    out, i = [], 0
    while i + 6 <= len(buf):
        if buf[i] == 0xAA or buf[i + 1] == 0xAA:
            total = (buf[i + 2] & 0x7F) + 5
            if 6 <= total <= 132 and i + total <= len(buf):
                ch = buf[i:i + total]
                if crc16(ch[:-2]).to_bytes(2, "little") == ch[-2:]:
                    out.append(ch)
                    i += total
                    continue
        i += 1
    return out


for baud in BAUDS:
    try:
        ser = serial.Serial(PORT, baud, timeout=0.05)
    except Exception as exc:
        print(f"{baud:>7}: open failed {exc}")
        continue

    # Phase A - quiet listen
    ser.reset_input_buffer()
    t0 = time.time()
    idle = b""
    while time.time() - t0 < 1.5:
        idle += ser.read(512)

    # Phase B - listen during a forced register walk
    threading.Thread(target=walk, daemon=True).start()
    t0 = time.time()
    busy = b""
    while time.time() - t0 < 5:
        busy += ser.read(512)

    # Phase C - ask each drive who it is
    replies = {}
    for dev in range(1, 7):
        ser.reset_input_buffer()
        ser.write(frame(dev, 2))
        ser.flush()
        time.sleep(0.15)
        rx = ser.read(256)
        if rx:
            replies[dev] = rx

    ser.close()

    print(f"\n{baud} bps")
    print(f"  A idle listen   : {len(idle):5d} bytes, {len(frames(idle))} valid frames")
    print(f"  B during walk   : {len(busy):5d} bytes, {len(frames(busy))} valid frames")
    if replies:
        for dev, rx in replies.items():
            print(f"  C id {dev} reply  : {rx.hex(' ')}")
    else:
        print("  C id 1-6        : no replies")
