"""Fetch and summarise the full servo register map via the HTTP API."""
import json
import sys
import time

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def post(path, body, timeout):
    return requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout).json()


print("connect:", post("/api/connect", {"ip": "192.168.1.84"}, 10))
t0 = time.time()
data = post("/api/get_servos_rigster", {"ids": [1, 2, 3, 4, 5, 6]}, 180)
print(f"fetched in {time.time() - t0:.1f}s")

with open("servo-registers.json", "w", encoding="utf-8") as fh:
    json.dump(data, fh, indent=1)

servos = data.get("servos", [])
print(f"servos: {len(servos)}")
for s in servos:
    regs = s.get("register", [])
    vals = [r for r in regs if r.get("value") not in (None, "", "false")]
    print(f"\nid {s.get('id')}  hw={s.get('hw_version')}  sw={s.get('sw_version')}  "
          f"registers={len(regs)}  with values={len(vals)}")
    for r in regs[:6]:
        print(f"   {r.get('reg'):>6} #{r.get('number'):<3} {str(r.get('msg'))[:38]:38} = {r.get('value')}")
