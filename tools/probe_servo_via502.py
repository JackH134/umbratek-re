"""Probe servo-level commands through the controller's TCP 502 bridge."""
import struct

from umbratek import TcpTransport, UxbusClient

CMDS = {
    40: "temp_driver",
    41: "temp_motor",
    42: "bus_volt",
    47: "error_code",
    48: "pos_target",
    51: "pos_limit_min",
    106: "spvt_current",
}

with UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1, timeout=1.0) as ux:
    for dev in range(1, 7):
        ux.slave_id = dev
        out = []
        for cmd, name in CMDS.items():
            status, frame = ux.request(cmd, b"", rw=0)
            if status == "ok" and frame:
                data = frame.data
                if len(data) == 4:
                    out.append(f"{name}={struct.unpack('>f', data)[0]:.4g}")
                elif len(data) == 1:
                    out.append(f"{name}={data[0]}")
                else:
                    out.append(f"{name}={data.hex()}")
            else:
                out.append(f"{name}:{status}")
        print(f"id {dev} | " + "  ".join(out))
