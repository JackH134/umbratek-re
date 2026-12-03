# 16 — Getting started: move one joint

A standalone walkthrough. Everything here is copy-paste; no tooling beyond Python
is required. Total time: about 10 minutes.

You will end with the arm moving one joint by a small, verified amount.

---

## 0. Before you start

* The arm is clear of obstructions.
* You are at the E-stop. Keep it there for every step that moves something.
* Nothing else is commanding the arm (no browser tab open on the dashboard is
  fine; a running G-code or Blockly job is not).

## 1. Check the network

The controller is at **192.168.1.84**. Your PC must be on the same subnet.

```powershell
ping 192.168.1.84
Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' }
```

You want **both** of these:

* `Reply from 192.168.1.84` — the controller is reachable.
* Your own address is `192.168.1.x` (not `10.x`, not `169.254.x`).

If ping says *destination host unreachable*, your PC is on the wrong network.
If it times out, the controller may be powered off.

Quick alternative check that needs no Python:

```powershell
Invoke-WebRequest -UseBasicParsing -Method POST -ContentType 'application/json' `
  -Body '{}' http://192.168.1.84/api/check_controller_run
```

Expected: `{"success":true}`.

## 2. Install the two Python packages (once)

```powershell
python -m pip install requests websocket-client
```

If `python` opens the Microsoft Store, use the full path instead:

```powershell
& "C:\Users\jack\AppData\Local\Programs\Python\Python312-arm64\python.exe" -m pip install requests websocket-client
```

Only `requests` and `websocket-client` are needed. No Node, no build tools.

## 3. Get the client folder onto the machine

The Python package lives in the repository under `client/`:

```
umbratek-re\
  client\
    umbratek\          <- the package
      __init__.py
      http_api.py
      uxbus.py
      controller.py
      servo.py
      cli.py
```

You do not install it; you run from `client/` so Python finds it.

```powershell
cd "C:\Users\jack\Documents\Default Project\umbratek-re\client"
```

## 4. Test the connection

One line, no files:

```powershell
python -c "from umbratek import ControllerApi; a=ControllerApi('192.168.1.84'); print(a.connect()); print(a.get_uuid())"
```

Expected:

```
{'ret': 0, 'success': True}
{'mac': '00:e0:4c:68:00:1a', 'ret': 0, 'success': True}
```

If you see `{'ret': -1, ...}` twice, the controller is wedged: power-cycle it and
try once more. Do not retry in a loop.

## 5. Move one joint

From the repository root:

```powershell
cd "C:\Users\jack\Documents\Default Project\umbratek-re"
python tools\jog_joint.py 6 +2
```

That means: **J6, plus 2 degrees**. The script prints what it is doing:

```
1. connecting to 192.168.1.84 ...
2. reading controller state ...
   controller error: [0, 0]   motion_en: 0b0
3. reading joint angles ...
   J1=+0.10°  J2=+1.23°  J3=-157.07°  J4=+0.03°  J5=-3.23°  J6=+4.71°
4. J6: +4.71° -> +6.71°  (Δ 2.00°)
5. enabling and moving ...
   set_joint_pos: {'ret': 0, 'success': True}
6. verifying ...
   reached +6.66°
7. stopped and disabled
```

Other forms:

```powershell
python tools\jog_joint.py 3 -1.5          # J3, minus 1.5 degrees
python tools\jog_joint.py 5 +10 --to      # J5 TO +10 degrees absolute
python tools\jog_joint.py 2 +1 --velo 0.05 --acc 10   # slower
```

Built-in limits:

* refuses if the controller reports a fault,
* refuses if joint feedback is missing,
* refuses changes larger than 10° unless you raise `--max-deg`,
* always stops and disables on the way out, even if the move fails.

## 6. Reading the result

| line | meaning |
|---|---|
| `controller error: [0, 0]` | no controller fault |
| `motion_en: 0b0` | nothing energised before the move |
| `J3=-157.07°` | current angle of each joint, in degrees |
| `set_joint_pos: ret 0` | request **accepted** — not proof of motion |
| `reached +6.66°` | measured result within 0.5° of target |

`ret: 0` is not success. The only success is the measured angle at step 6.

## 7. If it does not work

| message | cause | fix |
|---|---|---|
| `connect failed` | wrong subnet or controller off | step 1 |
| `REFUSING: controller reports a fault` | error 13 or similar | see `docs/09`; calibrate |
| `REFUSING: no joint feedback` | controller lost the bus | power-cycle |
| `set_joint_pos: ret 0` but `DID NOT REACH TARGET` | move sequence wrong | use this script, which handles it |
| `REFUSING: Δ exceeds` | requested change too big | raise `--max-deg` deliberately |
| controller error **22** | **mechanical collision limit** — target was past the travel end | clear with `/api/clean_err`, then aim inside the limit |

**Measured travel limit:** J3 (elbow) self-limits at about **−160°**. Asking for
more does not collide — the controller raises error 22 and holds position. Clear
it with `POST /api/clean_err`; a later successful move works normally. If you are
writing wave or jog code, stay a few degrees inside the limit and return to the
lowest *safe* point rather than back into it.

The one non-obvious rule this script hides from you: `set_state(0)` must be sent
**immediately before** the move, or it is silently ignored and nothing moves.
If you write your own script, keep that order.

## 8. Write your own program

The smallest correct program, without the helper script:

```python
import time, math
from umbratek import ControllerApi

api = ControllerApi("192.168.1.84")
api.connect()

# optional: keep velocity down
api.set_motion_en(100, 1)          # enable all six
try:
    api.set_state(0)                # resume — must be the last call before moving
    api.set_joint_pos([0.0, 0.02, -2.74, 0.0, -0.06, 0.09], velo=0.1, acc=20)
    time.sleep(2)
finally:
    api.set_state(4)                # stop
    api.set_motion_en(100, 0)       # disable
```

Positions are **radians** and all six values are required. Reading them back
needs the WebSocket; `tools/jog_joint.py` shows the 20 lines that do it, or see
`docs/10` §10.3.

## 9. Where to read more

| document | covers |
|---|---|
| `docs/10-python-control-guide.md` | the full Python guide: state, positions, Cartesian, units |
| `docs/04-controller-http-api.md` | every endpoint and the `ret` codes |
| `docs/09-calibration.md` | error 13 and how to fix a joint |
| `docs/06-rs485-setup.md` | the drive bus, if you ever need it directly |

Everything above assumes the arm is healthy. If it is not, `docs/09` is the
troubleshooting path.
