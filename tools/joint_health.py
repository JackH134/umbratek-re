"""Joint health check.

Waits for live comms, then reports per-joint communication, error, enable,
brake and calibration state with a verdict. Reads only.

    python joint_health.py            # poll for up to 60 s for comms
    python joint_health.py --wait 0   # single attempt
"""
import argparse
import json
import time

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
PW = "pw123"

ERRORS = {
    0: "ok", 1: "flash storage", 2: "pre-driver comms", 3: "multi-turn comms",
    4: "phase current sampling", 7: "battery too low", 8: "encoder position",
    9: "encoder", 13: "multi-turn data abnormal", 21: "pre-drive alarm",
    23: "temperature", 24: "bus voltage", 31: "position following",
}
COMM = {-3: "no reply", -4: "answered (flagged)", 0: "clean", 59: "unknown"}


def post(path, body, timeout=20):
    try:
        return requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": str(exc)}


def comm_state():
    r = post("/api/get_servo_msg", {})
    raw = r.get("rxdata")
    if not raw:
        return None, None, r
    vals = [int(x) for x in raw.split()]
    return vals[:6], vals[6:12], r


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--wait", type=int, default=60, help="seconds to wait for live comms")
    args = ap.parse_args()

    post("/api/connect", {"ip": "192.168.1.84"})
    deadline = time.time() + args.wait
    comm = errs = None
    while time.time() < deadline:
        comm, errs, raw = comm_state()
        if comm and any(c != -3 for c in comm):
            break
        print(f"  waiting for bus... comm={comm}")
        time.sleep(3)

    if not comm or all(c == -3 for c in comm):
        print("\nBUS DEAD — every joint reports no reply.")
        print("This is a wiring/power fault, not a servo fault: six drives do not")
        print("all fail at once. Check drive power and any connector disturbed")
        print("during the RS485 work, then power-cycle the arm.")
        return 1

    print(f"\ncomm : {' '.join(f'{c:>3}' for c in comm)}")
    print(f"error: {' '.join(f'{e:>3}' for e in errs)}\n")

    print(f"{'joint':>6} {'comm':<20} {'error':<24} {'en':>3} {'brk':>4} {'cal':>4}  verdict")
    bad = 0
    for i, sid in enumerate(range(1, 7)):
        c, e = comm[i], errs[i]
        post("/api/select_servo", {"pw": PW, "id": sid})
        en = post("/api/get_servo_info", {"pw": PW, "info_type": "enable"}).get("value")
        br = post("/api/get_servo_info", {"pw": PW, "info_type": "brake"}).get("value")
        cal = post("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"}).get("value")
        if c == -3:
            verdict = "NO COMMS"
            bad += 1
        elif e not in (0, 59):
            verdict = f"FAULT: {ERRORS.get(e, 'unknown')}"
            bad += 1
        else:
            verdict = "healthy"
        print(f"{sid:>6} {COMM.get(c, str(c)):<20} {ERRORS.get(e, str(e)):<24} "
              f"{str(en):>3} {str(br):>4} {str(cal):>4}  {verdict}")

    print(f"\n{bad} joint(s) need attention")
    return 0 if bad == 0 else 2


if __name__ == "__main__":
    raise SystemExit(main())
