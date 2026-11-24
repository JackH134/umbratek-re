# 05 — Controller commands over TCP 502 (Uxbus)

The controller exposes the **same Uxbus framing** on TCP 502. It is not a
Modbus server: Modbus function codes get no answer at all.

* Connect: `192.168.1.84:502`
* Framing, CRC and addressing: identical to
  [02-uxbus-protocol.md](02-uxbus-protocol.md)
* Controller bus address: `1`
* The controller answers **controller-level** commands itself and forwards
  **servo-level** commands to the RS485 bus.

```python
from umbratek import TcpTransport, UxbusClient, ControllerClient

with UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1) as ux:
    print(ControllerClient(ux).read_state())
```

## 5.1 Verified command set

Determined by sweeping cmd 0..127 with `rw = 0`, one command per connection.
23 commands answered.

| cmd | Reply (live values) | Decoding | Confidence |
|---|---|---|---|
| 1 | `"00:e0:4c:68:00:1a"` | controller MAC / UUID (17-byte ASCII) | verified |
| 2 | `"b32a20985c2022-08-29"` | firmware version (20-byte ASCII) | verified |
| 3 | `"0001108501  x86J1900"` | hardware version (20-byte ASCII) | verified |
| 4 | `6` | axis count | verified (`/api/get_axis`) |
| 10 | `1` | unknown status byte | unknown |
| 20 | `0` | unknown flag byte | unknown |
| 32 | `0` | motion mode (0 = position) | verified |
| 33 | `00 00 00 00` | motion-enable bitfield, 4 bytes, bit 0 = J1 | verified (`/api/get_motion_en`) |
| 34 | `C7 03 21 00` | brake bitfield, 4 bytes | name inferred |
| 35 | `[10, 0]` | controller error codes | verified (`/api/get_error_code`) |
| 36 | `[-3,-3,-3,-3,-3,-3, 0,0,0,0,0,0]` | signed int8 error per drive; `-3` = no reply; second group = aux boards | verified (`/api/get_servo_msg`) |
| 37 | `4` | run state: 0 run, 3 pause, 4 stop/e-stop | verified against E-stop |
| 38 | `00 00 00 00` | unknown | unknown |
| 64 | `3000.0` (float32) | TCP jerk | verified (`/api/get_tcp_jerk`) |
| 65 | `1500.0` | TCP max acceleration | verified (`/api/get_tcp_maxacc`) |
| 66 | `8.0` | joint jerk | verified (`/api/get_joint_jerk`) |
| 67 | `4.0` | joint max acceleration | verified (`/api/get_joint_maxacc`) |
| 68 | `[0,0,0,0,0,0]` floats | TCP offset (x,y,z,rx,ry,rz) | verified (`/api/get_tcp_offset`) |
| 69 | `[0,0,0,0]` floats | TCP load | verified (`/api/get_tcp_load`) |
| 70 | `[0, 0, -1]` floats | mount direction vector | inferred (matches `/api/get_mount_dir`) |
| 71 | `50` | unknown scalar | unknown |
| 72 | `100` | unknown scalar | unknown |
| 80 | `[-5.8e-14, -191.0, 943.5, 1.5707964, -0.0, 0.0]` | **TCP pose**: x,y,z in mm + rx,ry,rz in rad | inferred (z≈943 mm, roll≈90° is physically plausible for this mount) |
| 81 | `[0,0,0,0,0,0]` floats | unknown 6-float block | unknown |

### Example exchange

Verified capture for cmd 1 (`get_uuid`) and cmd 2 (`get_sw_version`):

```
TX  AA 01 01 01 B0 6C
RX  01 AA 92 01 "00:e0:4c:68:00:1a" BF B2

TX  AA 01 01 02 F0 6D
RX  01 AA 95 02 "b32a20985c2022-08-29" 3D F8
```

For cmd 80 the reply length byte is `0x99` (25) → 24 payload bytes = six
big-endian float32 values, no ASCII in the payload.

### Commands that got no reply

These are servo-level commands. The controller does not implement them itself
and does not forward them on request, so they time out over 502:
`5, 31, 40, 41, 42, 43, 44, 47, 48, 51, 106, 112`, plus the handshake
`cmd 127` (master `0xAA`, slave `85`).

Note that cmd 36 *does* return per-drive results: the controller polls the bus
on its own schedule and stores the outcome. See §5.4.

## 5.2 Address handling

The controller accepts any master id and echoes it:

```
TX: 55 01 01 02 c0 79
RX: 01 55 95 02 "b32a20985c2022-08-29" 37 08
        ^^ master id echoed, first byte is the device id
```

So a client must compare `reply[0] == own_slave_id` and
`reply[1] == own_master_id`.

**Controller-level commands ignore the slave id.** `get_uuid` sent to id 1, 6,
85 or 200 all return the controller's own MAC. Do not expect `slave_id` to
select a joint for commands the controller answers itself; it only matters for
commands forwarded to the servo bus.

## 5.3 Operational warning — connection churn wedges the service

During this investigation the service stopped listening after ~128
short-lived TCP connections were opened in rapid succession (one per command).
Symptoms afterwards:

* port 502 refused connections,
* `/api/check_controller_run` → `false`,
* `/api/connect` → `{"ret":-1,"success":false}`,
* the WebSocket state stream kept running but only emitted `{"test":"test"}`,
* port 80 and SSH stayed healthy.

It did not recover on its own; a power-cycle brought it back. A controller
restart (`POST /api/reboot_system`) also restores it — verified: the bus went
from `-3 ×6` to `0,0,0,-4,-4,-4` within ~10 s of the reboot. So a "dead" servo
bus is usually a wedged controller-side poller, not failed drives. Check that
first before touching hardware.

Symptoms of the wedge:

* port 502 refuses or times out,
* `/api/get_servo_msg` reports `-3` for every joint,
* the WebSocket still streams, but `joint` is `[0,0,0,0,0,0]` while `pose`
  keeps the last computed values,
* `/api/check_controller_run` may still answer `true`,
* error bytes read a constant placeholder (`59` or `66`) rather than real codes.

It is also triggered reliably by a `cal_multi` command: after J4, J5 and J6 all
three calibration attempts, the bus went fully silent within seconds and stayed
that way until a power cycle. Expect it and plan the reboot as part of the
calibration procedure.

* open **one** connection and reuse it for the whole session,
* leave a small gap between commands (the transport is request/response anyway),
* if you must enumerate commands, do it on a bench unit or accept the risk.

`client/umbratek/uxbus.py` keeps a single socket per `TcpTransport` instance.

## 5.4 Bridge behaviour (corrected by testing)

The controller **polls the drives itself** and exposes only aggregates:

| Command class | Answered by | When |
|---|---|---|
| controller identity/state/limits (1–4, 32–38, 64–81) | controller itself | always |
| aggregates over the drives (35, 36) | controller, from its own polling | always |
| individual servo registers (40–44, 47, 48, 51, 106, 112, …) | **nobody** | never answered over 502 |

Tested: momentary temperature, voltage, error-code, position and calibration
commands sent to ids 1..6 all timed out, while cmd 36 in the same session
returned live per-drive results. So 502 is **not** a per-drive proxy — the
slave id is ignored for controller commands and does not select a drive.

The HTTP endpoint `/api/set_pass_rs485_que` does accept raw bytes
(`POST {"data":[170,2,1,2,0,109]}`) and answers `{"ret":0,"success":true}`, but
it is **write-only**: the reply is not returned to the caller. It is the
injection path used by the "set rs485" Blockly block, not a usable
request/response bridge.

Consequence: the raw 502 link does not give you per-drive registers — but the
**HTTP API does**: `/api/get_servos_rigster` returns a full register snapshot
for every drive and `/api/set_servos_rigster` writes it back. See
[03b-servo-register-map.md](03b-servo-register-map.md). The physical RS485
connection ([06](06-rs485-setup.md)) is only needed for bus-level work the
controller does not expose (e.g. raw timing, drives the controller cannot
address).

## 5.5 What is still unknown

The semantics of commands `10, 20, 34, 38, 71, 72, 81` are not established.
Candidate meanings (unverified): brake bitfield, firmware/motion flags, speed
scaling percentages. They are safe to read; do not write to them without a
bench setup.
