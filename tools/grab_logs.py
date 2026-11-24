"""Per-servo telemetry + controller log download."""
import json
import time

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def post(path, body=None, timeout=20):
    try:
        return requests.post(BASE + path, data=json.dumps(body if body is not None else {}),
                             headers=H, timeout=timeout).json()
    except Exception as exc:
        return {"error": f"{type(exc).__name__}"}


post("/api/connect", {"ip": "192.168.1.84"})

print("=== per-servo version/telemetry ===")
v = post("/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]})
print("ret:", v.get("ret"))
for s in v.get("versions", []):
    print(f"  id {s.get('id')}: temp={s.get('temperature')} volt={s.get('volt')} "
          f"err={s.get('error')} sw={s.get('sw_version')} hw={s.get('hw_version')}")

print("\n=== controller log ===")
print("start_logger:", post("/api/start_logger"))
time.sleep(6)
try:
    r = requests.get(BASE + "/api/logger_download?a=123", timeout=30)
    data = r.content
    print(f"  GET /api/logger_download -> {r.status_code}, {len(data)} bytes, "
          f"content-type={r.headers.get('content-type')}")
    with open("controller.log", "wb") as fh:
        fh.write(data)
    text = data.decode("utf-8", "replace")
    print("  first 1200 chars:\n" + text[:1200])
except Exception as exc:
    print("  download failed:", exc)

print("\nstop_logger:", post("/api/stop_logger"))
