# 11 — Endpoint matrix (Phase 1)

Goal: replace "144 endpoints exist in the bundle" with **"this is what this
firmware actually supports"** — one row per endpoint, a status, and the
parameters it needs.

## Method

The endpoint list is extracted statically from the dashboard bundle
(`dashboard/app.pretty.js`) by `tools/build_endpoint_matrix.js`: every
`vr("GET"|"POST", "/api/…")` call site, de-duplicated, with the parameter names
read from the request body at the call site.

Status is filled in by `tools/phase1_probe.py`, which probes **only** endpoints
on an explicit read-only allow-list.

## Safety classification

A blind sweep of all 144 endpoints would call `reboot_system`,
`shutdown_system`, `kill_controller`, `deleteFile`, `runGcode`, `set_joint_pos`
and `upgrade*`. The probe therefore splits them:

| class | probed | examples |
|---|---|---|
| **read-only** | yes | `get_*`, `check*`, `parameter` (GET), `paint_parameter` (GET), `getGcodeList`, `get_blocky_list`, `upgradeStatue` |
| **write / motion / upgrade / delete** | **no** | `set_*`, `move_*`, `runGcode`, `reboot_system`, `delete*`, `*_upgrade`, `upload_*`, `blocky_play` |

`device_connect_conf` is GET-only in the probe: **POST replaces the stored
config** (this bit us twice during development — see `docs/08`).

## Feature breakdown

| feature | endpoints |
|---|---|
| motion | 29 |
| servo / tool | 19 |
| upgrade | 17 |
| other | 15 |
| network | 14 |
| paint | 14 |
| blocky | 11 |
| system | 8 |
| io | 7 |
| files / gcode | 6 |
| control | 2 |
| photography | 2 |
| **total** | **144** |

## How to fill in the statuses

```bash
python tools/phase1_probe.py
```

Writes:

* `backups/state-snapshot.json` — uuid, versions, per-drive telemetry, parameter
  store, mount//tcp offsets, init position, config (GET), network
* `phase1-endpoints.json` — per-endpoint `http`, `ret`, `success`, `keys`,
  `excerpt`

Then replace `pending` in the table below with one of:

| status | meaning |
|---|---|
| `ok` | `success: true` with data |
| `needs param` | answered with a `KeyError`/`'<param>'` error — route exists, body required |
| `405` | method not allowed — route exists for the other verb |
| `not impl` | handler raised `'UtraApiTcp' object has no attribute …` — route exists, firmware lacks it |
| `404` | route absent in this build |

## Matrix

| feature | endpoint | method | params | status |
|---|---|---|---|---|
| blocky | `/api/add_new_blocky` | POST | filename, content | pending |
| blocky | `/api/blocky_get_run_speed` | POST | — | pending |
| blocky | `/api/blocky_pause` | POST | — | pending |
| blocky | `/api/blocky_play` | POST | — | pending |
| blocky | `/api/blocky_reset_error` | POST | — | pending |
| blocky | `/api/blocky_stop` | POST | — | pending |
| blocky | `/api/change_blocky_name` | POST | oldName, newName | pending |
| blocky | `/api/delete_blocky_xml` | POST | filename | pending |
| blocky | `/api/get_blocky_list` | POST | — | pending |
| blocky | `/api/get_blocky_xml` | POST | filename | pending |
| blocky | `/api/set_blocky_xml` | POST | filename, xml | pending |
| control | `/api/check_controller_run` | POST | — | pending |
| control | `/api/checkForDependController` | POST | — | pending |
| files/gcode | `/api/deleteFile` | POST | file | pending |
| files/gcode | `/api/editFile` | POST | name, context | pending |
| files/gcode | `/api/editFileName` | POST | oldName, newName | pending |
| files/gcode | `/api/getFileContext` | POST | file | pending |
| files/gcode | `/api/getGcodeList` | POST | — | pending |
| files/gcode | `/api/runGcode` | POST | file | pending |
| io | `/api/get_cgpio_in` | POST | — | pending |
| io | `/api/get_cgpio_out` | POST | — | pending |
| io | `/api/get_gpio_info` | POST | — | pending |
| io | `/api/get_tgpio_in` | POST | — | pending |
| io | `/api/get_tgpio_out` | POST | — | pending |
| io | `/api/set_cgpio_digit_out` | POST | value | pending |
| io | `/api/set_tgpio_digit_out` | POST | value | pending |
| motion | `/api/get_joint_jerk` | POST | — | pending |
| motion | `/api/get_joint_maxacc` | POST | — | pending |
| motion | `/api/get_joint_pos` | GET | — | pending |
| motion | `/api/get_motion_en` | POST | — | pending |
| motion | `/api/get_motion_mode` | POST | — | pending |
| motion | `/api/get_mount_dir` | POST | — | pending |
| motion | `/api/get_tcp_jerk` | POST | — | pending |
| motion | `/api/get_tcp_load` | GET | — | pending |
| motion | `/api/get_tcp_maxacc` | POST | — | pending |
| motion | `/api/get_tcp_offset` | GET | — | pending |
| motion | `/api/get_tcp_pose` | GET | — | pending |
| motion | `/api/init_position` | GET | — | pending |
| motion | `/api/init_position` | POST | — | pending |
| motion | `/api/move_gohome` | POST | velo, acc | pending |
| motion | `/api/move_line` | POST | pos, velo, acc | pending |
| motion | `/api/move_lineb` | POST | pos, velo, acc, mvradii | pending |
| motion | `/api/parameter` | GET | — | pending |
| motion | `/api/parameter` | POST | key, value | pending |
| motion | `/api/set_joint_jerk` | POST | value | pending |
| motion | `/api/set_joint_maxacc` | POST | value | pending |
| motion | `/api/set_joint_pos` | POST | pos, velo, acc | pending |
| motion | `/api/set_motion_en` | POST | axis, en | pending |
| motion | `/api/set_motion_mode` | POST | mode | pending |
| motion | `/api/set_mount_dir` | POST | slope, rotation | pending |
| motion | `/api/set_state` | POST | state | pending |
| motion | `/api/set_tcp_jerk` | POST | value | pending |
| motion | `/api/set_tcp_load` | POST | weight, array | pending |
| motion | `/api/set_tcp_maxacc` | POST | value | pending |
| motion | `/api/set_tcp_offset` | POST | array | pending |
| network | `/api/change_wifi` | POST | ssid, psk, ip | pending |
| network | `/api/checkConnect` | POST | — | pending |
| network | `/api/connect` | POST | ip | pending |
| network | `/api/device_connect_conf` | GET | — | pending |
| network | `/api/device_connect_conf` | POST | — | pending |
| network | `/api/disconnect` | POST | — | pending |
| network | `/api/get_wifi_info` | POST | — | pending |
| network | `/api/get_wifi_status` | POST | — | pending |
| network | `/api/getNetwork` | POST | — | pending |
| network | `/api/setNetwork` | POST | ip, gateway, brd | pending |
| network | `/api/switch_wifi` | POST | isOpen | pending |
| network | `/api/wirelessConnect` | POST | ip | pending |
| network | `/api/wirelessDisconnect` | POST | — | pending |
| network | `/api/wirelessStatus` | POST | — | pending |
| other | `/api/clean_err` | POST | — | pending |
| other | `/api/closeWsClient` | POST | no | pending |
| other | `/api/get_axis` | POST | — | pending |
| other | `/api/get_error_code` | POST | — | pending |
| other | `/api/get_hw_version` | POST | — | pending |
| other | `/api/get_lite_version` | POST | — | pending |
| other | `/api/get_sw_version` | POST | — | pending |
| other | `/api/get_uuid` | POST | — | pending |
| other | `/api/getArmControllerBigVersion` | POST | hw_version, sw_version | pending |
| other | `/api/getStudioVersion` | POST | — | pending |
| other | `/api/refresh_wire_mode` | POST | mode | pending |
| other | `/api/refresh_wire_thread` | POST | — | pending |
| other | `/api/set_brake_en` | POST | axis, en | pending |
| other | `/api/updateParam` | POST | hw_version | pending |
| other | `/api/upload_blockly_python` | POST | python | pending |
| paint | `/api/paint_change_name` | POST | oldName, newName | pending |
| paint | `/api/paint_delete_file` | POST | filename | pending |
| paint | `/api/paint_files_list` | POST | — | pending |
| paint | `/api/paint_generate_gcode` | POST | svg | pending |
| paint | `/api/paint_get_file` | POST | filename | pending |
| paint | `/api/paint_get_gcode` | POST | — | pending |
| paint | `/api/paint_parameter` | GET | — | pending |
| paint | `/api/paint_parameter` | POST | paint_up, paint_down, init_position | pending |
| paint | `/api/paint_pause` | POST | — | pending |
| paint | `/api/paint_play` | POST | — | pending |
| paint | `/api/paint_run` | POST | — | pending |
| paint | `/api/paint_save_json` | POST | filename, json | pending |
| paint | `/api/paint_save_svg` | POST | filename, svg | pending |
| paint | `/api/paint_stop` | POST | — | pending |
| photography | `/api/getPhotographyContext` | POST | file | pending |
| photography | `/api/getPhotographyList` | POST | — | pending |
| servo/tool | `/api/active_clip` | POST | active | pending |
| servo/tool | `/api/active_vacuum` | POST | active | pending |
| servo/tool | `/api/get_clip_current` | POST | — | pending |
| servo/tool | `/api/get_clip_enable` | POST | — | pending |
| servo/tool | `/api/get_clip_error` | POST | — | pending |
| servo/tool | `/api/get_clip_postion` | POST | — | pending |
| servo/tool | `/api/get_clip_version` | POST | — | pending |
| servo/tool | `/api/get_servo_info` | POST | pw, info_type | pending |
| servo/tool | `/api/get_servo_msg` | POST | — | pending |
| servo/tool | `/api/get_servo_version` | POST | ids | pending |
| servo/tool | `/api/get_servos_rigster` | POST | ids | pending |
| servo/tool | `/api/get_vacuum_enable` | POST | — | pending |
| servo/tool | `/api/get_vacuum_version` | POST | — | pending |
| servo/tool | `/api/gripper_unlock` | POST | — | pending |
| servo/tool | `/api/select_servo` | POST | pw, id | pending |
| servo/tool | `/api/set_clip_postion` | POST | postion | pending |
| servo/tool | `/api/set_servo_info` | POST | pw, info_type, value | pending |
| servo/tool | `/api/set_servos_rigster` | POST | info | pending |
| servo/tool | `/api/set_sucker_able` | POST | able | pending |
| system | `/api/kill_controller` | POST | pw | pending |
| system | `/api/logger_longping` | POST | — | pending |
| system | `/api/reboot_system` | POST | — | pending |
| system | `/api/save_conf` | POST | — | pending |
| system | `/api/shutdown_system` | POST | — | pending |
| system | `/api/sleep_instruction` | POST | sleep | pending |
| system | `/api/start_logger` | POST | — | pending |
| system | `/api/stop_logger` | POST | — | pending |
| upgrade | `/api/check_controller_upgrade` | POST | uuid, studio_version, hw_version, sw_version, debug | pending |
| upgrade | `/api/check_gpio_upgrade` | POST | uuid, gpioData, debug | pending |
| upgrade | `/api/check_servos_upgrade` | POST | uuid, c_hw_version, c_sw_version, servo_list, debug | pending |
| upgrade | `/api/check_studio_upgrade` | POST | uuid, studio_version, hw_version, sw_version, debug | pending |
| upgrade | `/api/check_tool_upgrade` | POST | uuid, clip, sucker, debug | pending |
| upgrade | `/api/clip_upgrade` | POST | uuid, hw_version, sw_version, debug | pending |
| upgrade | `/api/gpio_upgrade` | POST | uuid, gpio_type, hw_version, sw_version, debug | pending |
| upgrade | `/api/logger_download` | POST | — | pending |
| upgrade | `/api/shell_download` | POST | — | pending |
| upgrade | `/api/shell_upgrade` | POST | — | pending |
| upgrade | `/api/stop_download_firmware` | POST | — | pending |
| upgrade | `/api/sucker_upgrade` | POST | uuid, hw_version, sw_version, debug | pending |
| upgrade | `/api/upgrade` | POST | uuid, studio_version, hw_version, sw_version, debug | pending |
| upgrade | `/api/upgradeArmController` | POST | uuid, studio_version, hw_version, sw_version, debug | pending |
| upgrade | `/api/upgradeGpio` | POST | uuid, c_hw_version, c_sw_version, e_hw_version, e_sw_version | pending |
| upgrade | `/api/upgradeServo` | POST | uuid, c_hw_version, c_sw_version, servo_list, debug | pending |
| upgrade | `/api/upgradeStatue` | POST | — | pending |
