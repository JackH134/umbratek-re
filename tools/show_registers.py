import json

d = json.load(open("servo-registers.json", encoding="utf-8"))
print("top-level keys:", list(d.keys()))
s = d["servos"][0]
print("servo keys   :", list(s.keys()))
print()
print("  reg   #  number  msg        value")
for r in s["register"]:
    print(f"  {r.get('reg'):>5} {str(r.get('number')):>3}  {str(r.get('number')):<7} "
          f"{str(r.get('msg')):<10} {r.get('value')}")
print()
print("extra keys:", {k: v for k, v in d.items() if k != "servos"})
print()
print("per-servo summary:")
for s in d["servos"]:
    names = ", ".join(str(r.get("msg")) for r in s["register"])
    print(f"  id {s['id']:>2}  sw={s.get('sw_version')}  regs={len(s['register'])}  [{names[:60]}...]")
