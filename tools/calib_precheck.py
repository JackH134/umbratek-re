"""Calibration pre-check (read-only).

Gathers everything needed to decide whether a multi-turn calibration can run
safely on each joint. Writes nothing.
"""
import json

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
PW = "pw123"

CAL = {0: "done/ok", 1: "busy", -1: "failed"}
ERR = {0: "no error", 13: "multi-turn cal data abnormal (battery?)"}


def post(path, body, timeout=20):
    try:
        return requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": str(exc)}


print("session:", post("/api/connect", {"ip": "192.168.1.84"}))
print("run state:", post("/api/get_motion_mode", {}), "motion_en:", post("/api/get_motion_en", {}))
print("controller errors:", post("/api/get_error_code", {}))
print()

regs = post("/api/get_servos_rigster", {"ids": [1, 2, 3, 4, 5, 6]})
regmap = {s["id"]: {r["msg"]: r["value"] for r in s.get("register", [])} for s in regs.get("servos", [])}

print(f"{'id':>3} {'cal':>4} {'cal_txt':<10} {'err':>4} {'enable':>6} {'brake':>6}  P")
for sid in range(1, 7):
    post("/api/select_servo", {"pw": PW, "id": sid})
    cal = post("/api/get_servo_info", {"pw": PW, "info_type": "cal_status"}).get("value")
    err = post("/api/get_servo_info", {"pw": PW, "info_type": "get_error"}).get("value")
    en = post("/api/get_servo_info", {"pw": PW, "info_type": "enable"}).get("value")
    br = post("/api/get_servo_info", {"pw": PW, "info_type": "brake"}).get("value")
    print(f"{sid:>3} {str(cal):>4} {CAL.get(cal, '?'):<10} {str(err):>4} {str(en):>6} {str(br):>6}  "
          f"{regmap.get(sid, {}).get('S------P')}")

print()
print("assessment:")
bad = [sid for sid in range(1, 7)]
print("  - calibration requires the joint to be able to move and the encoder battery to hold data")
print("  - a multi-turn calibration on a dead cell will fail again after power-down")
