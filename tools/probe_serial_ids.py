"""Targeted probe: ask each drive for its firmware version over the adapter.

Sends a read-only request per id. Safe with the E-stop engaged (no motion is
possible), but it does briefly become a second bus master.
"""
import sys
import time

import serial

PORT = sys.argv[1] if len(sys.argv) > 1 else "COM3"
BAUDS = [921600, 500000, 115200]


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


for baud in BAUDS:
    try:
        ser = serial.Serial(PORT, baud, timeout=0.05)
    except Exception as exc:
        print(f"{baud}: open failed {exc}")
        continue
    print(f"\n--- {baud} bps ---")
    for dev in range(1, 7):
        ser.reset_input_buffer()
        ser.write(frame(dev, 2))
        ser.flush()
        time.sleep(0.2)
        rx = ser.read(256)
        if rx:
            print(f"  id {dev}: {rx.hex(' ')}   -> {rx[4:-2]!r}")
        else:
            print(f"  id {dev}: no reply")
    ser.close()

print("\ndone (a drive answering = adapter is on the servo bus)")
