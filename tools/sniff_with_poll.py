"""Trigger a controller-side servo poll and watch the RS485 bus for traffic.

Passive on the serial side; the poll is requested through the controller's own
TCP 502 service, so we never become a second bus master.
"""
import sys
import time

import serial
from umbratek import TcpTransport, UxbusClient

PORT = sys.argv[1] if len(sys.argv) > 1 else "COM3"
BAUDS = [9600, 115200, 460800, 500000, 921600]


def crc16(data: bytes) -> int:
    crc = 0xFFFF
    for b in data:
        crc ^= b
        for _ in range(8):
            crc = (crc >> 1) ^ 0xA001 if crc & 1 else crc >> 1
    return crc


def valid_frames(buf):
    out, i = [], 0
    while i + 6 <= len(buf):
        if buf[i] == 0xAA or buf[i + 1] == 0xAA:
            total = (buf[i + 2] & 0x7F) + 5
            if 6 <= total <= 132 and i + total <= len(buf):
                chunk = buf[i:i + total]
                if crc16(chunk[:-2]).to_bytes(2, "little") == chunk[-2:]:
                    out.append(chunk)
                    i += total
                    continue
        i += 1
    return out


def poll():
    with UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1, timeout=1.0) as ux:
        return ux.read_bytes(36, 12)


for baud in BAUDS:
    try:
        ser = serial.Serial(PORT, baud, timeout=0.05)
    except Exception as exc:
        print(f"{baud:>7}  open failed: {exc}")
        continue

    ser.reset_input_buffer()
    status, data = poll()
    time.sleep(0.25)
    buf = b""
    t0 = time.time()
    while time.time() - t0 < 1.0:
        buf += ser.read(512)
    ser.close()

    frames = valid_frames(buf)
    sample = ""
    if frames:
        sample = "  sample=" + frames[0].hex(" ")
    print(f"{baud:>7}  poll={status} {data!r}  rx={len(buf)} bytes  frames={len(frames)}{sample}")
