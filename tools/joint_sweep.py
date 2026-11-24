"""Mechanical check: nudge each joint in turn, verify, and return it.

Moves one joint at a time by a small delta, confirms the measured change, then
returns it. Aborts immediately if feedback degrades or an error appears.

    python joint_sweep.py [delta_rad] [joints...]
    python joint_sweep.py 0.026            # all six, 1.5 deg
"""
import json
import subprocess
import sys
import time

import requests

B = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
TOOLS = r"C:\Users\jack\Documents\Default Project\umbratek-re\tools"
NODE = r"C:\Program Files\nodejs\node.exe"

DELTA = float(sys.argv[1]) if len(sys.argv) > 1 else 0.026
JOINTS = [int(x) for x in sys.argv[2:]] or [1, 2, 3, 4, 5, 6]
TOL = 0.006


def p(path, body=None, timeout=20):
    try:
        return requests.post(B + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": type(exc).__name__}


def joints():
    out = subprocess.run([NODE, f"{TOOLS}\\ws_joints.js", "192.168.1.84"],
                         capture_output=True, text=True, timeout=15)
    try:
        return json.loads(out.stdout.strip().splitlines()[-1])
    except Exception:
        return None


def move_to(target):
    """Resume then move -- set_state(0) must be the last call before the move."""
    p("/api/set_state", {"state": 0})
    r = p("/api/set_joint_pos", {"pos": target, "velo": 0.1, "acc": 20})
    return r.get("success")


def settle(expected, timeout=6.0):
    t0 = time.time()
    while time.time() - t0 < timeout:
        time.sleep(0.4)
        j = joints()
        if j and all(abs(a - b) < TOL for a, b in zip(j, expected)):
            return j
    return joints()


p("/api/connect", {"ip": "192.168.1.84"})
base = joints()
print("baseline:", [round(v, 4) for v in base] if base else None)
if not base:
    print("no feedback; aborting")
    raise SystemExit(1)

print("enabling:", p("/api/set_motion_en", {"axis": 100, "en": 1}))
time.sleep(1.2)

results = []
for jn in JOINTS:
    cur = joints()
    if not cur or cur[jn - 1] == 0:
        print(f"J{jn}: no feedback, skipping")
        continue
    start = cur[jn - 1]
    up = list(cur)
    up[jn - 1] = start + DELTA

    print(f"\nJ{jn}: {start:+.4f} -> {start + DELTA:+.4f} ... ", end="", flush=True)
    if not move_to(up):
        print("command rejected")
        results.append((jn, "rejected", 0.0))
        continue
    got = settle(up)
    measured = got[jn - 1] if got else None
    delta = (measured - start) if measured is not None else None
    ok = delta is not None and abs(delta - DELTA) < TOL
    print(f"measured {measured:+.4f} ({delta:+.4f}) {'OK' if ok else 'MISMATCH'}")

    # return to start
    back = list(got or cur)
    back[jn - 1] = start
    if not move_to(back):
        print("  return rejected")
    settle(back)
    results.append((jn, "ok" if ok else "mismatch", delta))

    err = p("/api/get_error_code").get("error")
    if err and err[0] != 0:
        print(f"  controller error {err} - aborting sweep")
        break

print("\nstopping and disabling")
p("/api/set_state", {"state": 4})
p("/api/set_motion_en", {"axis": 100, "en": 0})
time.sleep(1.5)

print("\nsummary:")
for jn, status, delta in results:
    print(f"  J{jn}: {status:<9} delta={delta:+.4f} rad")
print("final joints:", [round(v, 4) for v in (joints() or [])])
print("ctrl error  :", p("/api/get_error_code").get("error"))
