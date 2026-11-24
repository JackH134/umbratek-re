# 03b — Servo register map (read over HTTP)

> **Final state of this arm (end of investigation):** all six drives report
> **error 0**, 47.7–48.4 V, 24–28 °C, `servo_msg` = `0 0 0 0 0 0 | 0 0 0 0 0 0`,
> controller error 0, and all six joints verified moving under command.
> J4, J5 and J6 were repaired by multi-turn calibration; the earlier error-13
> states and the 45.7 V readings in the tables below are **historical snapshots
> taken during the fault** and are kept for reference.

The drive register map is **not** limited to the physical RS485 bus. The
controller returns a cached snapshot of every drive's tuning registers:

```
POST /api/get_servos_rigster   {"ids": [1,2,3,4,5,6]}
```

Response shape:

```json
{"success": true, "ret": 0, "not_check": true,
 "servos": [{"id": 1,
             "hw_version": "112006112006112006040100",
             "sw_version": "85859809a66d",
             "register": [{"reg": "0x39", "number": 1, "msg": "S-----h1",
                           "value": 0.00032, "ret": false}]}]}
```

`not_check: true` means "served from the controller's snapshot, not walked on
demand" — reads are instant (~0.1 s) and reflect the last time the controller
polled the drives.

Writing uses the same structure:

```
POST /api/set_servos_rigster   {"info": {...}}
```

That changes live drive tuning. It was deliberately **not** exercised.

## Observed register set (all six drives, E-stop engaged)

Twelve registers per drive: ten at `0x39`, plus one each at `0x55` and `0x56`.
Values are per-joint — the arm is individually tuned:

| reg | # | name | meaning (inferred) | J1 | J2 | J3 | J4 | J5 | J6 |
|---|---|---|---|---|---|---|---|---|---|
| 0x39 | 1 | `S-----h1` | ADRC h1 | 0.00032 | 0.00032 | 0.00032 | 0.00032 | 0.00032 | 0.00032 |
| 0x39 | 2 | `S-----h0` | ADRC h0 | 0.032 | 0.032 | 0.032 | 0.032 | 0.032 | 0.032 |
| 0x39 | 3 | `S-----r1` | ADRC r1 (bandwidth) | 2000.0 | 2000.0 | 2000.0 | 2000.0 | 2000.0 | 2000.0 |
| 0x39 | 7 | `S-----h2` | ADRC h2 | 0.00032 | 0.00032 | 0.00032 | 0.00032 | 0.00032 | 0.00032 |
| 0x39 | 8 | `Sbelta01` | β1 | 3000.0 | 3000.0 | 3000.0 | 3000.0 | 3000.0 | 3000.0 |
| 0x39 | 9 | `Sbelta02` | β2 | 300 000 | 300 000 | **500 000** | **50 000** | 50 000 | 50 000 |
| 0x39 | 10 | `Sbelta03` | β3 | 20 000 000 | 20 000 000 | **2 000 000** | **500 000** | 500 000 | 500 000 |
| 0x39 | 12 | `S-----h3` | ADRC h3 | 0.15 | 0.15 | **0.2** | 0.15 | 0.15 | 0.15 |
| 0x39 | 14 | `S-----c2` | c2 | 0.015 | 0.015 | **0.06** | **0.04** | 0.04 | 0.04 |
| 0x39 | 15 | `S------b` | ADRC b0 (plant gain) | 2000.0 | 2000.0 | 2000.0 | **3000.0** | 3000.0 | 3000.0 |
| 0x55 | 0 | `S------P` | position loop P | 1.826 | 1.826 | **1.029** | **2.95** | 2.95 | 2.95 |
| 0x56 | 0 | `S------I` | velocity loop I | 0.011 | 0.011 | **0.00616** | **0.0097** | 0.0097 | 0.0097 |

J1/J2 and J4/J5/J6 are tuned identically within their group; J3 is the odd one
out (largest β2, highest h3/c2, lowest P and I). That asymmetry is worth
understanding before trusting motion — not necessarily wrong, but worth a
before/after snapshot if anyone retunes.

These names match the ADRC parameter block reachable on the bus as commands
57 / 73 / 89 (`pos_adrc_param`, `vel_adrc_param`, `tau_adrc_param`), and the
`P`/`I` entries match `pos_pidp` (cmd 53) / `vel_pidi` (cmd 70). The HTTP route
is the practical way to read and write them.

## Drive identity as found

| joint | hw_version | sw_version |
|---|---|---|
| J1 | `112006112006112006040100` | `85859809a66d` |
| J2 | `112006112006112006040100` | `85859809a66d` |
| J3 | `111706111706111706040100` | `85859809a66d` |
| J4–J6 | `111406111406111406040100` | `85859809a66d` |

Different hardware revisions per joint, identical firmware. Note the
`/api/get_servo_version` route returns `-` placeholders on this firmware; the
register route is the one that carries the real identity strings.

## Live per-drive telemetry (verified)

`POST /api/get_servo_version {"ids":[1..6]}` returns temperature, bus voltage
and error code per drive. It returns `-` placeholders with `ret: -3` when the
bus is flaky, so a `-3` here means "poll failed now", not "unsupported".

Snapshot with the arm stopped:

| id | temp °C | bus V | error | hw |
|---|---|---|---|---|
| J1 | 24.0 | 48.5 | 0 | `112006…` |
| J2 | 23.7 | 47.9 | 0 | `112006…` |
| J3 | 23.9 | 47.6 | 0 | `111706…` |
| J4 | 21.9 | **45.7** | **13** | `111406…` |
| J5 | 22.3 | **45.7** | **13** | `111406…` |
| J6 | 22.0 | **45.7** | **13** | `111406…` |

Two things this proves:

1. **All six drives are powered and communicating** — each reports a plausible
   temperature and a 45–48 V bus. A drive with a dark indicator (J5) still
   answers, so the indicator is a *state* lamp, not a power lamp.
2. **J4–J6 sit ~2–3 V below J1–J3** (45.7 vs 47.6–48.5 V). Consistent with
   resistive drop along the chain; not itself a fault, but worth re-checking
   after connector work — if the gap widens, the harness is degrading.

## Per-drive status (verified over HTTP, E-stop engaged)

`POST /api/select_servo {"pw":"pw123","id":N}` then
`POST /api/get_servo_info {"pw":"pw123","info_type":"…"}`:

| joint | select ret | enable | brake | cal_status | error | meaning |
|---|---|---|---|---|---|---|
| J1 | 0 | 0 | 0 | 0 | **0** | healthy |
| J2 | 0 | 0 | 0 | 0 | **0** | healthy |
| J3 | 0 | 0 | 0 | 0 | **0** | healthy |
| J4 | **-4** | 0 | 0 | 0 | **13** | multi-turn calibration data abnormal |
| J5 | **-4** | 0 | 0 | 0 | **13** | multi-turn calibration data abnormal |
| J6 | **-4** | 0 | 0 | 0 | **13** | multi-turn calibration data abnormal |

Error 13 is documented in the drive table as *"Data of the calibration
multi-turn encoder is abnormal, please plug in the battery and calibrate
Multi-Turn Position"*. This matches the `-4` entries for J4–J6 in
`/api/get_servo_msg`: the controller got an answer but flagged it.

**Practical reading:** joints 4–6 have lost (or are losing) multi-turn encoder
position data — almost always the backup cell in the encoder. Fix path is
replace the cells, then run the multi-turn calibration
(`set_servo_info "cal_multi"`, or bus command 117) per joint. Do that before
trusting motion on those axes, since the controller's idea of their absolute
position is unreliable.

## Caveat on the `-4` status

`/api/get_servo_msg` (bus cmd 36) is **two arrays of six**, not twelve drives:
bytes 0–5 are per-joint *communication* results and bytes 6–11 are per-joint
*error codes* (`0` clean, `-3` no reply, `-4` answered oddly; errors `0` ok,
`13` multi-turn data abnormal). A sample `0,0,0,-4,-4,-4` + `0,0,0,13,13,13`
therefore reads as "J1–J3 clean/healthy, J4–J6 answered oddly with error 13".
See [09-calibration.md](09-calibration.md) for the fix path.
