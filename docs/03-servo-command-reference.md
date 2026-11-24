# 03 — Servo-drive command reference (ADRA drives)

The command set implemented by the joint servo drives. Taken from the
descriptor table and the call sites in the vendor app
(`asar/dist/electron/main.js`, beautified as `main.pretty.js`).

The descriptor table has 70 entries; 62 distinct command numbers are actually
called by the app (77 read/write operations). `docs/servo-commands.tsv` is the
operation-level list.

Two directions per command:

* **read** — `rw = 0`, request carries `R.tx` argument bytes, reply carries
  `R.rx` bytes.
* **write** — `rw = 1`, request carries `W.tx` bytes, reply carries `W.rx`
  bytes (usually 0, i.e. a bare acknowledgement).

`len` in the frame is always `payload + 1`.

**Encoding:** floats are IEEE-754 **big-endian float32**; multi-byte integers
are big-endian. Single-byte values are unsigned or signed int8 as noted.

## 3.1 Identity

| cmd | Operation | Read tx/rx | Write tx/rx | Encoding |
|---|---|---|---|---|
| 1 | `get_uuid` | 0 / 12 | — | ASCII, 12 bytes |
| 2 | `get_sw_version` | 0 / 12 | — | ASCII |
| 3 | `get_hw_version` | 0 / 12 | — | ASCII |
| 4 | `get_multi_version` | 0 / 12 | — | 12 bytes; app renders it as a 12-digit decimal string |

Verified shape against the controller's bridge; per-drive ASCII values could
not be read while the E-stop was engaged.

## 3.2 Communication / persistent configuration

| cmd | Operation | Read tx/rx | Write tx/rx | Notes |
|---|---|---|---|---|
| 5 | `mech_ratio` | 0 / 4 | 4 / 0 | float32 gear ratio |
| 8 | `set_com_id` | — | 1 / 0 | new bus id, 1 byte |
| 9 | `set_com_baud` | — | 4 / 0 | new baud, int32 BE |
| 121 | `debug_mode` | 0 / 1 | 1 / 0 | uint8 |
| 122 | `into_boot` | — | 1 / 0 | magic byte `0xAA` → bootloader |
| 123 | `change_id` / `change_baud` / `mult_into_boot` | — | 1 / 0 | magic bytes, see §3.7 |

`set_com_id` / `set_com_baud` change the drive's persistent address/baud — do
not use them casually; you will lose the device until you re-scan.

## 3.3 Motion control

| cmd | Operation | Read tx/rx | Write tx/rx | Encoding |
|---|---|---|---|---|
| 32 | `motion_mode` | 0 / 1 | 1 / 0 | uint8; `5` = position mode (the app uses 5 when probing) |
| 33 | `motion_enable` | 0 / 1 | 1 / 0 | uint8, 1 = servo enabled |
| 34 | `brake_enable` | 0 / 1 | 1 / 0 | uint8, 1 = brake released/enabled |
| 48 | `pos_target` | 0 / 4 | 4 / 0 | float32, radians *(inferred from the app's degree↔radian conversions)* |
| 64 | `vel_target` | 0 / 4 | 4 / 0 | float32 |
| 80 | `tau_target` | 0 / 4 | 4 / 0 | float32 |

## 3.4 Position loop

| cmd | Operation | Read tx/rx | Write tx/rx | Encoding |
|---|---|---|---|---|
| 49 | *(reserved)* | 0 / 4 | — | read-only float/int32 |
| 50 | `pos_limit_max` | 0 / 4 | 4 / 0 | float32 |
| 51 | `pos_limit_min` | 0 / 4 | 4 / 0 | float32 |
| 52 | `pos_limit_diff` | 0 / 4 | 4 / 0 | float32 |
| 53 | `pos_pidp` | 0 / 4 | 4 / 0 | float32 (P gain) |
| 54 | `pos_smooth_cyc` | 0 / 1 | 1 / 0 | uint8 smoothing cycles |
| 57 | `pos_adrc_param` | 1 / 4 | 5 / 0 | 1 byte index + float32 value (see §3.5) |
| 63 | `pos_cal_zero` | — | 1 / 0 | magic byte: current position becomes zero |

## 3.5 Velocity and torque loops

Same structure as the position loop:

| cmd | Operation | Read tx/rx | Write tx/rx |
|---|---|---|---|
| 65 | *(reserved)* | 0 / 4 | — |
| 66 | `vel_limit_max` | 0 / 4 | 4 / 0 |
| 67 | `vel_limit_min` | 0 / 4 | 4 / 0 |
| 68 | `vel_limit_diff` | 0 / 4 | 4 / 0 |
| 69 | `vel_pidp` | 0 / 4 | 4 / 0 |
| 70 | `vel_pidi` | 0 / 4 | 4 / 0 |
| 71 | `vel_smooth_cyc` | 0 / 1 | 1 / 0 |
| 73 | `vel_adrc_param` | 1 / 4 | 5 / 0 |
| 81 | *(reserved)* | 0 / 4 | — |
| 82 | `tau_limit_max` | 0 / 4 | 4 / 0 |
| 83 | `tau_limit_min` | 0 / 4 | 4 / 0 |
| 84 | `tau_limit_diff` | 0 / 4 | 4 / 0 |
| 85 | `tau_pidp` | 0 / 4 | 4 / 0 |
| 86 | `tau_pidi` | 0 / 4 | 4 / 0 |
| 87 | `tau_smooth_cyc` | 0 / 1 | 1 / 0 |
| 89 | `tau_adrc_param` | 1 / 4 | 5 / 0 |

**ADRC parameter block** (commands 57 / 73 / 89): a 1-byte parameter index
followed by a float32. Reading sends `[index]` (1 byte) and gets 4 bytes back;
writing sends `[index, float32]` (5 bytes).

## 3.6 Limits and telemetry

| cmd | Operation | Read tx/rx | Write tx/rx | Encoding |
|---|---|---|---|---|
| 24 | `temp_limit` | 0 / 2 | 2 / 0 | two int16 (warning, trip) — *inferred from the 2-byte width* |
| 25 | `volt_limit` | 0 / 2 | 2 / 0 | two int16 |
| 26 | `curr_limit` | 0 / 4 | 4 / 0 | float32 |
| 31 | `brake_pwm` | 0 / 1 | 1 / 0 | uint8 |
| 40 | `temp_driver` | 0 / 4 | — | float32, °C |
| 41 | `temp_motor` | 0 / 4 | — | float32, °C |
| 42 | `bus_volt` | 0 / 4 | — | float32, V |
| 43 | `bus_curr` | 0 / 4 | — | float32, A |
| 44 | `multi_volt` | 0 / 4 | — | float32, V (multi-turn backup cell) |
| 47 | `error_code` | 0 / 1 | — | int8, see §3.8 |
| 106 | `spvt_current` | 2 / 13 | — | see §3.9 |
| 112 | `cal_status` | 0 / 61 | — | see §3.9 |

The vendor's `get_state` handler bundles 40/41/42/43/44 into one "health" call.

## 3.7 Calibration, boot and firmware

| cmd | Operation | Write tx/rx | Notes |
|---|---|---|---|
| 12 | `reset_err` | 1 / 0 | magic byte |
| 13 | `restart_driver` | 1 / 0 | magic byte |
| 14 | `erase_parm` | 1 / 0 | magic byte — wipes stored parameters |
| 15 | `saved_parm` | 1 / 0 | magic byte — commit parameters to flash |
| 113 | `cal_phase_seq` | 1 / 0 | phase-sequence calibration |
| 114 | `cal_linear_svpwm` | 1 / 0 | encoder linearity |
| 115 | `cal_fusion` | 1 / 0 | fusion calibration |
| 116 | `cal_mech_zero` / `cal_electrical_angle` | 1 / 0 | mechanical zero / electrical angle |
| 117 | `cal_multi` | 1 / 0 | multi-turn encoder |
| 122 | `into_boot` | 1 / 0 | payload `0xAA` |
| 123 | `change_id`, `change_baud`, `mult_into_boot` | 1 / 0 | payload `0xAA`, `0xAB` |
| 126 | `fw_start_motor` | 5 / 1 | `[0x00, int32BE file_size]` |
| 127 | `fw_chunk / fw_end_motor` | 7 / 1 or 1 / 1 | chunk: `[seq, 6 bytes]`; end: `[0x00]` |
| 124 | `fw_start_mult` | 5 / 1 | multi-turn encoder firmware |
| 125 | `fw_chunk / fw_end_mult` | 7 / 1 or 1 / 1 | multi-turn encoder firmware |

"Magic byte" means the app sends the command number itself (or a derived
value) as a 1-byte payload, e.g. `reset_err` sends `[12]`, `saved_parm` sends
`[15]`, `pos_cal_zero` sends `[63]`.

### Firmware upload sequence (from `update_firmware_motor`)

1. `into_boot` (cmd 122, payload `0xAA`) — drive reboots into its bootloader.
2. Wait ~1 s; re-establish the link **at 921600 baud** (the bootloader's rate)
   or run `connect_device` for Ethernet transports.
3. Start: cmd 126, payload `[0x00] + int32BE(size)`; expect a 1-byte ack.
4. For each 6-byte chunk of the file: cmd 127, payload `[seq] + chunk`
   (`seq` runs 1..255 and wraps back to 1); expect a 1-byte ack. Abort on `-3`.
5. Finish: cmd 127, payload `[0x00]`, up to 10 retries.

For the multi-turn encoder board use cmd 124/125 with `mult_into_boot` (cmd 123,
payload `0xAB`) instead.

## 3.8 Error codes (cmd 47)

| Code | Meaning |
|---|---|
| 0 | No error |
| 1 | Flash storage error |
| 2 | Pre-driver communication error |
| 3 | Multi-turn encoder communication error |
| 4 | Three-phase current sampling error |
| 5 | Storage communication error |
| 6 | Storage data error |
| 7 | Battery voltage too low |
| 8 | Encoder position abnormal |
| 9 | Encoder error |
| 11 | Calibration electrical-angle data abnormal |
| 12 | Calibration linearity data abnormal |
| 13 | Multi-turn calibration data abnormal (plug in battery, recalibrate) |
| 15 | Magnetic-encoder calibration data abnormal |
| 21 | Pre-drive alarm |
| 22 | Multi-turn encoder count abnormal |
| 23 | Temperature abnormal |
| 24 | Bus voltage abnormal |
| 25 | Motor phase A abnormal |
| 26 | Motor phase B abnormal |
| 27 | Motor phase C abnormal |
| 31 | Position following error alarm |
| 32 | Speed exceeds limit threshold |
| 33 | Power exceeds limit threshold |
| 34 | Commanded position exceeds limit threshold |
| 35 | Commanded speed exceeds limit threshold |
| 36 | Commanded current exceeds limit threshold |
| 37 | Current position exceeds limit threshold |
| 40 | `ADDR` |
| 41 | `VALUE_OVER` |

## 3.9 Composite replies

**cmd 106 `spvt_current`** — request 2 bytes `[axis, mode]` (the app passes
`(4, 4)`), reply 13 bytes:

```
int8   status (0 = ok)
float  position
float  velocity
float  torque
```

**cmd 112 `cal_status`** — reply 61 bytes:

```
int8   status        (0 = done, 1 = busy, -1 = failed)
float  × 15          calibration coefficients / intermediate values
```

The app polls `cal_status` once per second after starting a calibration and
stops when status leaves 1.

## 3.10 Reading the table programmatically

```python
from umbratek.servo import COMMANDS, ERROR_CODES
for c in sorted(COMMANDS.values(), key=lambda c: c.cmd):
    print(c.describe())
```

`docs/servo-commands.tsv` has the same data in tabular form.
