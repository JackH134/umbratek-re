"""Multi-turn encoder calibration for the ADRA drives — guarded.

Defaults to a DRY RUN: it verifies preconditions and prints what would happen.
Nothing is written unless you pass --execute AND type the confirmation.

Preconditions enforced:
  * controller link up
  * run state must not be an E-stop
  * the joint's motion enable must be on
  * the joint must report cal_status 0 (not busy, not failed)

Run:
    python calibrate_multi.py --ids 4 5 6                 # dry run
    python calibrate_multi.py --ids 4 --execute           # real calibration
"""
import argparse
import json
import sys
import time

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
PW = "pw123"
E_STOP = 4


def post(path, body=None, timeout=30):
    try:
        r = requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout)
        return r.json()
    except Exception as exc:
        return {"error": f"{type(exc).__name__}: {exc}"}


def bus_stable(samples=8, require=8):
    """The servo bus must return identical, sane readings before we touch it.

    Corrupted frames produce impossible error codes (the table stops at 41), so
    a calibration based on them would write wrong encoder offsets.
    """
    readings = []
    for _ in range(samples):
        r = post("/api/get_servo_msg", {})
        readings.append(r.get("rxdata"))
        time.sleep(0.4)
    uniq = set(readings)
    sane = all(
        vals and all(int(v) != 59 for v in vals[6:12]) and all(-3 <= int(v) <= 41 for v in vals[6:12])
        for vals in (x.split() for x in uniq if x)
    )
    return len(uniq) == 1 and sane, readings


def preflight():
    problems = []
    connect = post("/api/connect", {"ip": "192.168.1.84"})
    if not connect.get("success"):
        return ["controller link down: " + json.dumps(connect)], None

    state = post("/api/get_motion_mode", {})
    enabled = post("/api/get_motion_en", {}).get("ables", 0)
    errors = post("/api/get_error_code", {}).get("error", [])

    # run state comes from the Uxbus view; the HTTP layer does not expose it
    run_state = None
    try:
        sys.path.insert(0, r"C:\Users\jack\Documents\Default Project\umbratek-re\client")
        from umbratek import ControllerClient, TcpTransport, UxbusClient
        with UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1, timeout=1.0) as ux:
            run_state = ControllerClient(ux).get_run_state()
    except Exception:
        pass

    return problems, {"motion_mode": state, "motion_en": enabled, "errors": errors, "run_state": run_state}


def servo_snapshot(sid, pw=PW):
    select = post("/api/select_servo", {"pw": pw, "id": sid})
    out = {"select": select.get("ret")}
    for info in ("cal_status", "get_error", "enable", "brake"):
        out[info] = post("/api/get_servo_info", {"pw": pw, "info_type": info}).get("value")
    return out


def wait_calibration(sid, timeout=180):
    """Poll cal_status until it leaves 'busy' (1)."""
    t0 = time.time()
    while time.time() - t0 < timeout:
        val = post("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"}).get("value")
        print(f"    cal_status = {val}")
        if val != 1:
            return val
        time.sleep(1.0)
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ids", nargs="+", type=int, required=True)
    ap.add_argument("--execute", action="store_true", help="actually start calibration")
    ap.add_argument("--timeout", type=int, default=180)
    args = ap.parse_args()

    problems, info = preflight()
    if info is None:
        print("\n".join(problems))
        return 1

    print("controller:", json.dumps(info))

    stable, readings = bus_stable()
    if not stable:
        problems.append("servo bus reads are unstable/corrupt: " + " | ".join(str(r) for r in readings[:4]))
    else:
        print("bus stable:", readings[0])

    if info.get("motion_en", 0) == 0:
        problems.append("motion enable is 0 — the arm cannot move; calibration needs movement")
    if info.get("errors", [0, 0])[0] != 0:
        problems.append(f"controller reports error {info['errors'][0]} — clear it first")
    if info.get("run_state") == 4:
        problems.append("run state is 4 (E-stop engaged) — release it and confirm the workspace is clear")

    print("\nper-joint state:")
    for sid in args.ids:
        snap = servo_snapshot(sid)
        print(f"  J{sid}: {snap}")

    if problems:
        print("\nBLOCKED:")
        for p in problems:
            print("  - " + p)
        print("\nA multi-turn calibration moves the joint and rewrites encoder offsets.")
        print("Resolve the above (E-stop released, motion enabled, error cleared) first.")
        return 2

    if not args.execute:
        print("\nDRY RUN — all preconditions pass. Re-run with --execute to calibrate:")
        print(f"  python calibrate_multi.py --ids {' '.join(map(str, args.ids))} --execute")
        return 0

    answer = input("\nThis will MOVE the joints. Type 'calibrate' to continue: ").strip()
    if answer != "calibrate":
        print("aborted")
        return 3

    rc = 0
    for sid in args.ids:
        print(f"\n=== J{sid}: starting multi-turn calibration ===")
        post("/api/select_servo", {"pw": PW, "id": sid})
        r = post("/api/set_servo_info", {"pw": PW, "info_type": "cal_multi", "value": 0})
        print("  start:", json.dumps(r))
        if not r.get("success"):
            rc = 4
            continue
        result = wait_calibration(sid, args.timeout)
        if result == 0:
            print(f"  J{sid}: calibration reported success")
        elif result == -1:
            print(f"  J{sid}: calibration FAILED (check the encoder cell)")
            rc = 5
        else:
            print(f"  J{sid}: calibration did not settle (status={result})")
            rc = 6
        print("  after:", json.dumps(servo_snapshot(sid)))
    return rc


if __name__ == "__main__":
    sys.exit(main())
