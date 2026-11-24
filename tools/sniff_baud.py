"""Passive Uxbus sniffer: try candidate baud rates and count valid frames.

Sends nothing. Only reads, so it is safe while the controller owns the bus.
"""
import sys
import time

import serial

BAUDS = [9600, 19200, 38400, 57600, 115200, 230400, 460800, 500000, 921600]
PORT = sys.argv[1] if len(sys.argv) > 1 else "COM3"
SECONDS = float(sys.argv[2]) if len(sys.argv) > 2 else 1.5


def crc16(data: bytes) -> int:
    crc = 0xFFFF
    for b in data:
        crc ^= b
        for _ in range(8):
            crc = (crc >> 1) ^ 0xA001 if crc & 1 else crc >> 1
    return crc


def parse_frames(buf: bytes):
    """Yield (frame, offset) for every plausible Uxbus frame in buf."""
    out = []
    i = 0
    while i + 6 <= len(buf):
        # request layout AA <id> ...  or response layout <id> AA ...
        if buf[i] == 0xAA or buf[i + 1] == 0xAA:
            length = buf[i + 2] & 0x7F
            total = length + 5
            if 6 <= total <= 132 and i + total <= len(buf):
                chunk = buf[i:i + total]
                if crc16(chunk[:-2]).to_bytes(2, "little") == chunk[-2:]:
                    out.append((chunk, i))
                    i += total
                    continue
        i += 1
    return out


print(f"listening on {PORT} (passive, no transmission)\n")
best = None
for baud in BAUDS:
    try:
        ser = serial.Serial(PORT, baud, timeout=0.05)
    except Exception as exc:
        print(f"{baud:>7}  open failed: {exc}")
        continue

    buf = b""
    t0 = time.time()
    while time.time() - t0 < SECONDS:
        buf += ser.read(512)
    ser.close()

    frames = parse_frames(buf)
    status = f"{len(buf):5d} bytes, {len(frames):3d} valid frames"
    extra = ""
    if frames:
        f = frames[0][0]
        cmds = sorted({(x[3] & 0x7F) for x, _ in frames})
        extra = f"  first={f.hex(' ')}  cmds={cmds[:12]}"
        if best is None or len(frames) > best[1]:
            best = (baud, len(frames))
    print(f"{baud:>7}  {status}{extra}")

print()
if best:
    print(f"==> bus appears to run at {best[0]} bps ({best[1]} valid frames)")
else:
    print("==> no Uxbus traffic decoded at any tested rate")
    print("    (bus faster than 921600, wiring/A-B swapped, or controller idle)")
