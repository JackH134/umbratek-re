"""Longer passive listen that characterises the RS485 line state."""
import sys
import time
from collections import Counter

import serial

PORT = sys.argv[1] if len(sys.argv) > 1 else "COM3"
SECONDS = float(sys.argv[2]) if len(sys.argv) > 2 else 8.0
BAUDS = [115200, 500000, 921600]

for baud in BAUDS:
    try:
        ser = serial.Serial(PORT, baud, timeout=0.1)
    except Exception as exc:
        print(f"{baud}: open failed {exc}")
        continue
    buf = b""
    t0 = time.time()
    while time.time() - t0 < SECONDS:
        buf += ser.read(1024)
    ser.close()
    if not buf:
        print(f"{baud:>7}  {SECONDS:.0f}s  -> 0 bytes  (no edges: idle, disconnected, or A/B inverted)")
        continue
    counts = Counter(buf)
    top = ", ".join(f"0x{b:02X}x{c}" for b, c in counts.most_common(5))
    print(f"{baud:>7}  {SECONDS:.0f}s  -> {len(buf)} bytes, {len(counts)} distinct  [{top}]")
