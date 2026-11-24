from umbratek import ControllerApi

api = ControllerApi("192.168.1.84")
api.connect()
data = api.get_servos_rigster()

names = [r["msg"] for r in data["servos"][0]["register"]]
matrix = {}
for s in data["servos"]:
    matrix[s["id"]] = {r["msg"]: r["value"] for r in s["register"]}

print(f"{'name':<10} " + " ".join(f"{'J'+str(i):>12}" for i in matrix))
for n in names:
    row = " ".join(f"{str(matrix[i].get(n)):>12}" for i in sorted(matrix))
    print(f"{n:<10} {row}")
