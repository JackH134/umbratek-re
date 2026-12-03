"""Make the arm wave: oscillate J3 (elbow) by a visible amount, then return.

    python tools/wave_j3.py                      # ±12 deg, 3 cycles, 8 deg/s
    python tools/wave_j3.py --amplitude 20 --cycles 2
    python tools/wave_j3.py --dry-run            # print the plan only

Guards: refuses on controller fault, missing joint feedback, or an amplitude
above --max-amplitude. Always returns to the starting angle, then stops and
disables. Keep the E-stop in reach and the arm's arc clear.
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


def move_to(target: list[float], velo: float, acc: float, joint_idx: int,
            target_deg: float, timeout: float = 12.0) -> bool:
    """Resume, move, then wait until the measured angle is close enough."""
    post("/api/set_state", {"state": 0})          # must precede the move
    post("/api/set_joint_pos", {"pos": target, "velo": velo, "acc": acc})
    t0 = time.time()
    while time.time() - t0 < timeout:
        time.sleep(0.2)
        now = joints()
        if now and abs(deg(now[joint_idx]) - target_deg) < TOL_DEG:
            return True
    return False


def main() -> int:
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

    ap = argparse.ArgumentParser(description="wave J3 (elbow)")
    ap.add_argument("--amplitude", type=float, default=12.0, help="degrees each way")
    ap.add_argument("--cycles", type=int, default=3, help="full back-and-forth cycles")
    ap.add_argument("--speed", type=float, default=8.0, help="degrees per second")
    ap.add_argument("--acc", type=float, default=20.0, help="rad/s^2")
    ap.add_argument("--max-amplitude", type=float, default=25.0, help="refuse above this")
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

    idx = 2                                     # J3
    center = deg(cur[idx])
    amp = args.amplitude
    velo = math.radians(args.speed)

    plan = []
    for _ in range(args.cycles):
        plan.append(center + amp)
        plan.append(center - amp)
    plan.append(center)                          # return home

    print(f"3. J3 centre {center:+.2f} deg, amplitude +/-{amp:.1f}, "
          f"{args.cycles} cycles, {args.speed:.1f} deg/s")
    print(f"   sequence: {', '.join(f'{p:+.1f}' for p in plan)}")
    if args.dry_run:
        print("   dry run - not moving")
        return 0

    print("4. enabling ...")
    post("/api/set_motion_en", {"axis": 100, "en": 1})
    ok = True
    try:
        for n, target_deg in enumerate(plan, 1):
            target = list(cur)
            target[idx] = math.radians(target_deg)
            print(f"   move {n}/{len(plan)} -> {target_deg:+.1f} deg ... ", end="", flush=True)
            hit = move_to(target, velo, args.acc, idx, target_deg)
            now = joints()
            shown = f"{deg(now[idx]):+.1f}" if now else "?"
            print(f"{'ok' if hit else 'MISSED'} (measured {shown})")
            if not hit:
                ok = False
                break
    finally:
        print("5. stopping and disabling")
        post("/api/set_state", {"state": 4})
        post("/api/set_motion_en", {"axis": 100, "en": 0})

    print("done." if ok else "stopped early - check the arm and controller error.")
    return 0 if ok else 5


if __name__ == "__main__":
    sys.exit(main())
