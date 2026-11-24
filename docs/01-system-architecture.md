# 01 — System architecture

## Hardware

| Part | Identification | Source |
|---|---|---|
| Robot | Umbratek UTRA, 6 axes | `/api/get_axis` → `6` [verified] |
| Control box | `x86J1900` industrial PC, Ubuntu, Python 3.6.9 | `/api/get_hw_version` → `0001108501  x86J1900`; HTTP `Server: Werkzeug/2.0.1 Python/3.6.9` [verified] |
| Controller MAC | `00:e0:4c:68:00:1a` (Realtek prefix) | `/api/get_uuid` and Uxbus cmd 1 [verified] |
| Controller firmware | `b32a20985c2022-08-29` | `/api/get_sw_version`, Uxbus cmd 2 [verified] |
| Dashboard build | git `8358ea9e…`, date `20220527` | `/api/getStudioVersion` [verified] |
| Drives | ADRA servo drives, ids 1..6 (one per joint) | servo command set + servo scan logic [static] |

Controller network defaults as found:

| Setting | Value | Endpoint |
|---|---|---|
| IP | `192.168.1.84` | `/api/getNetwork` [verified] |
| Gateway | `192.168.1.1` | `/api/getNetwork` [verified] |
| WiFi AP | SSID `utra6`, psk `12345678`, AP IP `192.168.2.1` | `/api/get_wifi_info` [verified] |

## Network services on 192.168.1.84

| Port | Proto | Service | Notes |
|---|---|---|---|
| 22 | TCP | OpenSSH 8.5 | no default credentials accepted [verified] |
| 80 | TCP | `ut_arm_dashboard` (Flask/Werkzeug) | the web UI and the JSON API |
| 502 | TCP | **Uxbus**, *not* Modbus | answers Uxbus frames directly [verified] |
| 13666 | TCP | WebSocket state stream | ~10 Hz JSON; `{"test":"test"}` only when the arm link is down |
| 13999 | TCP | WebSocket log stream | used by the "logger" page |

Other ports referenced by the vendor software but **closed** on this unit
(older/alternate firmware): TCP 6001 and UDP 5001 (Uxbus), TCP 8069 (firmware
distribution HTTP).

> **Port 502 is a trap.** It looks like Modbus TCP. It is not: Modbus function
> codes are ignored (connection accepted, no response). It speaks Umbratek's
> Uxbus framing. See [05-controller-tcp-commands.md](05-controller-tcp-commands.md).

## Software layers inside the control box

```
Browser / your code
        │  HTTP JSON (port 80)
        ▼
ut_arm_dashboard   (Flask, Python 3.6)      ← routes /api/* to a Python object
        │                                     named `UtraApiTcp`
        │  in-process method calls
        ▼
UtraApiTcp                                  ← Uxbus master, one connection per session
        │  Uxbus frames (RS485 to the drives, TCP 502 exposed to the outside)
        ▼
ADRA servo drives (J1..J6)                  ← 70-command register interface
```

Evidence for the class name: the dashboard returns
`{"error":"'UtraApiTcp' object has no attribute 'get_joint_pos'"}`, so `/api/*`
handlers call methods on `UtraApiTcp`. [verified]

## State and config files

* **Vendor app config** (PC side): `%USERPROFILE%\.adra\device_connect.json`
  ```json
  {"socket_type":"USB","bus_type":"RS485","id":"1","port":"COM5","baud":"921600","ip":""}
  ```
  Written by `get_device_connect_conf` when the file is missing. [static]

* **Controller config** (`/api/device_connect_conf`) as found on this unit:
  ```json
  {"data":false,"ip":"192.168.1.215",
   "init_position":{"J1":"41","J2":"45","J3":"45","J4":"12","J5":"12","J6":0},
   "joint_motion":{"acc":69,"val":25},"line_motion":{"acc":3821,"val":25}}
  ```
  `init_position` is in **degrees**; the motion entries are speed/acceleration
  presets. [verified]

* **Parameter store** (`/api/parameter`, key/value, persisted):
  ```json
  {"axis":6,"joint_vel":"1","language":"english","line_vel":"20"}
  ```

## Two very different "protocols" — do not mix them up

The same framing and the same command numbers mean **different things** at the
two layers:

| | Servo layer (ADRA drive) | Controller layer (x86J1900) |
|---|---|---|
| cmd 2 | `get_sw_version` → 12-byte ASCII | `get_sw_version` → 20-byte ASCII |
| cmd 32 | `motion_mode` (1 byte) | `motion_mode` (1 byte) |
| cmd 48 | `pos_target` (float32) | *forwarded to servos, usually no reply* |
| cmd 64 | `vel_target` (float32) | `tcp_jerk` (float32 = 3000.0) |
| cmd 1 | `get_uuid` (12 bytes) | `get_uuid` (17-byte MAC string) |

Always state which layer you mean. The command tables in
[03](03-servo-command-reference.md) and [05](05-controller-tcp-commands.md) are
separate documents for that reason.
