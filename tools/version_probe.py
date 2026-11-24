"""Why does /api/get_servo_version return '-' placeholders?

Tries request variants and compares against the register route, which does
return real identity strings.
"""
import json

import requests

BASE = "http://192.168.1.84"
H = {"Content-Type": "application/json; charset=utf-8"}


def call(method, path, body=None, timeout=20):
    try:
        if method == "GET":
            r = requests.get(BASE + path, headers=H, timeout=timeout)
        else:
            r = requests.post(BASE + path, data=json.dumps(body), headers=H, timeout=timeout)
        return r.json()
    except Exception as exc:
        return {"error": f"{type(exc).__name__}: {exc}"}


def show(label, data):
    if "versions" in data:
        v = data["versions"][0] if data["versions"] else {}
        print(f"{label:<38} ret={data.get('ret')} n={len(data['versions'])} "
              f"first={ {k: v.get(k) for k in ('id', 'sw_version', 'hw_version', 'error')} }")
    else:
        print(f"{label:<38} {json.dumps(data)[:150]}")


call("POST", "/api/connect", {"ip": "192.168.1.84"})

print("== request variants ==")
show("POST ids=[1..6]", call("POST", "/api/get_servo_version", {"ids": [1, 2, 3, 4, 5, 6]}))
show("POST ids=[1]", call("POST", "/api/get_servo_version", {"ids": [1]}))
show("POST ids=[]", call("POST", "/api/get_servo_version", {"ids": []}))
show("POST ids=[0]", call("POST", "/api/get_servo_version", {"ids": [0]}))
show("POST ids=[50]", call("POST", "/api/get_servo_version", {"ids": [50]}))
show("POST id=1 (singular)", call("POST", "/api/get_servo_version", {"id": 1}))
show("POST empty body", call("POST", "/api/get_servo_version", {}))
show("GET no body", call("GET", "/api/get_servo_version"))

print("\n== after select_servo(1, pw123) ==")
print("select:", call("POST", "/api/select_servo", {"pw": "pw123", "id": 1}))
show("POST ids=[1] after select", call("POST", "/api/get_servo_version", {"ids": [1]}))

print("\n== comparison: register route, same drives ==")
regs = call("POST", "/api/get_servos_rigster", {"ids": [1, 2, 3, 4, 5, 6]})
print(f"  ret={regs.get('ret')} servos={len(regs.get('servos', []))}")
for s in regs.get("servos", [])[:6]:
    print(f"   id {s['id']}: hw={s.get('hw_version')} sw={s.get('sw_version')}")

print("\n== controller's own view ==")
print("  get_servo_msg :", call("POST", "/api/get_servo_msg", {}))
print("  get_gpio_info :", str(call("POST", "/api/get_gpio_info", {}))[:160])
