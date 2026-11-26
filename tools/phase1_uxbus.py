"""Phase 1: resolve the unknown controller commands, read-only, one connection.

Targets the seven commands that answered during the original sweep but whose
meaning is unknown: 10, 20, 34, 38, 71, 72, 81. A few known commands are
included as reference so the output is interpretable.

Uses ONE persistent connection and stops after repeated timeouts, because
connection churn is what wedges the controller's poller.
"""
import struct
import sys
import time

sys.path.insert(0, r"C:\Users\jack\Documents\Default Project\umbratek-re\client")
from umbratek import TcpTransport, UxbusClient  # noqa: E402

UNKNOWN = [10, 20, 34, 38, 71, 72, 81]
REFERENCE = [1, 2, 4, 32, 33, 35, 36, 37, 64, 67, 80]


def decode(data):
    out = []
    if len(data) == 4:
        out.append(f"f32={struct.unpack('>f', data)[0]:.6g}")
        out.append(f"i32={struct.unpack('>i', data)[0]}")
    if len(data) in (1, 2):
        out.append(f"u={int.from_bytes(data, 'big')}")
        out.append(f"i={int.from_bytes(data, 'big', signed=True)}")
    if len(data) == 12:
        out.append("3×f32=" + str(tuple(round(v, 4) for v in struct.unpack('>3f', data))))
    if len(data) == 24:
        out.append("6×f32=" + str(tuple(round(v, 4) for v in struct.unpack('>6f', data))))
    return "  ".join(out)


def main():
    plan = [(c, "unknown") for c in UNKNOWN] + [(c, "ref") for c in REFERENCE]
    timeouts = 0
    with UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1, timeout=1.0) as ux:
        for cmd, kind in plan:
            status, frame = ux.request(cmd, b"", rw=0)
            if status == "ok" and frame:
                data = frame.data
                print(f"cmd {cmd:>3} [{kind:>7}] len={len(data):>2}  "
                      f"hex={data.hex(' ')[:48]:<48} {decode(data)}")
                timeouts = 0
            else:
                print(f"cmd {cmd:>3} [{kind:>7}] {status}")
                if status == "timeout":
                    timeouts += 1
                    if timeouts >= 4:
                        print("\n4 consecutive timeouts - stopping to avoid wedging the poller.")
                        break
            time.sleep(0.35)


if __name__ == "__main__":
    main()
