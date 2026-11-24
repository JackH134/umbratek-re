"""Per-servo status over Ethernet for all six joints."""
import json

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}
PW = "pw123"

ERRORS = {
    0: "no error", 13: "multi-turn calibration data abnormal (battery?)",
    21: "pre-drive alarm", 23: "temperature", 24: "bus voltage",
}


def post(path, body, timeout=15):
    r = requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout)
    return r.json()


post("/api/connect", {"ip": "192.168.1.84"})

print(f"{'id':>3} {'select':>7} {'enable':>7} {'brake':>6} {'cal':>5} {'error':>6}  meaning")
for sid in range(1, 7):
    sel = post("/api/select_servo", {"pw": PW, "id": sid})
    vals = {}
    for info in ("enable", "brake", "cal_status", "get_error"):
        r = post("/api/get_servo_info", {"pw": PW, "info_type": info})
        vals[info] = r.get("value")
    err = vals.get("get_error")
    print(f"{sid:>3} {str(sel.get('ret')):>7} {str(vals.get('enable')):>7} "
          f"{str(vals.get('brake')):>6} {str(vals.get('cal_status')):>5} {str(err):>6}  "
          f"{ERRORS.get(err, '') if isinstance(err, int) else ''}")
