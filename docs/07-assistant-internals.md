# 07 — Inside Umbratek Assistant (the Electron app)

`C:\Users\jack\Downloads\umbratek_assistant` is a stock **electron-vue**
application:

```
Umbratek_Assistant.exe      Electron 11-era shell
resources/app.asar          34.5 MB bundle
  ├─ package.json           name "umbratek_assistant", version 0.1.6
  │                         author "huangsheping <289966969@qq.com>"
  └─ dist/electron/
       ├─ main.js           175 KB  ← all serial/socket logic lives here
       ├─ renderer.js       1.2 MB  ← the Vue UI
       └─ index.html
  └─ node_modules/          serialport 9.x, element-ui, apexcharts, vue 2 …
```

It is **not** a robot-arm controller. It is a **servo-drive service tool**: PID
and ADRC tuning, limits, brake configuration, encoder calibration, firmware
flashing and a live monitor, addressed to individual ADRA drives.

## 7.1 Transports it implements

| UI "socket type" | Class in `main.js` | Endpoint | Used for |
|---|---|---|---|
| USB | `O` | `serialport` at `baudRate` from config, 8N1, `autoOpen:false` | direct USB to a drive or to the STM32 CDC bridge (VID `0483`) |
| EtherNet + TCP | `U` | `net.Socket` → `host:6001` | Uxbus over TCP |
| EtherNet + UDP | `P` | `dgram` → `host:5001` | Uxbus over UDP |
| "EtherNet" config console | `Kt` | raw TCP, user-supplied `host:port` | ASCII `#`-commands (WiFi/network setup) |
| Firmware check | — | HTTP `POST http://upgrade.umbratek.com:8069/v1/get_servo_upgrade` | fetches firmware URL + MD5 |

On this unit only the *controller's* own services exist; ports 6001/5001/8069
are closed. The app's Ethernet path targets a controller firmware generation
that exposed Uxbus directly.

## 7.2 Config file

`%USERPROFILE%\.adra\device_connect.json` — created on first launch:

```json
{"socket_type":"USB","bus_type":"RS485","id":"1","port":"COM5","baud":"921600","ip":""}
```

`bus_type` selects the protocol family: `RS485` → the `master/slave` frame
variant, `CAN` → a different `head/id` variant (implemented in the same bundle,
not relevant to this robot).

## 7.3 The `#`-command console

A plain-text line protocol on the Ethernet config port (the UI builds these
strings verbatim):

| Command | Effect |
|---|---|
| `# HELP` | list commands |
| `# STATUS` | report current network settings |
| `# RS485 <baud>` | set the servo-bus baud rate (UI default `5000000`) |
| `# NETIP <ip>` | set controller IP |
| `# NETSUB <mask>` | set subnet mask |
| `# NETGAT <gw>` | set gateway |
| `# SAVE` | persist settings |
| `# RESET` | reboot |
| `# INTO-USB-PM` | drop the USB CDC port into "PM"/bootloader mode |

`# RS485 5000000` is the app's own default, i.e. the drives are expected at
**5 Mbaud** — see the adapter caveat in [06](06-rs485-setup.md).

## 7.4 IPC surface (112 channels)

The main process exposes one IPC channel per operation. Names are
self-describing and map 1:1 to the servo command table:

```
connect, disconnect, checkConnect, get_port_lists, get_device_connect_conf,
set_device_connect_conf, get_uuid, get_sw_version, get_hw_version,
get_pos_target/set_pos_target, get_pos_current, get_pos_pidp, get_pos_limit_*,
get_pos_smooth_cyc, get_pos_adrc_param, get_vel_*, get_tau_*, get_brake_*,
get_temp_limit, get_volt_limit, get_curr_limit, get_iwdg_cyc, get_elec_ratio,
get_mech_ratio, get_motion_mode, get_motion_enable, get_error_code,
save_flash, saved_parm, erase_parm, reset_err, restart_driver,
cal_phase_seq, cal_linear_svpwm, cal_multi, cal_electrical_angle,
get_cal_status, get_spvt_current, scan_id_baud, start_scan, stop_scan,
into_usb_pm, update_firmware_motor, update_firmware_mult,
sendEtherNetCom, testcode, openMonitorWindow, …
```

Every wrapper follows the same shape:

```js
ipcMain.on("<name>", async (event, arg) => {
  if (!device) return event.returnValue = { success: false, error: "have not connect device", method: "<name>" };
  await lock.acquireAsync();
  const data = await device.<name>(arg);
  lock.release();
  event.returnValue = { success: true, data, method: "<name>" };
});
```

A global `AsyncLock` serialises all bus traffic — the bus cannot handle
concurrent requests.

`testcode` is a hard-coded debug hook that writes two raw frames:

```js
write(Buffer.from([170, 4, 6, 252, 0, 0, 0, 18, 92, 243, 1]))
setTimeout(() => write(Buffer.from([170, 4, 8, 253, 1, 0, 8, 0, 32, 253, 31, 60, 101])), 1000)
```

i.e. `slave=4, cmd=124, data=00 00 00 12 5C` then `slave=4, cmd=125,
data=01 00 08 00 20 FD 1F` — a firmware-download start followed by a chunk.
That is the pair documented in [03 §3.7](03-servo-command-reference.md).

## 7.5 Bus scanning logic

`_scan()` in the renderer, driven through `scan_id_baud`:

```
connect(id=1, baud=9600)          # bootstrap
for id in 1..125:
    for baud in [9600, 56000, 115200, 500000, 921600, 5e6]:
        change client id -> id ; change client baud -> baud ; probe
for id in 1..125:
    for baud in [14400,19200,38400,128000,230400,256000,460800,512000,600000,
                 750000,1e6,1.5e6,2e6,2.5e6,3e6,3.5e6,4e6,4.5e6,5.5e6,6e6,8e6]:
        same probe
```

The probe is `change_id` → `change_baud` → `get_motion_mode(5)` twice; a
non-`-3` answer means "device found". A special case warns the user when
`id == 50 and baud == 8e6` ("cannot find ADRA").

## 7.6 Firmware update path (as implemented)

1. `into_boot` (cmd 122, payload `0xAA`) — drive enters its bootloader.
2. Reconnect at **921 600** (or `connect_device(921600)` on Ethernet).
3. cmd 126 start with `[0x00, int32BE(size)]`.
4. cmd 127 chunks of 6 bytes with a 1..255 sequence byte.
5. cmd 127 `[0x00]` to finish, 10 retries.

Multi-turn encoder board: `mult_into_boot` (`0xAB`), then cmd 124/125.

The app also fetches firmware from `upgrade.umbratek.com:8069`. That service is
gone with the company; firmware images must come from a local file
(`useLocalFile` switch in the UI).

## 7.7 What is genuinely broken without the vendor

| Feature | Status |
|---|---|
| PID/ADRC tuning, limits, brake config | works — documented here |
| Calibration sequences | works — documented here |
| Firmware flashing | works **if** you have the binary; the download service is dead |
| Arm motion | never was in this app; use the controller API |
| Language/i18n, telemetry charts | cosmetic, irrelevant |

## 7.8 Rebuilding / re-running the app

The asar is plain JavaScript; nothing is encrypted or obfuscated beyond webpack
bundling. `npx @electron/asar extract app.asar out` and
`npx js-beautify` produce readable source (that is how this document was made).
The extracted tree is in `asar/`, the beautified main process in
`main.pretty.js`.
