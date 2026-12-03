# Umbratek UTRA arm — reverse-engineered documentation

Documentation and a working client library for a Umbratek UTRA 6-axis arm whose
vendor software is no longer supported. Everything here was derived from the
shipped application (`Umbratek_Assistant`, an Electron app), from the live
controller, and from black-box probing of the controller's network services.

**Nothing here requires the original software.**

> ## Outcome
>
> The arm is **working**. All six drives report error 0, the controller is
> error-free, and all six joints were verified moving under command (worst
> tracking error 0.19°).
>
> Root cause of the original failure: **error 13 = invalid calibration data**
> on J4–J6 (repaired by multi-turn calibration, *not* a battery), plus a
> **resistive pass-through at J5** losing 2.4 V, which corrupted the RS485 bus
> and produced every other symptom — dropped joints, garbage error codes,
> wedged polling, and a pose display 900 mm off.
>
> Verified motion sequence and all quirks are in
> [docs/04](docs/04-controller-http-api.md) and
> [docs/09](docs/09-calibration.md).

---

## What this robot actually is

```
        ┌──────────────────────┐        ┌───────────────────────────┐
        │  PC (this machine)   │        │  Control box              │
        │                      │        │  192.168.1.84             │
        │  Umbratek Assistant  │──USB──▶│  x86J1900 industrial PC   │
        │  (Electron, dead)    │        │  Ubuntu + Python 3.6      │
        │                      │──ETH──▶│  · ut_arm_dashboard (Flask)│
        └──────────────────────┘        │  · UtraApiTcp (Uxbus)     │
                 │                      └──────────┬────────────────┘
                 │                                 │ RS485 (Uxbus)
                 │                                 ▼
                 │                      ┌───────────────────────────┐
                 └──────RS485──────────▶│  ADRA servo drives (J1..J6)│
                    (direct, optional)  └───────────────────────────┘
```

There are **three independent ways to talk to this machine**, and they are
often confused with each other:

| Layer | Reach it at | Speaks | Use it for |
|---|---|---|---|
| Web/JSON API | `http://192.168.1.84/api/...` | JSON over HTTP | High-level robot control, config, GPIO, motion |
| Uxbus over TCP | `192.168.1.84:502` | Uxbus binary frames | Controller identity/state, and a bridge to the servo bus |
| Uxbus over RS485 | serial port | Same Uxbus frames | Direct access to individual servo drives |

The vendor's `Umbratek_Assistant` is **not** an arm-control program. It is a
**servo-drive configuration and tuning tool**: it talks to individual ADRA
drives to set PID/ADRC gains, limits, brake settings, do encoder calibration and
flash firmware. See [07-assistant-internals.md](docs/07-assistant-internals.md).
Arm motion lives in the controller's own API.

## Quick start

```bash
cd client
python -m umbratek.cli info --tcp 192.168.1.84          # controller identity + state
python -m umbratek.cli commands                          # servo command table
python -m umbratek.cli http --host 192.168.1.84 --path /api/get_uuid --connect
python -m umbratek.cli read --serial COM5 --id 1 --cmd 1 # servo id over RS485
```

```python
from umbratek import TcpTransport, UxbusClient, ControllerClient, ControllerApi

with UxbusClient(TcpTransport("192.168.1.84", 502), slave_id=1) as ux:
    print(ControllerClient(ux).read_state())

api = ControllerApi("192.168.1.84")
api.connect()
print(api.get_uuid())
```

## Documents

| File | Contents |
|---|---|
| [docs/01-system-architecture.md](docs/01-system-architecture.md) | Hardware, software, ports, boot/config files |
| [docs/02-uxbus-protocol.md](docs/02-uxbus-protocol.md) | The binary protocol: framing, CRC, addressing, timing |
| [docs/03-servo-command-reference.md](docs/03-servo-command-reference.md) | Servo-drive commands (62 command numbers / 77 operations), units, error codes, firmware flashing |
| [docs/03b-servo-register-map.md](docs/03b-servo-register-map.md) | Live register map: ADRC + PID values per joint, drive identities |
| [docs/04-controller-http-api.md](docs/04-controller-http-api.md) | All 144 HTTP endpoints with parameters |
| [docs/05-controller-tcp-commands.md](docs/05-controller-tcp-commands.md) | The 23 verified controller commands on port 502 |
| [docs/06-rs485-setup.md](docs/06-rs485-setup.md) | Waveshare adapter, wiring, baud discovery, pitfalls |
| [docs/07-assistant-internals.md](docs/07-assistant-internals.md) | What the Electron app does and how it does it |
| [docs/08-verification-and-unknowns.md](docs/08-verification-and-unknowns.md) | Exactly what was proven and what is still guesswork |
| [docs/09-calibration.md](docs/09-calibration.md) | Multi-turn calibration for J4–J6, error 13, guarded procedure |
| [docs/10-python-control-guide.md](docs/10-python-control-guide.md) | **How to control the arm from Python** — sequence, units, troubleshooting, safety |
| [docs/11-endpoint-matrix.md](docs/11-endpoint-matrix.md) | All 144 endpoints mapped to features, with hardware-probe status (Phase 1) |
| [docs/12-main-pretty-guide.md](docs/12-main-pretty-guide.md) | **How to read the vendor bundle** — structure, landmarks, tracing a command |
| [docs/13-evidence-model.md](docs/13-evidence-model.md) | **What counts as evidence** — artifact classes, checksums, claim grades |
| [docs/14-slideshow-prompt.md](docs/14-slideshow-prompt.md) | Prompt for a model **with repo access** to rebuild both decks |
| [docs/15-prompt-standalone.md](docs/15-prompt-standalone.md) | Prompt for a model **with no repo access** — self-contained, one deck |
| [docs/16-getting-started.md](docs/16-getting-started.md) | **Start here to move a joint** — standalone walkthrough, no tooling beyond Python |

Generated indexes: [`main.pretty.index.md`](main.pretty.index.md) (every method,
IPC handler and command descriptor with line numbers) and
[`tools/INDEX.md`](tools/INDEX.md) (one line per script).

Presentations:
- [`docs/reverse-engineering-umbratek.pptx`](docs/reverse-engineering-umbratek.pptx)
  — 18 slides on **how it was reverse-engineered** (`tools/slides/build_slides.js`)
- [`docs/using-the-arm.pptx`](docs/using-the-arm.pptx)
  — 15 slides on **how to operate it** (`tools/slides/build_usage_slides.js`)

Data files: `docs/api-endpoints.tsv`, `docs/servo-commands.tsv`,
`docs/controller-commands.tsv`.

## Safety notes (read these)

1. **A silent servo bus is not the E-stop.** Engaged E-stop sets controller
   `run_state = 4` and inhibits planned motion, but the drives stay powered and
   communicating (they still report temperature and bus voltage). If every joint
   reports "no reply", it is a bus/power fault or a wedged poller — see
   [05](docs/05-controller-tcp-commands.md) and [09](docs/09-calibration.md).
2. **Do not put two masters on the RS485 bus.** The controller is master
   `0xAA`; a PC running this library is also master `0xAA`. Disconnect the
   controller from the servo bus (or listen only) before transmitting on it.
   See [06-rs485-setup.md](docs/06-rs485-setup.md).
3. **The 502 service is fragile.** Opening many short-lived TCP connections in
   a row wedge it (observed during this investigation); it then needs a
   power-cycle. Open one connection and keep it open. Details in
   [05-controller-tcp-commands.md](docs/05-controller-tcp-commands.md).
4. **Joint motion is verified; Cartesian motion is not.** All six joints were
   swept and verified (worst error 0.19°). `move_line`, `move_lineb` and
   `move_gohome` exist in the API and the dashboard uses them, but they have not
   been executed. Start any Cartesian test small, from a known pose.

## Repository layout

Three kinds of file live here, and it helps to know which is which before reading.

| kind | what it is | examples |
|---|---|---|
| **Authored** | written for this project | docs/, client/, most of 	ools/, README.md |
| **Derived** | mechanical transform of a vendor artifact, never hand-edited | main.pretty.js, dashboard/app.pretty.js |
| **Capture** | output recorded from the live controller | servo-registers.json, phase1-endpoints.json, ackups/ |

```
umbratek-re/
  README.md                  this file
  docs/                      01..13 - protocol, API, calibration, guides, evidence model
  client/umbratek/           Python package: uxbus, controller, servo, http_api, cli
  tools/                     probe / motion / calibration / diagnostic scripts
  main.pretty.js             derived: vendor Electron main process (see docs/12)
  main.pretty.index.md       generated index of the above
  dashboard/app.pretty.js    derived: controller web UI -> the 144 endpoints
  asar/                      extracted vendor app (gitignored, re-derivable)
  backups/                   state snapshots taken before experiments
```

Where to start:

1. README.md Outcome block (top) - what was wrong, what fixed it.
2. docs/01 then docs/04 - the system and its HTTP API.
3. docs/10 - controlling the arm from Python.
4. docs/13 - how much to trust each statement.
