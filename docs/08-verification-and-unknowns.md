# 08 — Verification status and open questions

Every claim in this documentation carries one of three states:

* **verified** — observed against the live controller or a captured frame
* **static** — read directly out of the shipped JavaScript (exact, but not
  exercised)
* **inferred** — reasoned from structure or physical plausibility; needs a
  bench test

What each state requires, what counts as an artifact, and why derived files are
never hand-edited are defined in
[13 — the evidence model](13-evidence-model.md). That page also carries the
artifact checksums and a list of things that look like evidence but are not
(stale poses, cached values, `ret: 0` on a motion call).

## 8.1 Verification matrix

| Claim | State | Evidence |
|---|---|---|
| Uxbus frame layout (request) | verified | frames accepted by 192.168.1.84:502 |
| Address bytes swap in replies, state bit `0x80` | verified | `RX 01 AA 95 02 …` |
| CRC-16/MODBUS, low byte first | verified | app test vector `F3 01` and live frames |
| Controller id = 1 on the bus | verified | all controller replies |
| Controller MAC / sw / hw strings | verified | cmd 1/2/3 and `/api/get_*` agree |
| 6 axes | verified | cmd 4 → `6`, `/api/get_axis` |
| E-stop state visible as cmd 37 = 4 | verified | matches `/api/set_state(4)` semantics |
| motion enable bitfield (cmd 33, 4 bytes) | verified | `0` while E-stop, `/api/get_motion_en` |
| error code order (cmd 35 → `[10,0]`) | verified | `/api/get_error_code` same |
| servo error array (cmd 36, 12 × int8, `-3` = no reply) | verified | `/api/get_servo_msg` string |
| TCP/joint jerk and maxacc mapping (64–67) | verified | exact float match with HTTP |
| 502 does not proxy individual servo commands by id | verified | cmds 40/42/47/48/51/106 timed out on every id |
| `/api/set_pass_rs485_que` is write-only | verified | accepted a frame, returned `ret:0` with no payload |
| servo bus became reachable after rewiring | verified | cmd 36 went from all `-3` to `0,0,0,-4,-4,-4, …` |
| servo register map readable over HTTP | verified | `get_servos_rigster` → 6 drives × 12 registers with values |
| drive identity strings | verified | hw `112006…`/`111706…`/`111406…`, sw `85859809a66d` |
| back-panel RS485 pair carries no controller traffic | verified | 207 injected frames, 0 bytes observed |
| FT232R transmits on ARM64 Windows | verified | TXD LED lit for a 20 s burst |
| per-servo operations work over HTTP with `pw123` | verified | select/enable/brake/cal/error returned values |
| `pw` is `pw123`; wrong password yields `ret: -100` | verified | `111111` refused, `pw123` accepted |
| J4–J6 report drive error 13 | verified | multi-turn calibration data abnormal |
| `get_servo_msg` is 6 comm bytes + 6 error bytes | verified | `0,0,0,-4,-4,-4` + `0,0,0,13,13,13` matches per-joint reads |
| `get_servo_version` fails live on this firmware | verified | `ret:-3`, `-` placeholders for every id; register route has the data |
| calibration blocked: motion_en=0, controller error 10 | verified | dry run of `tools/calibrate_multi.py` |
| WebSocket streams full state at ~10 Hz | verified | 449 frames/45 s, schema captured |
| controller is not idle-timing-out | verified | no `sleep_instruction` method, WS+polling for 24 s did not restore bus |
| joint feedback is zero while the bus is silent | verified | `joint=[0,0,0,0,0,0]` in every frame |
| controller restart restores the servo bus | verified | `-3 ×6` → `0,0,0,-4,-4,-4` after reboot |
| error 13 is invalid calibration data, not a battery | verified | J4 and J6 → 0 after `cal_multi` + reboot |
| J5 pass-through caused the bus instability | verified | 45.7 V through it vs 48.1 V bypassed |
| calibration result survives a reboot | verified | J4 and J6 both held error 0 |
| commanded motion works | verified | J6 commanded +2.86°, measured +2.85° |
| J3 travel limit ≈ −158°/ −160° | verified | hard target −165° stopped at −157.7°; faster move raised error 22 |
| controller error 22 = mechanical collision limit | verified | cleared with `clean_err`, next move normal |
| all six joints move and return | verified | 6 × +1.5° sweep, worst error 0.19°, ctrl_err 0 |
| stored init position does not match this arm | verified | J3 delta 202° — homing routine refuses |
| `device_connect_conf` writes on POST | verified | empty POST cleared it; restored from record |
| jog sequence is `set_state(0)` → move → `set_state(4)` | verified | matches the UI's own jog handlers |
| UI Enable toggle throws a parse error | verified | API `set_motion_en(100,1)` works (ables=63) |
| all six joints report position | verified | J1..J6 live in the WS stream |
| UI Position panel can be stale | verified | showed Z=944 mm while arm was folded at Z≈56 mm |
| `clean_err` does not clear a real drive fault | verified | banner cleared, `err_code` stayed 10 |
| TCP offset / load mapping (68, 69) | verified | exact float match with HTTP |
| TCP pose on cmd 80 (mm + rad) | inferred | values `(0, −191, 943.5, 1.5708, 0, 0)` |
| mount direction on cmd 70 | inferred | matches `/api/get_mount_dir` returning 0/0 |
| 144 HTTP endpoints and their parameters | static | extracted from bundle call sites |
| HTTP `ret` code semantics | verified | `-4` success, `-3` timeout observed |
| `/api/get_joint_pos`, `/api/get_tcp_pose` unavailable on this firmware | verified | `'UtraApiTcp' object has no attribute …` |
| GPIO list layout | partly verified | values observed; bit packing from UI code |
| 70 servo commands and payload sizes | static | descriptor table in `main.js` |
| servo units (pos in radians) | inferred | UI converts degrees ↔ radians |
| servo error-code table | static | embedded table in `main.js` |
| firmware update sequence (122/126/127) | static | `update_firmware()` source |
| `#` console commands | static | strings built in the renderer |
| app is a servo tool, not an arm controller | verified | IPC surface + no motion API |
| controller-level commands ignore the slave id | verified | id 1/6/85/200 all answered |
| HTTP session quirks (cookie, -1 after disconnect) | verified | reproduced and fixed in the client |
| adapter max 921 600 bps | verified (vendor wiki) | FT232RL datasheet limit |
| SSH default credentials | verified negative | 10 common pairs rejected |

## 8.2 Known unknowns

1. **Servo-layer values.** With the E-stop engaged the drives are unpowered, so
   no servo register could be read. Everything numeric below the controller
   (positions, temperatures, PID values, calibration state) is documented by
   *shape*, not by sample value.
2. **Bus baud rate of this particular arm.** The app defaults to 5 Mbaud and
   the scanner warns about 8 Mbaud drives; which one this arm uses is unread.
   The FT232RL adapter cannot reach either.
3. **Units of servo `pos_target`.** Radians is the strong inference (the
   controller API is radians and the UI converts), but it could be a scaled
   encoder count.
4. **Commands 10, 20, 34, 38, 71, 72, 81 on the controller.** Readable, meaning
   unknown. Candidates: brake bitmap, speed scaling, motion flags.
5. **cmd 80 layout.** Position and roll are plausible; axis order and whether
   z is mm or a scaled unit should be confirmed by jogging one joint a known
   amount (with the arm free) and re-reading.
6. **`spvt_current` (cmd 106) argument meaning.** The app passes `(4, 4)`.
   Field order within the 13-byte reply is assumed.
7. **Calibration coefficient semantics** (cmd 112's 15 floats) — opaque.
8. **Whether port 502 is available on every firmware.** It was on
   `b32a20985c2022-08-29`; older builds used 6001/5001.

## 8.3 Suggested next steps (need a powered, safe arm)

1. With the E-stop released but the arm supported, read cmd 36 again: `-3`
   should turn into real per-drive error codes, confirming the proxy path.
2. Jog one joint by a known angle through `/api/set_joint_pos` and re-read
   cmd 80 to pin down the pose layout and units.
3. Read the servo `pos_target` on a drive before/after that jog to decide
   radians vs counts.
4. Sniff the RS485 pair while the controller drives the arm — that settles the
   remaining servo semantics and the real baud rate in one shot.
5. If exact behaviour matters for calibration or firmware, obtain the
   controller's Python source (`UtraApiTcp`). SSH is open on port 22 but the
   credentials are not defaults.

## 8.4 Incident log (so you know what was touched)

* The controller was power-cycled once, by you, after the Uxbus TCP service
  stopped listening mid-enumeration (see
  [05 §5.3](05-controller-tcp-commands.md#53-operational-warning--connection-churn-wedges-the-service)).
* No motion command, calibration, parameter write, firmware operation or
  persistent setting was sent. The only write-shaped HTTP call was
  `POST /api/parameter {"key":"axis","value":6}`, which set the axis count to
  the value it already had.
* `POST /api/connect` sessions were opened and left to time out.
