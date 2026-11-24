# 10 — Controlling the arm from Python

Everything below was run against a live UTRA arm and verified. No vendor
software is involved.

## 10.1 Setup

```bash
pip install requests websocket-client
```

`websocket-client` is only needed for joint **positions** (they are not in the
HTTP API). The snippet in §10.3 was run against the live arm and returned
`[0.0104, 0.0310, -2.7417, 0.0056, -0.0528, 0.0860]` — so a small program needs
no Node.js at all. (The bundled `tools/*.js` helpers exist because they predate
this snippet.)

The package lives in `client/`; run from there (or add it to `PYTHONPATH`):

```python
from umbratek import ControllerApi
```

## 10.2 Connecting

```python
from umbratek import ControllerApi

api = ControllerApi("192.168.1.84")
print(api.connect())          # {'ret': 0, 'success': True}
```

`connect()` is idempotent and handles the controller's single-session quirks
(cookie, `-1` while a session tears down). If you get `ret: -1` persistently,
call `disconnect()` then `connect()`.

## 10.3 Reading state

```python
api.get_uuid()            # {'mac': '00:e0:4c:68:00:1a', ...}
api.get_hw_version()      # {'version': '0001108501  x86J1900'}
api.get_error_code()      # {'error': [0, 0]}            <- controller faults
api.get_motion_en()       # {'ables': 63}               <- bitfield, 63 = all six
api.get_servo_msg()       # {'rxdata': '0 0 0 0 0 0 0 0 0 0 0 0'}
```

### Per-drive health (the most useful call)

```python
v = api.get_servo_version([1, 2, 3, 4, 5, 6])
for s in v["versions"]:
    print(s["id"], s["error"], s["temperature"], s["volt"])
```

| field | meaning |
|---|---|
| `error` | `[0]` healthy · `[13]` needs calibration · `[42]` enabled (normal) |
| `temperature` | °C |
| `volt` | bus voltage, expect 47–48.5 V |

### Joint positions

Positions are **not** in the HTTP API — they come from the WebSocket stream on
port 13666. With `websocket-client`:

```python
import json, websocket

def joints(host="192.168.1.84", timeout=6):
    ws = websocket.create_connection(f"ws://{host}:13666/123456", timeout=timeout)
    try:
        while True:
            m = json.loads(ws.recv())
            if m.get("test"):
                return None          # arm link down
            j = [v[0] if isinstance(v, list) else v for v in m["joint"][:6]]
            return [float(x) for x in j]
    finally:
        ws.close()
```

A `None` result, or `[0,0,0,0,0,0]` while the arm is not at zero, means the
controller has lost feedback — see §10.8.

## 10.4 Enabling and disabling

```python
api.set_motion_en(100, 1)   # axis 100 = all six;  -> {'ables': 63}
api.set_motion_en(100, 0)   # all off
```

Axis `1..6` targets one joint. Enabling is refused (silently, `ables` stays
unchanged) for a joint that reports an error.

## 10.5 Moving — the exact sequence

**This order is mandatory:**

```python
api.set_motion_en(100, 1)                       # 1. enable
api.set_state(0)                                 # 2. resume
api.set_joint_pos(target_radians, velo=0.1, acc=20)   # 3. move (immediately)
api.set_state(4)                                 # 4. stop
api.set_motion_en(100, 0)                        # 5. disable
```

Why each line matters:

* `set_state(0)` must be the **last call before the move**. Issued earlier (for
  example before enabling), it is swallowed: `set_joint_pos` still answers
  `{"ret": 0, "success": true}` but **nothing moves**.
* `set_state(0)` on its own never changes the reported `run_state` (it stays
  `4`). Do not use `run_state` as a readiness check.
* Always finish with stop + disable. Leaving joints enabled while stopped puts
  the controller in a bad state (see §10.8).

### Joint-space move

Positions are in **radians**, one value per joint, all six required.

```python
cur = joints()
target = list(cur)
target[5] += 0.05                    # J6 +2.9 degrees
api.set_motion_en(100, 1)
api.set_state(0)
api.set_joint_pos(target, velo=0.1, acc=20)
api.set_state(4)
api.set_motion_en(100, 0)
```

Verified: commanded +0.03 rad, measured +0.0299 rad.

### Cartesian moves (endpoints mapped, motion path not verified)

```python
api.move_line([x, y, z, rx, ry, rz], velo, acc)      # mm + rad
api.move_lineb([...], velo, acc, mvradii=0)
api.move_gohome(velo, acc)
```

These exist in the API and the dashboard uses them, but we did **not** execute
them. Treat as untested; start with a small move and a hand on the E-stop.

## 10.6 Units and ranges

| quantity | unit | notes |
|---|---|---|
| joint position | radians | `set_joint_pos` / `joint` stream |
| cartesian position | millimetres | `pose[0..2]` |
| cartesian orientation | radians | `pose[3..5]` |
| velocity | rad/s (joints), mm/s (cartesian) | UI jog uses ~0.17 rad/s |
| acceleration | rad/s², mm/s² | UI defaults 229 °/s² ≈ 4 rad/s² |

## 10.7 A complete, safe example

```python
from umbratek import ControllerApi

HOST = "192.168.1.84"
api = ControllerApi(HOST)
api.connect()

# refuse to move if anything is faulted
if api.get_error_code()["error"][0] != 0:
    raise SystemExit("controller faulted - clear it first")

cur = joints()
if not cur or all(v == 0 for v in cur):
    raise SystemExit("no joint feedback - power-cycle the controller")

target = list(cur)
target[5] += 0.05                  # 2.9 degrees on J6

api.set_motion_en(100, 1)
try:
    api.set_state(0)
    api.set_joint_pos(target, velo=0.1, acc=20)
    for _ in range(20):
        import time; time.sleep(0.2)
        if abs(joints()[5] - target[5]) < 0.01:
            break
finally:
    api.set_state(4)
    api.set_motion_en(100, 0)
```

## 10.8 Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| move returns `ret: 0` but nothing moves | `set_state(0)` not immediately before the move | re-issue in the right order |
| `get_servo_version` returns `-` / `ret: -3` | bus momentarily silent | retry; if persistent see below |
| joint positions all `0` while not at zero | controller wedged after enable/motion | **power-cycle** (disabling does not clear it) |
| `servo_msg` all `-3`, errors `59`/`66` | poller wedged | power-cycle; also triggered by `cal_multi` |
| `error 13` on a joint | calibration data invalid | run multi-turn calibration (docs/09) |
| `42` on joints | enabled — **not a fault** | ignore while energised |
| `91` after `cal_multi` | calibration written, pending reboot | power-cycle, then expect 0 |
| `select_servo` returns `-3` | drive didn't answer that round | harmless for `cal_multi`; the target pointer still moves |
| cartesian pose wrong by a lot | stale pose after a fault | power-cycle; trust the `joint` stream |
| UI Enable toggle errors | dashboard bug (`Expecting value…`) | use the API instead |

## 10.9 Safety

The API has **no soft limits**. The vendor UI clamped its sliders; raw calls do
not. Before running this on a real arm:

* cap `velo` and `acc` yourself,
* check joint limits before commanding,
* verify the pose matches the physical arm before any large move,
* keep the E-stop in reach and never run unattended,
* treat `ret: 0` as "the controller accepted the request", not "the motion
  succeeded" — verify with joint feedback.

## 10.10 Reference implementations

Ready-made in `tools/`:

| script | purpose |
|---|---|
| `move_v2.py` | single-joint move with the verified sequence |
| `joint_sweep.py` | nudge each joint and verify, one at a time |
| `home_to_init.py` | guarded move to the configured init position |
| `calib_gate.py` / `calib_target_probe.py` | multi-turn calibration with a select gate |
| `watch_joint.py`, `ws_joint_stats.js` | read-only position monitoring |

`tools/*.js` all read positions the Node way; the §10.3 snippet is the
pure-Python equivalent if you would rather not have Node in the loop.
