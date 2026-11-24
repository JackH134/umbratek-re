"""Move the arm to its configured Init Position.

Dry run by default: prints the plan and refuses to move. Requires --execute and
a typed confirmation. Refuses any move that exceeds --max-delta on a joint, so a
stale init config cannot fling the arm.

    python home_to_init.py                 # dry run
    python home_to_init.py --execute       # real move
"""
import argparse
import json
import math
import subprocess
import sys
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
TOOLS = r"C:\Users\jack\Documents\Default Project\umbratek-re\tools"
NODE = r"C:\Program Files\nodejs\node.exe"


def p(path, body=None, timeout=25):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


def g(path, timeout=25):
    """GET-only helper. Use for read endpoints that WRITE when POSTed
    (device_connect_conf is one: POST replaces the stored config)."""
    try:
        return requests.get(B + path, headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


def joints():
    out = subprocess.run([NODE, f"{TOOLS}\\ws_joints.js", "192.168.1.84"],
                         capture_output=True, text=True, timeout=15)
    try:
        return json.loads(out.stdout.strip().splitlines()[-1])
    except Exception:
        return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--execute", action="store_true")
    ap.add_argument("--max-delta", type=float, default=math.radians(45),
                    help="max per-joint change allowed (rad, default 45 deg)")
    ap.add_argument("--velo", type=float, default=0.1)
    ap.add_argument("--acc", type=float, default=20)
    args = ap.parse_args()

    p("/api/connect", {"ip": "192.168.1.84"})

    cur = joints()
    if not cur:
        print("no joint feedback; refusing")
        return 1

    init = g("/api/init_position").get("position") or {}
    if not init:
        conf = g("/api/device_connect_conf")   # GET only - POST replaces the config
        init = conf.get("init_position") or {}
        print("(init position not set in /api/init_position; using device_connect_conf)")
    try:
        target = [math.radians(float(init[f"J{i}"])) for i in range(1, 7)]
    except Exception:
        print("could not read init position:", init)
        return 1

    print("current:", [round(math.degrees(v), 2) for v in cur], "deg")
    print("init   :", [round(math.degrees(v), 2) for v in target], "deg")
    print("delta  :", [round(math.degrees(t - c), 2) for t, c in zip(target, cur)], "deg")

    big = [(i + 1, math.degrees(abs(t - c))) for i, (t, c) in enumerate(zip(target, cur))
           if abs(t - c) > args.max_delta]
    if big:
        print("\nREFUSING: these joints exceed --max-delta:")
        for i, d in big:
            print(f"  J{i}: {d:.1f} deg")
        print("Check the init position config before moving.")
        return 2

    if not args.execute:
        print("\nDRY RUN - add --execute to move.")
        return 0

    if input("\nMove the arm to Init Position? Type 'home': ").strip() != "home":
        print("aborted")
        return 3

    print("enabling:", p("/api/set_motion_en", {"axis": 100, "en": 1}))
    time.sleep(1.2)
    print("resume  :", p("/api/set_state", {"state": 0}))
    print("move    :", p("/api/set_joint_pos", {"pos": target, "velo": args.velo, "acc": args.acc}))

    t0 = time.time()
    while time.time() - t0 < 30:
        time.sleep(0.7)
        j = joints()
        if j and all(abs(a - b) < 0.01 for a, b in zip(j, target)):
            print("reached init position")
            break
    else:
        print("did not fully reach target; stopping")

    print("stop    :", p("/api/set_state", {"state": 4}))
    print("disable :", p("/api/set_motion_en", {"axis": 100, "en": 0}))
    print("final   :", [round(math.degrees(v), 2) for v in (joints() or [])], "deg")
    print("error   :", p("/api/get_error_code").get("error"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
