"""Jog one joint by a small angle, with safety guards.

    python tools/jog_joint.py 6 +2          # J6, +2 degrees
    python tools/jog_joint.py 3 -1.5        # J3, -1.5 degrees
    python tools/jog_joint.py 6 +2 --to     # move TO +2 deg absolute

Refuses if the controller is faulted, if joint feedback is missing, or if the
requested change exceeds --max-deg (default 10).

This is the simplest real motion program; docs/16 explains each step.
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


# ---------------------------------------------------------------- helpers
def post(path: str, body: dict | None = None, timeout: int = 15) -> dict:
    data = json.dumps(body or {}).encode()
    req = urllib.request.Request(BASE + path, data=data,
                                 headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read().decode() or "{}")
    except Exception as exc:                      # network / parse
        return {"error": f"{type(exc).__name__}: {exc}"}


def joints(timeout: int = 6) -> list[float] | None:
    """Six joint angles in radians, straight from the WebSocket stream."""
    try:
        import websocket
    except ImportError:
        sys.exit("missing dependency: pip install websocket-client")

    ws = websocket.create_connection(f"ws://{HOST}:13666/123456", timeout=timeout)
    try:
        for _ in range(30):
            m = json.loads(ws.recv())
            if m.get("test"):                     # controller has no arm data
                return None
            j = [v[0] if isinstance(v, list) else v for v in m.get("joint", [])[:6]]
            if len(j) == 6:
                return [float(x) for x in j]
        return None
    finally:
        ws.close()


def enable(on: bool) -> dict:
    return post("/api/set_motion_en", {"axis": 100, "en": 1 if on else 0})


def resume() -> dict:
    return post("/api/set_state", {"state": 0})


def stop() -> dict:
    return post("/api/set_state", {"state": 4})


# ---------------------------------------------------------------- main
def main() -> int:
    # Windows consoles default to cp1252; never crash on a degree sign.
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

    ap = argparse.ArgumentParser(description="jog a single joint")
    ap.add_argument("joint", type=int, choices=range(1, 7), help="1..6")
    ap.add_argument("degrees", type=float, help="change in degrees (+/-)")
    ap.add_argument("--to", action="store_true", help="treat degrees as an absolute target")
    ap.add_argument("--velo", type=float, default=0.1, help="rad/s (default 0.1, about 5.7 deg/s)")
    ap.add_argument("--acc", type=float, default=20.0, help="rad/s^2 (default 20)")
    ap.add_argument("--max-deg", type=float, default=10.0, help="refuse larger changes")
    args = ap.parse_args()

    idx = args.joint - 1

    print(f"1. connecting to {HOST} ...")
    c = post("/api/connect", {"ip": HOST})
    if not c.get("success"):
        print("   connect failed:", c)
        print("   check: same subnet? controller powered? (see docs/16)")
        return 1

    print("2. reading controller state ...")
    err = post("/api/get_error_code").get("error", [])
    en = post("/api/get_motion_en").get("ables", 0)
    print(f"   controller error: {err}   motion_en: 0b{en:b}")
    if err and err[0] != 0:
        print("   REFUSING: controller reports a fault. Clear it first (docs/09).")
        return 2

    print("3. reading joint angles ...")
    cur = joints()
    if not cur:
        print("   REFUSING: no joint feedback. Power-cycle the controller.")
        return 3
    print("   " + "  ".join(f"J{i+1}={math.degrees(v):+.2f}°" for i, v in enumerate(cur)))

    start = cur[idx]
    target_deg = args.degrees if args.to else math.degrees(start) + args.degrees
    target = cur[:]
    target[idx] = math.radians(target_deg)
    change = abs(math.degrees(target[idx] - start))
    print(f"4. J{args.joint}: {math.degrees(start):+.2f}° -> {target_deg:+.2f}°  (change {change:.2f} deg)")
    if change > args.max_deg:
        print(f"   REFUSING: change exceeds --max-deg ({args.max_deg}°)")
        return 4
    if change < 0.01:
        print("   nothing to do")
        return 0

    print("5. enabling and moving ...")
    enable(True)
    ok = False
    try:
        resume()                                   # must be immediately before the move
        r = post("/api/set_joint_pos",
                 {"pos": target, "velo": args.velo, "acc": args.acc})
        print("   set_joint_pos:", r)

        print("6. verifying ...")
        for _ in range(40):
            time.sleep(0.25)
            now = joints()
            if not now:
                continue
            got = math.degrees(now[idx])
            if abs(got - target_deg) < 0.5:
                print(f"   reached {got:+.2f}°")
                ok = True
                break
        if not ok:
            now = joints() or cur
            print(f"   DID NOT REACH TARGET — now {math.degrees(now[idx]):+.2f}°")
    finally:
        stop()
        enable(False)
        print("7. stopped and disabled")

    return 0 if ok else 5


if __name__ == "__main__":
    sys.exit(main())
