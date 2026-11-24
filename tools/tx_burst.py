"""Continuous 20 s transmit burst so the adapter's TXD LED can be observed."""
import time

import serial

ser = serial.Serial("COM3", 921600, timeout=0.05)
print("transmitting for 20 s - watch the TXD LED", flush=True)
t0 = time.time()
n = 0
while time.time() - t0 < 20:
    ser.write(bytes([0x55] * 64))
    ser.flush()
    n += 64
    time.sleep(0.005)
ser.close()
print(f"done: {n} bytes written over {time.time() - t0:.1f}s")
