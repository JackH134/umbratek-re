"""Command line interface.

Examples
--------
  python -m umbratek.cli ports
  python -m umbratek.cli info --tcp 192.168.1.84
  python -m umbratek.cli servo-info --serial COM5 --baud 921600 --id 1
  python -m umbratek.cli read --tcp 192.168.1.84 --id 1 --cmd 68 --len 24
  python -m umbratek.cli http --host 192.168.1.84 --path /api/get_uuid
  python -m umbratek.cli scan --serial COM5
"""

from __future__ import annotations

import argparse
import sys

from .controller import ControllerClient
from .servo import COMMANDS, ServoClient
from .uxbus import OK, SerialTransport, TcpTransport, UdpTransport, UxbusClient


def _make_client(args) -> UxbusClient:
    if args.serial:
        transport = SerialTransport(args.serial, args.baud)
    elif args.udp:
        transport = UdpTransport(args.tcp, 5001)
    else:
        host, _, port = args.tcp.partition(":")
        transport = TcpTransport(host, int(port or 502))
    return UxbusClient(transport, slave_id=args.id, timeout=args.timeout, retries=args.retries)


def cmd_ports(_args) -> int:
    from serial.tools import list_ports

    for p in list_ports.comports():
        print(f"{p.device:12s} {p.description}  [{p.hwid}]")
    return 0


def cmd_info(args) -> int:
    with _make_client(args) as ux:
        state = ControllerClient(ux).read_state()
        print(state)
        print(f"tcp_jerk={ControllerClient(ux).get_tcp_jerk()} tcp_maxacc={ControllerClient(ux).get_tcp_maxacc()}")
        print(f"joint_jerk={ControllerClient(ux).get_joint_jerk()} joint_maxacc={ControllerClient(ux).get_joint_maxacc()}")
        for cmd, count in ((68, 6), (69, 4), (70, 3), (80, 6), (81, 6)):
            print(f"cmd {cmd:3d} floats: {ControllerClient(ux).get_floats(cmd, count)}")
    return 0


def cmd_servo_info(args) -> int:
    with _make_client(args) as ux:
        s = ServoClient(ux)
        print(s.info())
        print(s.temperature())
        print("error:", s.error())
        print("pos_target:", s.position())
    return 0


def cmd_read(args) -> int:
    with _make_client(args) as ux:
        status, frame = ux.request(args.cmd, bytes.fromhex(args.data) if args.data else b"",
                                   rw=args.rw, expect_len=args.len)
        print("status:", status)
        if frame:
            print(frame)
            print("hex:", frame.data.hex(" "))
            if args.ascii:
                print("ascii:", frame.data.decode("ascii", "replace"))
    return 0 if status == OK else 1


def cmd_write(args) -> int:
    with _make_client(args) as ux:
        status, frame = ux.request(args.cmd, bytes.fromhex(args.data), rw=1, expect_len=args.len)
        print("status:", status, frame or "")
    return 0 if status == OK else 1


def cmd_scan(args) -> int:
    """Probe ids 1..125 at the given baud using a harmless version read."""
    transport = SerialTransport(args.serial, args.baud)
    found = []
    for dev_id in range(args.first, args.last + 1):
        ux = UxbusClient(transport, slave_id=dev_id, timeout=0.15, retries=1)
        status, frame = ux.request(2, b"", rw=0)
        if status == OK and frame:
            fw = frame.data.decode("ascii", "replace")
            print(f"id {dev_id:3d}  fw='{fw}'")
            found.append(dev_id)
        if dev_id % 10 == 0:
            print(f"  ... scanned to id {dev_id}", file=sys.stderr)
    transport.close()
    print(f"\nfound {len(found)} device(s): {found}")
    return 0


def cmd_http(args) -> int:
    from .http_api import ControllerApi

    api = ControllerApi(args.host)
    if args.connect:
        print("connect:", api.connect())
    print(api.call(args.method, args.path, None if args.method == "GET" else {}))
    return 0


def cmd_commands(_args) -> int:
    for c in sorted(COMMANDS.values(), key=lambda c: c.cmd):
        print(c.describe())
    return 0


def main(argv=None) -> int:
    p = argparse.ArgumentParser(prog="umbratek", description="UMBRE TEK UTRA arm tooling")
    sub = p.add_subparsers(dest="cmd", required=True)

    def target(sp):
        sp.add_argument("--tcp", help="host[:port] of the Uxbus TCP service (default port 502)")
        sp.add_argument("--udp", action="store_true", help="use UDP 5001 instead of TCP")
        sp.add_argument("--serial", help="serial port, e.g. COM5")
        sp.add_argument("--baud", type=int, default=921600)
        sp.add_argument("--id", type=int, default=1, help="device id (controller = 1)")
        sp.add_argument("--timeout", type=float, default=0.5)
        sp.add_argument("--retries", type=int, default=1)

    s = sub.add_parser("ports", help="list serial ports")
    s.set_defaults(func=cmd_ports)

    s = sub.add_parser("info", help="controller identity and state")
    target(s)
    s.set_defaults(func=cmd_info)

    s = sub.add_parser("servo-info", help="servo driver identity and telemetry")
    target(s)
    s.set_defaults(func=cmd_servo_info)

    s = sub.add_parser("read", help="raw read command")
    target(s)
    s.add_argument("--cmd", type=int, required=True)
    s.add_argument("--data", default="", help="hex argument bytes")
    s.add_argument("--len", type=int, default=None, help="expected reply length")
    s.add_argument("--rw", type=int, default=0)
    s.add_argument("--ascii", action="store_true")
    s.set_defaults(func=cmd_read)

    s = sub.add_parser("write", help="raw write command")
    target(s)
    s.add_argument("--cmd", type=int, required=True)
    s.add_argument("--data", required=True, help="hex argument bytes")
    s.add_argument("--len", type=int, default=None, help="expected reply length")
    s.set_defaults(func=cmd_write)

    s = sub.add_parser("scan", help="scan ids on a serial bus")
    s.add_argument("--serial", required=True)
    s.add_argument("--baud", type=int, default=921600)
    s.add_argument("--first", type=int, default=1)
    s.add_argument("--last", type=int, default=125)
    s.set_defaults(func=cmd_scan)

    s = sub.add_parser("http", help="call the dashboard JSON API")
    s.add_argument("--host", default="192.168.1.84")
    s.add_argument("--method", default="GET")
    s.add_argument("--path", required=True)
    s.add_argument("--connect", action="store_true", help="POST /api/connect first")
    s.set_defaults(func=cmd_http)

    s = sub.add_parser("commands", help="print the servo command table")
    s.set_defaults(func=cmd_commands)

    args = p.parse_args(argv)
    if hasattr(args, "tcp") and not (args.tcp or args.serial):
        args.tcp = "192.168.1.84"
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
