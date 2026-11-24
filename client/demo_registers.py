from umbratek import ControllerApi

api = ControllerApi("192.168.1.84")
print("connect:", api.connect())
data = api.get_servos_rigster()
print("servos:", len(data["servos"]))
for s in data["servos"]:
    reg = {r["msg"]: r["value"] for r in s["register"]}
    print(f"  id {s['id']}  hw={s['hw_version'][:6]}  "
          f"P={reg.get('S------P')}  b0={reg.get('S------b')}  Sbelta02={reg.get('Sbelta02')}")
