import io

FENCE = chr(96) * 3
p = "README.md"
lines = io.open(p, encoding="utf-8").read().splitlines()
out = [FENCE if l.strip() == chr(96) else l for l in lines]
io.open(p, "w", encoding="utf-8", newline="\n").write("\n".join(out) + "\n")
print("fences now:", sum(1 for l in out if l.strip() == FENCE))
