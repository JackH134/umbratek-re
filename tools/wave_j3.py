"""Make the arm wave: oscillate J3 (elbow) in a safe arc, then return.

The arm self-limits around -160 deg (it clamps instead of colliding), so the
default wave is biased *away* from that end of travel: it swings from the
current angle up to current + 2*amplitude and back.

    python tools/wave_j3.py                       # waves -157 .. -137
    python tools/wave_j3.py --amplitude 8 --cycles 2
    python tools/wave_j3.py --center -145 --amplitude 10
    python tools/wave_j3.py --dry-run             # print the plan only

Guards: refuses on controller fault or missing feedback, refuses targets below
--min-angle (default -158, the self-collision end), and refuses amplitude above
--max-amplitude. Returns to the starting angle, then stops and disables.
"""
from __future__ import annotations

import argparse
import json
import math
import sys
import time
import urllib.request

HOST = "192.168.1.84"
BASE = f"http://{HOST}"
TOL_DEG = 0.6
JOINT_IDX = 2                     # J3


def post(path: str, body: dict | None = None, timeout: int = 15) -> dict:
    data = json.dumps(body or {}).encode()
    req = urllib.request.Request(BASE + path, data=data,
                                 headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read().decode() or "{}")
    except Exception as exc:
        return {"error": f"{type(exc).__name__}: {exc}"}


def joints(timeout: int = 6) -> list[float] | None:
    try:
        import websocket
    except ImportError:
        sys.exit("missing dependency: pip install websocket-client")

    ws = websocket.create_connection(f"ws://{HOST}:13666/123456", timeout=timeout)
    try:
        for _ in range(30):
            m = json.loads(ws.recv())
            if m.get("test"):
                return None
            j = [v[0] if isinstance(v, list) else v for v in m.get("joint", [])[:6]]
            if len(j) == 6:
                return [float(x) for x in j]
        return None
    finally:
        ws.close()


def deg(v: float) -> float:
    return math.degrees(v)


def move_to(target: list[float], velo: float, acc: float,
            target_deg: float, timeout: float = 12.0) -> tuple[bool, float | None]:
    post("/api/set_state", {"state": 0})          # must precede the move
    post("/api/set_joint_pos", {"pos": target, "velo": velo, "acc": acc})
    t0 = time.time()
    measured = None
    while time.time() - t0 < timeout:
        time.sleep(0.2)
        now = joints()
        if not now:
            continue
        measured = deg(now[JOINT_IDX])
        if abs(measured - target_deg) < TOL_DEG:
            return True, measured
    return False, measured


def main() -> int:
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

    ap = argparse.ArgumentParser(description="wave J3 (elbow) within a safe arc")
    ap.add_argument("--amplitude", type=float, default=10.0, help="half the swing, degrees")
    ap.add_argument("--cycles", type=int, default=3, help="back-and-forth cycles")
    ap.add_argument("--speed", type=float, default=8.0, help="degrees per second")
    ap.add_argument("--acc", type=float, default=20.0, help="rad/s^2")
    ap.add_argument("--center", type=float, default=None,
                    help="centre of the swing (default: current + clearance + amplitude)")
    ap.add_argument("--clearance", type=float, default=3.0,
                    help="stay this many degrees above the current angle")
    ap.add_argument("--min-angle", type=float, default=-158.0,
                    help="refuse targets below this (self-collision end)")
    ap.add_argument("--max-amplitude", type=float, default=25.0)
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    if args.amplitude > args.max_amplitude:
        print(f"REFUSING: amplitude {args.amplitude} exceeds max {args.max_amplitude}")
        return 1

    print(f"1. connecting to {HOST} ...")
    if not post("/api/connect", {"ip": HOST}).get("success"):
        print("   connect failed - check network (docs/16 step 1)")
        return 2

    err = post("/api/get_error_code").get("error", [])
    print(f"2. controller error: {err}")
    if err and err[0] != 0:
        print("   REFUSING: controller faulted (see docs/09)")
        return 3

    cur = joints()
    if not cur:
        print("   REFUSING: no joint feedback - power-cycle the controller")
        return 4

    start = deg(cur[JOINT_IDX])
    amp = args.amplitude
    center = args.center if args.center is not None else start + args.clearance + amp
    lo, hi = center - amp, center + amp

    print(f"3. J3 now {start:+.2f} deg")
    print(f"   swing {lo:+.1f} .. {hi:+.1f} deg  (centre {center:+.1f}, +/-{amp:.1f})")

    if lo < args.min_angle:
        print(f"   REFUSING: {lo:+.1f} deg is below --min-angle {args.min_angle:+.1f}.")
        print(f"   Try: --center {start + args.clearance + amp:.1f}  or a smaller --amplitude")
        return 5

    plan = []
    for _ in range(max(1, args.cycles)):
        plan.append(hi)
        plan.append(lo)
    home = max(start, lo)                               # never return into the limit
    plan.append(home)

    print(f"   sequence: {', '.join(f'{p:+.1f}' for p in plan)}")
    if args.dry_run:
        print("   dry run - not moving")
        return 0

    print("4. enabling ...")
    post("/api/set_motion_en", {"axis": 100, "en": 1})
    velo = math.radians(args.speed)
    ok = True
    try:
        for n, target_deg in enumerate(plan, 1):
            target = list(cur)
            target[JOINT_IDX] = math.radians(target_deg)
            print(f"   move {n}/{len(plan)} -> {target_deg:+.1f} ... ", end="", flush=True)
            hit, measured = move_to(target, velo, args.acc, target_deg)
            shown = f"{measured:+.1f}" if measured is not None else "?"
            print(f"{'ok' if hit else 'MISSED'} (measured {shown})")
            if not hit:
                ok = False
                break
    finally:
        print("5. stopping and disabling")
        post("/api/set_state", {"state": 4})
        post("/api/set_motion_en", {"axis": 100, "en": 0})

    print("done - arm returned to its starting angle." if ok
          else "stopped early - check the arm and the controller error.")
    return 0 if ok else 6


if __name__ == "__main__":
    sys.exit(main())
