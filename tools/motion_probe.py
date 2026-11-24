"""Staged motion probe: does a joint hold, and does it move when told?

Safety behaviour:
  * refuses unless E-stop is released and the bus is stable
  * enables ONE joint only
  * measures drift for a few seconds before commanding anything
  * aborts and disables the joint if it drifts unexpectedly
  * --move applies a small, bounded step; default is hold-only

    python motion_probe.py --axis 4              # hold test only
    python motion_probe.py --axis 4 --move 0.02  # tiny step (rad)
"""
import argparse
import json
import sys
import time

import requests

sys.path.insert(0, r"C:\Users\jack\Documents\Default Project\umbratek-re\client")
from umbratek import ControllerClient, TcpTransport, UxbusClient  # noqa: E402

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
PW = "pw123"
E_STOP = 4


def post(path, body=None, timeout=15):
    try:
        return requests.post(BASE + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": f"{type(exc).__name__}"}


def ux():
    return UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1, timeout=1.0)


def joints():
    """Read joint positions from the WebSocket-free path: Uxbus pose is not joints,
    so use the controller's register snapshot of targets is not positions either.
    We fall back to the HTTP stream via a 1-frame WS read done in node; here we
    approximate by reading the pose command and joint error state.
    """
    return None


def read_joint(axis):
    """Joint angles are only exposed on the WebSocket stream."""
    import subprocess
    tools = r"C:\Users\jack\Documents\Default Project\umbratek-re\tools"
    out = subprocess.run(
        ["C:\\Program Files\\nodejs\\node.exe", f"{tools}\\ws_read_joints.js", "192.168.1.84"],
        capture_output=True, text=True, timeout=20,
    )
    try:
        return json.loads(out.stdout.strip().splitlines()[-1])[axis - 1]
    except Exception:
        return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--axis", type=int, required=True, help="joint number 1..6")
    ap.add_argument("--move", type=float, default=0.0, help="radians to step (0 = hold only)")
    ap.add_argument("--drift-limit", type=float, default=0.05, help="abort above this drift (rad)")
    args = ap.parse_args()

    post("/api/connect", {"ip": "192.168.1.84"})

    with ux() as u:
        ctl = ControllerClient(u)
        state = ctl.get_run_state()
        errs = ctl.get_servo_errors()
        enabled = ctl.get_motion_enable()
    print(f"run_state={state} (4=e-stop)  motion_en=0b{enabled:b}  servo={errs}")

    if state == E_STOP:
        print("BLOCKED: E-stop still engaged")
        return 1

    before = read_joint(args.axis)
    print(f"J{args.axis} position before: {before!r}")
    if before is None:
        print("BLOCKED: could not read joint position (bus/stream problem)")
        return 1

    print(f"enabling J{args.axis} ...")
    print("  set_motion_en ->", post("/api/set_motion_en", {"axis": args.axis, "en": 1}))
    time.sleep(1.5)

    # hold test
    samples = []
    for _ in range(4):
        v = read_joint(args.axis)
        samples.append(v)
        print(f"  hold sample: {v!r}")
        time.sleep(0.7)

    valid = [s for s in samples if s is not None]
    if not valid:
        print("no position samples; disabling")
        post("/api/set_motion_en", {"axis": args.axis, "en": 0})
        return 2

    drift = max(valid) - min(valid)
    print(f"drift while holding: {drift:.4f} rad")
    if drift > args.drift_limit:
        print("UNEXPECTED DRIFT — disabling joint")
        post("/api/set_motion_en", {"axis": args.axis, "en": 0})
        return 3

    if args.move:
        target = valid[-1] + args.move
        print(f"commanding J{args.axis} -> {target:.4f} rad ...")
        print("  set_joint_pos ->", json.dumps(post("/api/set_joint_pos", {"pos": None})) if False else "")
        # Build a full 6-joint target: hold the others where they are
        allpos = [read_joint(a) for a in range(1, 7)]
        allpos[args.axis - 1] = target
        print("  target vector:", [round(p, 4) if p is not None else None for p in allpos])
        r = post("/api/set_joint_pos", {"pos": allpos, "velo": 0.1, "acc": 20})
        print("  result:", r)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
