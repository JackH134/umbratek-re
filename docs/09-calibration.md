# 09 — Multi-turn calibration (J4–J6)

## Joint health evidence (bus restored)

After a controller restart the bus recovered and the WebSocket began reporting
real joint feedback — every joint, including J4–J6:

| joint | position (rad) | comm | error | verdict |
|---|---|---|---|---|
| J1 | 0.0019 | clean | 0 | healthy |
| J2 | 0.0196 | clean | 0 | healthy |
| J3 | **−2.736** | clean | 0 | healthy (large angle, ~−157°) |
| J4 | 0.0192 | flagged | 13 | alive, multi-turn data invalid |
| J5 | −0.0013 | flagged | 13 | alive, multi-turn data invalid |
| J6 | 0.0001 | flagged | 13 | alive, multi-turn data invalid |

So the drives are not failed: all six report position and accept register
reads. Only J4–J6's multi-turn reference is bad — the cell job.

**Important:** while the bus was silent the controller kept publishing a stale
TCP pose (`z = 943.5 mm`). With live feedback the real pose is
`[-178.8, -191.3, 55.6, −1.57, −0.37, −3.14]` — z ≈ 56 mm, not 943 mm. Do not
use a pose read while `joint` is all zeros; it is the last computed value, not
the current one.

**The stale pose is also shown in the vendor UI.** With the arm physically
folded low, the dashboard's *Position* panel still displayed
`X 186 / Y 45 / Z 944 mm` and drew the 3D model standing upright, while the
WebSocket `pose` field (derived from live joint feedback) said `Z ≈ 56 mm` —
the correct value. Uxbus cmd 80 agrees with the stale figure. Practical rule:

| source | freshness |
|---|---|
| WebSocket `joint` / `pose` | live (matches the arm) |
| HTTP `/api/get_tcp_pose` style, UI Position panel, Uxbus cmd 80 | can be stale after a fault or power cycle |

Never jog from the UI's position readout until it agrees with the physical arm.

## Caution: `Resume State` with a latched fault

Clicking `Resume State` in the UI while error 10 was latched did **not** clear
the stop state (`run_state` stayed 4), and immediately afterwards the published
joint feedback collapsed to **zero for J2–J6** (J3 had been −2.737 rad). No
gradual motion was observed, so this is lost feedback, not a physical move.

Treat `Resume State` as unsafe to press while a drive fault is latched: it can
drop the controller's joint state to zeros and leave you with no trustworthy
position reference. Clear the underlying fault first (power-cycle the drives),
then resume.

## The real fault: intermittent joint dropout

The controller substitutes **`0`** for any joint that fails to answer, then
recomputes the pose from that. Observed within minutes:

| sample | joints reported |
|---|---|
| 1 | all six valid |
| 2 | J2–J6 = 0 |
| 3 | J5–J6 = 0 |

Each dropout changes the computed pose, so the UI's Position panel and the
WebSocket `pose` field jump between values — one of them happens to match the
arm, the others do not. `get_servo_msg` shows the same instability: comm bytes
flicker between `-4` and `-3`, and error bytes show impossible values
(`59`, `62`, `63`, `64`, `0`) alongside the stable `42` and `13`.

This is a **servo-bus integrity problem**, not a controller-display bug. The
encoder data is fine when it arrives; some joints simply do not answer every
poll.

Do not command motion until feedback is stable. Acceptance criterion:

```bash
node tools/ws_joint_stats.js 192.168.1.84 30
# require: all six joints non-zero and spread 0.000000 for the full 30 s
```

## The cell theory, tested and disproved

A power cycle *looked* like a decisive test for a dead multi-turn cell:

| joint | before | after power cycle | first reading |
|---|---|---|---|
| J1–J3 | 0 | 0 | data retained |
| J4–J6 | 13 | 13 | data lost |

That reading ("cells dead on half the arm") was **wrong**. The arm has **one
3 V cell in parallel across all six drives**, so a dead cell would clear *all*
six references — and J1–J4 kept theirs. More decisively, calibrating J4, J5 and
J6 produced error 0 that **survived subsequent power cycles** with no cell
replaced.

Conclusion: error 13 is **invalid calibration data per drive**, repaired by a
multi-turn calibration. Retention was never the problem. See
[03b](03b-servo-register-map.md) and [06](06-rs485-setup.md) §6.8.

Also confirmed after the cycle: every drive still reports a live temperature and
a 45.7–48.4 V bus, so all six remain powered and communicating. J5's dark
indicator persists across the cycle while the drive answers normally — treat it
as a faulty lamp, not a drive fault.

## Root cause: J5's pass-through (found)

Measured on the same drive, same session:

| path to J6 | bus voltage |
|---|---|
| through J5's pass-through | 45.7 V |
| bypassing J5 | **48.1 V** |

A **2.4 V drop across one pass-through connector**. This single fault explains
the whole symptom set seen during the investigation:

* intermittent `-3` replies and impossible error bytes (`62`, `64`, `-66`),
* J5 disappearing from the bus, then J6 flapping,
* the controller's poller wedging until a restart,
* calibration commands half-delivering.

An RS485 pair with a high-resistance series connection degrades exactly this
way: marginal at idle, corrupt under load. The drives were never at fault.

**Fix:** repair or replace the J5 pass-through / harness segment, reconnect J5,
power-cycle, and confirm all six joints report ~48 V and error 0.

## What code 91 means (derived)

`91` appears immediately after a successful `cal_multi` and persists until the
drive is power-cycled:

| stage | J4 | J6 |
|---|---|---|
| before | 13 | 13 |
| after `cal_multi` | drops off bus ~10 s, then **91** | same |
| after power cycle | **0** | (expected 0) |

So treat **91 = "calibration written, reboot to apply"**. Do not re-issue
`cal_multi` while a drive is at 91 — power-cycle first and read the result.
A drive at 91 is still flagged (fast blink), which is why the LED goes clean
only momentarily during the write.

## The finding

`get_servo_info "get_error"` per joint:| joint | error | meaning |
|---|---|---|
| J1–J3 | 0 | healthy |
| J4–J6 | **13** | *multi-turn encoder calibration data abnormal — plug in the battery and calibrate* |

`/api/get_servo_msg` agrees once the field layout is read correctly (see below).
`cal_status` reads `0` ("done") on every joint, so the drives are **not**
mid-calibration or failed — they are running on bad multi-turn data.

### cmd 36 / `get_servo_msg` is 6 + 6, not 12 drives

The 12-byte payload is:

```
bytes 0-5   communication status per joint (J1..J6)   0 = clean, -3 = no reply, -4 = answered oddly
bytes 6-11  drive error code per joint (J1..J6)       0 = ok, 13 = multi-turn data abnormal
```

Evidence: in one sample the bytes were `0,0,0,-4,-4,-4` + `0,0,0,13,13,13`, and
`get_servo_info` independently reported 0 for J1–J3 and 13 for J4–J6. Later the
same command returned `-3 × 6` + `59 × 6` — all comms lost, with 59 as the
"unknown" placeholder. So the pair (comm, error) moves together per joint.

**Consequence:** `-4` is not an error code, it is a communication result. The
real fault signal is `13`.

## What error 13 actually means

**Invalid calibration data for that drive** — repaired by running a multi-turn
calibration, not by replacing a cell.

The "flat backup cell" reading is the intuitive one and it is **wrong here**:
the arm has a single shared 3 V cell, all six drives kept their identity and
telemetry, and calibrating J4/J5/J6 produced error 0 that survived later power
cycles with no cell replaced. See the section above for the test that disproved
it.

**Order of work (verified three times):**

1. Run `cal_multi` on the joint.
2. Expect the drive to drop off the bus for ~10 s, then report **91**.
3. Power-cycle. The joint comes back at **0** and holds.

## Historical note: why it could not run at the time

Early in the investigation the calibration was blocked:

```
controller: motion_mode=0, motion_en=0, errors=[10, 0]
J4/J5/J6:  select=-4  cal_status=0  get_error=13  enable=0  brake=0
BLOCKED: motion enable is 0, controller reports error 10
```

* `motion_en = 0` — the arm is not enabled, so a joint cannot move.
* controller error `10` = *servo error* (from the controller's own code table:
  `1 ESTOP_SWITCH`, `2 DC12_SWITCH`, `10 Servo error`).
* E-stop still engaged (`run state = 4`).

Calibration moves the joint and rewrites encoder offsets, so it needs: E-stop
released, operator clear of the arm, joint enabled, controller error cleared.

## Procedure (when the hardware is ready)

```bash
# 1. verify state only - writes nothing
python tools/calibrate_multi.py --ids 4 5 6

# 2. real calibration, one joint at a time, watch the arm
python tools/calibrate_multi.py --ids 4 --execute
```

The script refuses to run unless motion is enabled for the joint and the
controller error is clear, then requires you to type `calibrate` before writing.

Under the hood, per joint:

```http
POST /api/select_servo   {"pw":"pw123","id":4}
POST /api/set_servo_info {"pw":"pw123","info_type":"cal_multi","value":0}
POST /api/get_servo_info {"pw":"pw123","info_type":"cal_status"}     # poll 1/s
```

`cal_status`: `1` = busy, `0` = done, `-1` = failed. The vendor UI polls once
per second and treats anything other than `1` as final.

Bus-level equivalent if you ever get on the RS485 bus: cmd 117 `cal_multi`,
with `cal_status` on cmd 112.

## Risks

* The joint **will move** — full travel for a multi-turn calibration. Support
  the arm and keep the workspace clear.
* Writing a wrong offset leaves the joint with a bad zero; the reference
  position must be re-established afterwards.
* Do not assume a cell is flat: error 13 is invalid calibration data and is
  repaired by calibrating. If a joint re-reports 13 *after* a successful
  calibration and a power cycle, then suspect retention hardware (the shared
  cell or that drive's encoder) — not before.
* If `cal_multi` returns `-1`, stop and check the encoder cabling before
  retrying.

## Related parameters

The tuning registers read via `get_servos_rigster`
([03b](03b-servo-register-map.md)) are unaffected by calibration, but J3 is
tuned quite differently from the rest of the arm — worth re-checking after any
service work.
