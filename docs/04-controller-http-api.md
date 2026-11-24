# 04 — Controller HTTP / JSON API

The control box serves `ut_arm_dashboard` (Vue front-end + Flask back-end) on
port 80. Every UI action is a JSON call to `/api/...`.

## 4.1 Basics

* Base URL: `http://192.168.1.84`
* Request body: JSON, `Content-Type: application/json; charset=utf-8`
* Response: JSON. Read endpoints are declared `GET` in the bundle; most also
  answer `POST`. Write endpoints are `POST`.
* The API is **stateful**. Call `POST /api/connect` once per session; until
  then read endpoints answer `{"success": false}` or `{"ret": -3}`.

### Return codes

| `ret` | Meaning |
|---|---|
| `-4` | frame answered — **this is the normal success value** |
| `-3` | device/servo did not answer (timeout) |
| `0` | configuration/parameter operation |
| `1` | handler error; see the `error` field |

`success` is true for `-4` *and* `-3`, so check `ret`, not just `success`.

### Session

```http
POST /api/connect      {"ip":"192.168.1.84"}
POST /api/disconnect
GET  /api/checkConnect
```

Session quirks found by testing (all handled by `umbratek.http_api`):

* `connect` is idempotent while a session is open (answers `ret: -4` again),
  but answers `ret: -1` for a few seconds **after** a `disconnect` — retry with
  a ~2 s back-off.
* The app sets a session **cookie**. Sending it back makes `connect` believe a
  client is already attached and answer `-1`, so a client should not persist
  cookies between calls.
* `disconnect` often resets the TCP connection instead of replying cleanly.
  Treat a reset on that call as success.
* Pass the bare IP to `connect` (`192.168.1.84`), not `192.168.1.84:80`.

### Verified example

```console
$ curl -s -X POST http://192.168.1.84/api/connect \
       -H 'Content-Type: application/json' -d '{"ip":"192.168.1.84"}'
{"ret":-4,"success":true}

$ curl -s http://192.168.1.84/api/get_uuid
{"mac":"00:e0:4c:68:00:1a","ret":-4,"success":true}

$ curl -s http://192.168.1.84/api/get_hw_version
{"ret":-4,"success":true,"version":"0001108501  x86J1900"}
```

## 4.2 Version skew — read this before debugging

This unit's dashboard build (2022-05-27) is **newer** than its controller
firmware. Some endpoints exist as routes but call methods the controller object
does not implement:

```json
GET /api/get_joint_pos  →  {"error":"'UtraApiTcp' object has no attribute 'get_joint_pos'",
                            "ret":1,"success":true}
```

The same applies to `/api/get_tcp_pose`. Treat such responses as "not supported
by this firmware", not as a protocol error. Working alternatives are in §4.5.

## 4.3 Motion semantics

* Joint positions are **radians** (the UI converts degrees: `deg / 180 * π`).
* Cartesian poses are `[x, y, z, rx, ry, rz]`, millimetres + radians
  (the UI shows mm and converts angles with the same factor).
* `POST /api/set_state` values seen in the UI: `0` = run/normal, `3` = pause,
  `4` = stop / e-stop. The controller reports `state = 4` while the physical
  E-stop is engaged.

### Verified motion sequence

```
set_motion_en(100, 1)      # enable all six   -> able = 63
set_state(0)               # resume
set_joint_pos(pos, velo, acc)   # move IMMEDIATELY after resume
set_state(4)               # stop
set_motion_en(100, 0)      # disable
```

Verified end to end: J6 commanded +0.03 rad, measured +0.0299 rad, then
`able=0` and `ctrl_err=[0,0]` with joint feedback intact. The controller stays
healthy through a complete cycle when the order is right.

Two behavioural details that cost real time to discover:

* `set_state(0)` **must be the last call before the move**. Issuing it earlier
  (e.g. before enabling) means it is swallowed: `set_joint_pos` still returns
  `{"ret":0,"success":true}` but nothing moves.
* `set_state(0)` on its own never changes the reported `run_state` (it stays 4);
  it only takes effect around a motion command. Do not use `run_state` as a
  readiness check.

Enabling while in state 4 and then idling leaves the controller in a bad
combination where joint feedback zeroes out; if that happens, power-cycle.
* Speed/acceleration units differ per call: `velo`/`acc` for `move_line*`, and
  the joint/line presets in `/api/device_connect_conf`.

## 4.4 Groups of endpoints

| Group | Examples |
|---|---|
| Session | `connect`, `disconnect`, `checkConnect`, `closeWsClient` |
| Identity | `get_uuid`, `get_sw_version`, `get_hw_version`, `get_axis`, `getStudioVersion` |
| State | `get_motion_mode`, `get_motion_en`, `get_error_code`, `get_servo_msg`, `check_controller_run` |
| Motion | `set_state`, `set_motion_mode`, `set_motion_en`, `set_joint_pos`, `move_line`, `move_lineb`, `move_gohome`, `init_position` |
| Limits | `get/set_tcp_maxacc`, `get/set_tcp_jerk`, `get/set_joint_maxacc`, `get/set_joint_jerk` |
| TCP tool | `get/set_tcp_offset`, `get/set_tcp_load` |
| Mounting | `get/set_mount_dir`, `get/set_sensitivity` (as `collis_sens`, `teach_sens`) |
| GPIO | `get_gpio_info`, `get/set_tgpio_*` (end tool), `get/set_cgpio_*` (controller) |
| Servo tools | `select_servo`, `get_servo_info`, `set_servo_info`, `get_servos_rigster`, `set_servos_rigster`, `get_servo_version` |
| Files | `getFileContext`, `editFile`, `deleteFile`, `getGcodeList`, `runGcode`, blockly and paint endpoints |
| System | `reboot_system`, `shutdown_system`, `kill_controller`, `check_controller_run`, `getNetwork`, `setNetwork`, `get_wifi_info`, `switch_wifi` |
| Upgrade | `check_*_upgrade`, `upgrade*`, `*_local_upload`, `upgradeStatue` |
| Logging | `start_logger`, `stop_logger`, `logger_longping`, `logger_download` |

### GPIO payload shape (verified)

```json
POST /api/get_cgpio_in → {"list":[196610,3222208512,3,48.3568,0.0170,0.0058,0,...],"ret":0}
POST /api/get_cgpio_out→ {"list":[983051,196608,0,...],"ret":0}
POST /api/get_tgpio_in → {"list":[458752,196608,0,...],"ret":-3}
```

* `list[0]` responds to the 19-value layout: index 0–2 are packed
  input/output/direction words, indices 3.. are analog channels in volts
  (48.36 V on the first channel of the controller GPIO).
* `list[1]` is the second packed word; the UI extracts a single digital line
  with `value = (list[1] >> n) & 1`. [static, from the bundle]
* `ret: -3` on the end-tool GPIO means no tool is attached — this unit reports
  no end tool.

### Servo register browser

```json
POST /api/get_servos_rigster  {"ids": [1,2,3,4,5,6]}
POST /api/set_servos_rigster  {"info": {...}}
POST /api/get_servo_version   {"ids": [1,2,3,4,5,6]}
POST /api/select_servo        {"pw": "...", "id": 1}
POST /api/get_servo_info      {"pw": "...", "info_type": "enable"|"brake"|"cal_status"|"get_error"}
POST /api/set_servo_info      {"pw": "...", "info_type": "...", "value": 0}
```

`info_type` values seen in the UI: `enable`, `brake`, `cal_status`, `get_error`,
`cal_zero`, `cal_multi`, `cal_phase_seq`, `electricity_angle`.

**The `pw` field is `pw123`** (the value baked into the dashboard bundle). A
wrong password returns `{"ret": -100, "success": false}` — that is a refusal,
not a timeout, and it is easy to misread as a dead bus.

Verified with `pw123`: `select_servo` answers `ret: 0` for J1–J3 and `ret: -4`
for J4–J6, and `get_servo_info` returns real values (`enable`, `brake`,
`cal_status`, `get_error`). See
[03b-servo-register-map.md](03b-servo-register-map.md) for the per-drive status.

Note `/api/get_servo_version` returns `-` placeholders with `ret: -3` on this
firmware even when the drives are healthy; use the register endpoint instead.
The `get_servos_rigster` call walks the whole register map per drive and can
exceed a short client timeout on a cold controller.

## 4.5 Where the live state actually comes from

Two data sources exist when the controller link is up:

1. **WebSocket** `ws://192.168.1.84:13666/<random 5-6 digits>` — pushes the arm
   state object at ~10 Hz. This is the primary live channel; full schema in
   §4.5a below.
2. **Uxbus TCP 502** — request/response, gives the same numbers on demand. Use
   this if you do not want a second protocol. See
   [05-controller-tcp-commands.md](05-controller-tcp-commands.md).

## 4.5a WebSocket state stream (verified schema)

Any random path works (`ws://host:13666/123456`). One frame:

```json
{
  "joint": [[0],[0],[0],[0],[0],[0], 0,0,0, ... ],
  "pose":  [[-5.8e-14],[-191],[943.5],[1.5707963705062866],[0],[0]],
  "mt_brake": 4130299392,
  "mt_able": 0,
  "run_state": 4,
  "motion_mode": 0,
  "err_code": 10,
  "war_code": 0,
  "blockyExecInfo": {"execError":"","execStatus":"nomal","execBlockId":""},
  "gcodeStatus": "nomal",
  "webMsg": null
}
```

| field | meaning |
|---|---|
| `joint` | 6 joint values (nested `[[v]]`) followed by 26 scalars; all zero when drive feedback is unavailable |
| `pose` | TCP pose x,y,z (mm) + rx,ry,rz (rad) |
| `mt_brake` | brake bitfield — matches Uxbus cmd 34 |
| `mt_able` | motion-enable bitfield — matches cmd 33 |
| `run_state` | 0 normal, 3 pause, 4 e-stop |
| `err_code` | controller error — 10 = servo error |
| `blockyExecInfo`, `gcodeStatus` | program execution state |
| `webMsg` | out-of-band message, usually null |

When the arm link is down the server sends `{"test":"test"}` instead; the
dashboard ignores any payload containing a `test` key. Treat it the same way —
it means "no arm data", not an error.

`tools/ws_monitor.js` prints this once a second and flags the moment joint
feedback becomes non-zero.

Because `/api/get_joint_pos` and `/api/get_tcp_pose` are unavailable on this
firmware, the pose must be read from cmd 80 (TCP pose) and cmd 68/69/70
(offset/load/mount) over Uxbus.

## 4.6 Full endpoint list (144)

Generated from the dashboard bundle — every `vr("GET"|"POST", "/api/…")` call
site. `docs/api-endpoints.tsv` contains the same list.

| Endpoint | Method | Body fields |
|---|---|---|
| `/api/active_clip` | POST | `active` |
| `/api/active_vacuum` | POST | `active` |
| `/api/add_new_blocky` | POST | `filename`, `content` |
| `/api/blocky_get_run_speed` | POST | â€” |
| `/api/blocky_pause` | POST | â€” |
| `/api/blocky_play` | POST | â€” |
| `/api/blocky_reset_error` | POST | â€” |
| `/api/blocky_stop` | POST | â€” |
| `/api/change_blocky_name` | POST | `oldName`, `newName` |
| `/api/change_wifi` | POST | `ssid`, `psk`, `ip` |
| `/api/check_controller_run` | POST | â€” |
| `/api/check_controller_upgrade` | POST | `uuid`, `studio_version`, `hw_version`, `sw_version`, `debug` |
| `/api/check_gpio_upgrade` | POST | `uuid`, `gpioData`, `debug` |
| `/api/check_servos_upgrade` | POST | `uuid`, `c_hw_version`, `c_sw_version`, `servo_list`, `debug` |
| `/api/check_studio_upgrade` | POST | `uuid`, `studio_version`, `hw_version`, `sw_version`, `debug` |
| `/api/check_tool_upgrade` | POST | `uuid`, `clip`, `sucker`, `debug` |
| `/api/checkConnect` | POST | â€” |
| `/api/checkForDependController` | POST | â€” |
| `/api/clean_err` | POST | â€” |
| `/api/clip_upgrade` | POST | `uuid`, `hw_version`, `sw_version`, `debug` |
| `/api/closeWsClient` | POST | `no` |
| `/api/connect` | POST | `ip` |
| `/api/delete_blocky_xml` | POST | `filename` |
| `/api/deleteFile` | POST | `file` |
| `/api/device_connect_conf` | GET | â€” |
| `/api/device_connect_conf` | POST | â€” |
| `/api/disconnect` | POST | â€” |
| `/api/editFile` | POST | `name`, `context` |
| `/api/editFileName` | POST | `oldName`, `newName` |
| `/api/get_axis` | POST | â€” |
| `/api/get_blocky_list` | POST | â€” |
| `/api/get_blocky_xml` | POST | `filename` |
| `/api/get_cgpio_in` | POST | â€” |
| `/api/get_cgpio_out` | POST | â€” |
| `/api/get_clip_current` | POST | â€” |
| `/api/get_clip_enable` | POST | â€” |
| `/api/get_clip_error` | POST | â€” |
| `/api/get_clip_postion` | POST | â€” |
| `/api/get_clip_version` | POST | â€” |
| `/api/get_error_code` | POST | â€” |
| `/api/get_gpio_info` | POST | â€” |
| `/api/get_hw_version` | POST | â€” |
| `/api/get_joint_jerk` | POST | â€” |
| `/api/get_joint_maxacc` | POST | â€” |
| `/api/get_joint_pos` | GET | â€” |
| `/api/get_lite_version` | POST | â€” |
| `/api/get_motion_en` | POST | â€” |
| `/api/get_motion_mode` | POST | â€” |
| `/api/get_mount_dir` | POST | â€” |
| `/api/get_servo_info` | POST | `pw`, `info_type` |
| `/api/get_servo_msg` | POST | â€” |
| `/api/get_servo_version` | POST | `ids` |
| `/api/get_servos_rigster` | POST | `ids` |
| `/api/get_sw_version` | POST | â€” |
| `/api/get_tcp_jerk` | POST | â€” |
| `/api/get_tcp_load` | GET | â€” |
| `/api/get_tcp_maxacc` | POST | â€” |
| `/api/get_tcp_offset` | GET | â€” |
| `/api/get_tcp_pose` | GET | â€” |
| `/api/get_tgpio_in` | POST | â€” |
| `/api/get_tgpio_out` | POST | â€” |
| `/api/get_uuid` | POST | â€” |
| `/api/get_vacuum_enable` | POST | â€” |
| `/api/get_vacuum_version` | POST | â€” |
| `/api/get_wifi_info` | POST | â€” |
| `/api/get_wifi_status` | POST | â€” |
| `/api/getArmControllerBigVersion` | POST | `hw_version`, `sw_version` |
| `/api/getFileContext` | POST | `file` |
| `/api/getGcodeList` | POST | â€” |
| `/api/getNetwork` | POST | â€” |
| `/api/getPhotographyContext` | POST | `file` |
| `/api/getPhotographyList` | POST | â€” |
| `/api/getStudioVersion` | POST | â€” |
| `/api/gpio_upgrade` | POST | `uuid`, `gpio_type`, `hw_version`, `sw_version`, `debug` |
| `/api/gripper_unlock` | POST | â€” |
| `/api/init_position` | GET | â€” |
| `/api/init_position` | POST | â€” |
| `/api/kill_controller` | POST | `pw` |
| `/api/logger_download` | POST | â€” |
| `/api/logger_longping` | POST | â€” |
| `/api/move_gohome` | POST | `velo`, `acc` |
| `/api/move_line` | POST | `pos`, `velo`, `acc` |
| `/api/move_lineb` | POST | `pos`, `velo`, `acc`, `mvradii` |
| `/api/paint_change_name` | POST | `oldName`, `newName` |
| `/api/paint_delete_file` | POST | `filename` |
| `/api/paint_files_list` | POST | â€” |
| `/api/paint_generate_gcode` | POST | `svg` |
| `/api/paint_get_file` | POST | `filename` |
| `/api/paint_get_gcode` | POST | â€” |
| `/api/paint_parameter` | GET | â€” |
| `/api/paint_parameter` | POST | `paint_up`, `paint_down`, `init_position` |
| `/api/paint_pause` | POST | â€” |
| `/api/paint_play` | POST | â€” |
| `/api/paint_run` | POST | â€” |
| `/api/paint_save_json` | POST | `filename`, `json` |
| `/api/paint_save_svg` | POST | `filename`, `svg` |
| `/api/paint_stop` | POST | â€” |
| `/api/parameter` | GET | â€” |
| `/api/parameter` | POST | `key`, `value` |
| `/api/reboot_system` | POST | â€” |
| `/api/refresh_wire_mode` | POST | `mode` |
| `/api/refresh_wire_thread` | POST | â€” |
| `/api/runGcode` | POST | `file` |
| `/api/save_conf` | POST | â€” |
| `/api/select_servo` | POST | `pw`, `id` |
| `/api/set_blocky_xml` | POST | `filename`, `xml` |
| `/api/set_brake_en` | POST | `axis`, `en` |
| `/api/set_cgpio_digit_out` | POST | `value` |
| `/api/set_clip_postion` | POST | `postion` |
| `/api/set_joint_jerk` | POST | `value` |
| `/api/set_joint_maxacc` | POST | `value` |
| `/api/set_joint_pos` | POST | `pos`, `velo`, `acc` |
| `/api/set_motion_en` | POST | `axis`, `en` |
| `/api/set_motion_mode` | POST | `mode` |
| `/api/set_mount_dir` | POST | `slope`, `rotation` |
| `/api/set_servo_info` | POST | `pw`, `info_type`, `value` |
| `/api/set_servos_rigster` | POST | `info` |
| `/api/set_state` | POST | `state` |
| `/api/set_sucker_able` | POST | `able` |
| `/api/set_tcp_jerk` | POST | `value` |
| `/api/set_tcp_load` | POST | `weight`, `array` |
| `/api/set_tcp_maxacc` | POST | `value` |
| `/api/set_tcp_offset` | POST | `array` |
| `/api/set_tgpio_digit_out` | POST | `value` |
| `/api/setNetwork` | POST | `ip`, `gateway`, `brd` |
| `/api/shell_download` | POST | â€” |
| `/api/shell_upgrade` | POST | â€” |
| `/api/shutdown_system` | POST | â€” |
| `/api/sleep_instruction` | POST | `sleep` |
| `/api/start_logger` | POST | â€” |
| `/api/stop_download_firmware` | POST | â€” |
| `/api/stop_logger` | POST | â€” |
| `/api/sucker_upgrade` | POST | `uuid`, `hw_version`, `sw_version`, `debug` |
| `/api/switch_wifi` | POST | `isOpen` |
| `/api/updateParam` | POST | `hw_version` |
| `/api/upgrade` | POST | `uuid`, `studio_version`, `hw_version`, `sw_version`, `debug` |
| `/api/upgradeArmController` | POST | `uuid`, `studio_version`, `hw_version`, `sw_version`, `debug` |
| `/api/upgradeGpio` | POST | `uuid`, `c_hw_version`, `c_sw_version`, `e_hw_version`, `e_sw_version` |
| `/api/upgradeServo` | POST | `uuid`, `c_hw_version`, `c_sw_version`, `servo_list`, `debug` |
| `/api/upgradeStatue` | POST | â€” |
| `/api/upload_blockly_python` | POST | `python` |
| `/api/wirelessConnect` | POST | `ip` |
| `/api/wirelessDisconnect` | POST | â€” |
| `/api/wirelessStatus` | POST | â€” |
docs/api-endpoints.tsv contains the same list.

| Endpoint | Method | Body fields |
|---|---|---|
| `/api/active_clip` | POST | `active` |
| `/api/active_vacuum` | POST | `active` |
| `/api/add_new_blocky` | POST | `filename`, `content` |
| `/api/blocky_get_run_speed` | POST | — |
| `/api/blocky_pause` | POST | — |
| `/api/blocky_play` | POST | — |
| `/api/blocky_reset_error` | POST | — |
| `/api/blocky_stop` | POST | — |
| `/api/change_blocky_name` | POST | `oldName`, `newName` |
| `/api/change_wifi` | POST | `ssid`, `psk`, `ip` |
| `/api/check_controller_run` | POST | — |
| `/api/check_controller_upgrade` | POST | `uuid`, `studio_version`, `hw_version`, `sw_version`, `debug` |
| `/api/check_gpio_upgrade` | POST | `uuid`, `gpioData`, `debug` |
| `/api/check_servos_upgrade` | POST | `uuid`, `c_hw_version`, `c_sw_version`, `servo_list`, `debug` |
| `/api/check_studio_upgrade` | POST | `uuid`, `studio_version`, `hw_version`, `sw_version`, `debug` |
| `/api/check_tool_upgrade` | POST | `uuid`, `clip`, `sucker`, `debug` |
| `/api/checkConnect` | POST | — |
| `/api/checkForDependController` | POST | — |
| `/api/clean_err` | POST | — |
| `/api/clip_upgrade` | POST | `uuid`, `hw_version`, `sw_version`, `debug` |
| `/api/closeWsClient` | POST | `no` |
| `/api/connect` | POST | `ip` |
| `/api/delete_blocky_xml` | POST | `filename` |
| `/api/deleteFile` | POST | `file` |
| `/api/device_connect_conf` | GET | — |
| `/api/device_connect_conf` | POST | — |
| `/api/disconnect` | POST | — |
| `/api/editFile` | POST | `name`, `context` |
| `/api/editFileName` | POST | `oldName`, `newName` |
| `/api/get_axis` | POST | — |
| `/api/get_blocky_list` | POST | — |
| `/api/get_blocky_xml` | POST | `filename` |
| `/api/get_cgpio_in` | POST | — |
| `/api/get_cgpio_out` | POST | — |
| `/api/get_clip_current` | POST | — |
| `/api/get_clip_enable` | POST | — |
| `/api/get_clip_error` | POST | — |
| `/api/get_clip_postion` | POST | — |
| `/api/get_clip_version` | POST | — |
| `/api/get_error_code` | POST | — |
| `/api/get_gpio_info` | POST | — |
| `/api/get_hw_version` | POST | — |
| `/api/get_joint_jerk` | POST | — |
| `/api/get_joint_maxacc` | POST | — |
| `/api/get_joint_pos` | GET | — |
| `/api/get_lite_version` | POST | — |
| `/api/get_motion_en` | POST | — |
| `/api/get_motion_mode` | POST | — |
| `/api/get_mount_dir` | POST | — |
| `/api/get_servo_info` | POST | `pw`, `info_type` |
| `/api/get_servo_msg` | POST | — |
| `/api/get_servo_version` | POST | `ids` |
| `/api/get_servos_rigster` | POST | `ids` |
| `/api/get_sw_version` | POST | — |
| `/api/get_tcp_jerk` | POST | — |
| `/api/get_tcp_load` | GET | — |
| `/api/get_tcp_maxacc` | POST | — |
| `/api/get_tcp_offset` | GET | — |
| `/api/get_tcp_pose` | GET | — |
| `/api/get_tgpio_in` | POST | — |
| `/api/get_tgpio_out` | POST | — |
| `/api/get_uuid` | POST | — |
| `/api/get_vacuum_enable` | POST | — |
| `/api/get_vacuum_version` | POST | — |
| `/api/get_wifi_info` | POST | — |
| `/api/get_wifi_status` | POST | — |
| `/api/getArmControllerBigVersion` | POST | `hw_version`, `sw_version` |
| `/api/getFileContext` | POST | `file` |
| `/api/getGcodeList` | POST | — |
| `/api/getNetwork` | POST | — |
| `/api/getPhotographyContext` | POST | `file` |
| `/api/getPhotographyList` | POST | — |
| `/api/getStudioVersion` | POST | — |
| `/api/gpio_upgrade` | POST | `uuid`, `gpio_type`, `hw_version`, `sw_version`, `debug` |
| `/api/gripper_unlock` | POST | — |
| `/api/init_position` | GET | — |
| `/api/init_position` | POST | — |
| `/api/kill_controller` | POST | `pw` |
| `/api/logger_download` | POST | — |
| `/api/logger_longping` | POST | — |
| `/api/move_gohome` | POST | `velo`, `acc` |
| `/api/move_line` | POST | `pos`, `velo`, `acc` |
| `/api/move_lineb` | POST | `pos`, `velo`, `acc`, `mvradii` |
| `/api/paint_change_name` | POST | `oldName`, `newName` |
| `/api/paint_delete_file` | POST | `filename` |
| `/api/paint_files_list` | POST | — |
| `/api/paint_generate_gcode` | POST | `svg` |
| `/api/paint_get_file` | POST | `filename` |
| `/api/paint_get_gcode` | POST | — |
| `/api/paint_parameter` | GET | — |
| `/api/paint_parameter` | POST | `paint_up`, `paint_down`, `init_position` |
| `/api/paint_pause` | POST | — |
| `/api/paint_play` | POST | — |
| `/api/paint_run` | POST | — |
| `/api/paint_save_json` | POST | `filename`, `json` |
| `/api/paint_save_svg` | POST | `filename`, `svg` |
| `/api/paint_stop` | POST | — |
| `/api/parameter` | GET | — |
| `/api/parameter` | POST | `key`, `value` |
| `/api/reboot_system` | POST | — |
| `/api/refresh_wire_mode` | POST | `mode` |
| `/api/refresh_wire_thread` | POST | — |
| `/api/runGcode` | POST | `file` |
| `/api/save_conf` | POST | — |
| `/api/select_servo` | POST | `pw`, `id` |
| `/api/set_blocky_xml` | POST | `filename`, `xml` |
| `/api/set_brake_en` | POST | `axis`, `en` |
| `/api/set_cgpio_digit_out` | POST | `value` |
| `/api/set_clip_postion` | POST | `postion` |
| `/api/set_joint_jerk` | POST | `value` |
| `/api/set_joint_maxacc` | POST | `value` |
| `/api/set_joint_pos` | POST | `pos`, `velo`, `acc` |
| `/api/set_motion_en` | POST | `axis`, `en` |
| `/api/set_motion_mode` | POST | `mode` |
| `/api/set_mount_dir` | POST | `slope`, `rotation` |
| `/api/set_servo_info` | POST | `pw`, `info_type`, `value` |
| `/api/set_servos_rigster` | POST | `info` |
| `/api/set_state` | POST | `state` |
| `/api/set_sucker_able` | POST | `able` |
| `/api/set_tcp_jerk` | POST | `value` |
| `/api/set_tcp_load` | POST | `weight`, `array` |
| `/api/set_tcp_maxacc` | POST | `value` |
| `/api/set_tcp_offset` | POST | `array` |
| `/api/set_tgpio_digit_out` | POST | `value` |
| `/api/setNetwork` | POST | `ip`, `gateway`, `brd` |
| `/api/shell_download` | POST | — |
| `/api/shell_upgrade` | POST | — |
| `/api/shutdown_system` | POST | — |
| `/api/sleep_instruction` | POST | `sleep` |
| `/api/start_logger` | POST | — |
| `/api/stop_download_firmware` | POST | — |
| `/api/stop_logger` | POST | — |
| `/api/sucker_upgrade` | POST | `uuid`, `hw_version`, `sw_version`, `debug` |
| `/api/switch_wifi` | POST | `isOpen` |
| `/api/updateParam` | POST | `hw_version` |
| `/api/upgrade` | POST | `uuid`, `studio_version`, `hw_version`, `sw_version`, `debug` |
| `/api/upgradeArmController` | POST | `uuid`, `studio_version`, `hw_version`, `sw_version`, `debug` |
| `/api/upgradeGpio` | POST | `uuid`, `c_hw_version`, `c_sw_version`, `e_hw_version`, `e_sw_version` |
| `/api/upgradeServo` | POST | `uuid`, `c_hw_version`, `c_sw_version`, `servo_list`, `debug` |
| `/api/upgradeStatue` | POST | — |
| `/api/upload_blockly_python` | POST | `python` |
| `/api/wirelessConnect` | POST | `ip` |
| `/api/wirelessDisconnect` | POST | — |
| `/api/wirelessStatus` | POST | — |
