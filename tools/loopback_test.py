"""Loopback self-test: transmit and see whether the adapter receives it back.

Assumes A+ is jumpered to B- at the adapter terminal (robot disconnected).
"""
import sys
import time

import serial

PORT = sys.argv[1] if len(sys.argv) > 1 else "COM3"
BAUDS = [9600, 115200, 921600]
PAYLOAD = bytes(range(0x30, 0x40)) + b"LOOPBACK\r\n"

for baud in BAUDS:
    try:
        ser = serial.Serial(PORT, baud, timeout=0.15)
    except Exception as exc:
        print(f"{baud:>7}  open failed: {exc}")
        continue
    ser.reset_input_buffer()
    ser.write(PAYLOAD)
    ser.flush()
    time.sleep(0.25)
    rx = ser.read(256)
    ser.close()
    if rx:
        ok = "EXACT MATCH" if rx == PAYLOAD else f"partial ({len(rx)}/{len(PAYLOAD)} bytes)"
        print(f"{baud:>7}  tx {len(PAYLOAD):2d} bytes -> rx {len(rx):2d} bytes   {ok}")
        print(f"          rx: {rx.hex(' ')}")
    else:
        print(f"{baud:>7}  tx {len(PAYLOAD):2d} bytes -> rx  0 bytes   (no echo)")

print("\nEXACT MATCH at any rate = adapter, driver and COM port proven good.")
