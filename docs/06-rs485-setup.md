# 06 — Talking to the servo bus over RS485

This is about connecting **your PC** directly to the drives, bypassing the
control box. Individual servo registers are already readable over HTTP
(`/api/get_servos_rigster`, see [03b](03b-servo-register-map.md)), so this is
only needed for work the controller does not expose: bus timing, drives it
cannot address, or protocol analysis.

> **Status of this machine's setup:** the FT232R adapter is proven good (TXD
> verified for a 20 s burst), but the back-panel pair it was attached to carries
> no controller traffic — 207 frames injected by the controller itself were not
> observed there. The real servo bus is the daisy chain that runs **through each
> joint** (see §6.8), not that connector. Direct RS485 access was ultimately not
> needed: the controller's HTTP API exposes per-drive telemetry, registers and
> calibration. Treat the PC-side tap as untested rather than broken.

The controller's Uxbus service on TCP 502 exposes **controller-level** access
only. It does not forward individual servo commands by slave id, and the
`/api/set_pass_rs485_que` endpoint is write-only. Reading servo registers needs
the physical RS485 connection described here.

## 6.1 Your adapter

The Waveshare "USB TO RS485" is an FT232RL-based converter (per the vendor
wiki):

| Property | Value | Consequence |
|---|---|---|
| Chip | FT232RL | needs FTDI VCP driver |
| Baud range | 300 – **921 600 bps** | **hard limit** |
| Pins | `A+`, `B-`, `GND` (screw terminal) | half-duplex, 2-wire |
| Termination | onboard **120 Ω** resistor (silkscreen "121") | remove it for short drops |
| Direction control | automatic (hardware) | no RTS toggling needed |
| Nodes | up to 32 | fine for 6 drives |

> **The 921 600 bps limit is the important part.** The servo drives are
> configured for one of `9600, 56000, 115200, 500000, 921600, 5 000 000,
> 8 000 000` — the vendor's own scanner list — and ADRA drives are commonly
> shipped at **5 or 8 Mbaud**. An FT232RL adapter cannot talk at those rates.
> If the bus turns out to be above 921 600 you need an adapter with an
> FT2232H/CH347/CY7C65211-class chip.

> **Windows on ARM (this machine) cannot use this adapter at all.** FTDI's VCP
> driver package ships `NTamd64`/`NTx86` sections only; the installed copy here
> is `ftdiport.inf_amd64_…`. Windows on ARM cannot load x64 kernel-mode
> drivers via Prism emulation, so the FT232R stays at Device Manager problem
> code 28 (no driver) and no COM port appears. On an ARM64 host, do the RS485
> work on an x64 machine, use a chipset with a real ARM64 driver
> (CH343/CH9102/CP210x — verify the vendor ships an ARM64 INF), or skip RS485
> and use the controller's TCP 502 proxy.

## 6.2 Windows on ARM64: driver install (verified)

Windows on ARM will not bind FTDI's x86/x64 package, so the adapter sits at
Device Manager problem code 28 with no COM port. FTDI ships an ARM64 build:

* Package: `CDM-v2.12.36.20-Universal-Driver-for-ARM64-WHQL-Certified.zip`
* Verify before installing: the INFs must contain `NTARM64` sections, both
  `.sys` files must be ARM64 PE binaries, and both `.cat` files should verify
  as signed by *Microsoft Windows Hardware Compatibility Publisher*.
* Install (elevated):

  ```powershell
  pnputil /add-driver "<dir>\Image\FTDIBUS.inf"  /install   # USB Serial Converter
  pnputil /add-driver "<dir>\Image\FTDIPORT.inf" /install   # COM port
  pnputil /scan-devices
  ```

  Result on this machine: `USB Serial Converter` (USB) + `USB Serial Port (COM3)`,
  visible to pyserial as `VID:PID=0403:6001 SER=BG04Q05XA`.

### Loopback is not a valid self-test on these boards

Shorting `A+` to `B−` and transmitting produces **no echo** on the Waveshare
FT232RL board: the transceiver gates its own receiver off while driving. Zero
bytes from a loopback therefore proves nothing. Use the LEDs instead:

| Observation | Conclusion |
|---|---|
| TXD flickers during a transmit burst | USB + driver + transceiver are driving correctly |
| TXD dead while writing | transceiver not enabled — board fault or TXDEN issue |
| RXD flickers while the controller polls | the adapter is electrically on the live bus |
| RXD silent during a known poll | wrong connector/pair, or bus faster than the adapter can frame |

The 120 Ω terminator on this board is permanently fitted; on a short drop to
the robot it can be removed (silkscreen "121"), which is worth trying if a
correctly wired bus still reads as silence.

## 6.3 Wiring

```
PC ── USB ── [FT232RL adapter] ── A+ ──── A+ ─┐
                                 B- ──── B- ─┤   servo daisy-chain
                                 GND ─── GND ┘   (J1 … J6)
```

* `A+` to `A+`, `B-` to `B-`. If you get nothing, swap A/B — different vendors
  label the pair differently.
* Connect `GND` as well. It works without it, but it is more reliable with it,
  especially on longer runs.
* Do **not** add a second 120 Ω terminator on a short bench cable. The adapter
  already carries one; the drives usually have one at the far end. Two is
  correct for a long bus, three or more is not.

## 6.4 The two-masters problem (read before transmitting)

The PC is master `0xAA`. **So is the control box.** Both will drive the bus
during the same byte window and corrupt each other's frames.

Options, in order of preference:

1. **Use the controller as the proxy** (TCP 502). No hardware, no conflicts.
2. **Physically disconnect** the controller's RS485 pair from the drives while
   you work, then reconnect and power-cycle the controller.
3. **Listen only.** Never transmit; just parse frames the controller sends.
   (Half-duplex RS485 receivers stay enabled, so a passive tap works.)

## 6.5 Finding the id and baud

The vendor app does this in a nested loop: connect at 9 600 to id 1, then for
every id 1..125 and every candidate baud, change the *client's* id and baud and
try a read. Reimplemented in the CLI:

```bash
python -m umbratek.cli scan --serial COM5 --baud 921600
```

The scan sends `get_sw_version` (cmd 2) to each id and reports every id that
answers with an ASCII version string. If nothing answers:

1. Try the other bauds — `--baud 9600`, `115200`, `500000`, `5000000`.
   (Above 921 600 this adapter will not work at all.)
2. Confirm the drives are powered. An engaged E-stop stops planned motion but
   the drives stay powered and answer on the bus, so a silent bus is **not**
   the E-stop — it is cabling, drive power, or a wedged controller poller. See
   [05](05-controller-tcp-commands.md).
3. Swap A/B.

## 6.6 Minimal session

```python
from umbratek import SerialTransport, UxbusClient, ServoClient

t = SerialTransport("COM5", 921600)
servo = ServoClient(UxbusClient(t, slave_id=1, timeout=0.5))
print(servo.info())          # uuid / sw / hw
print(servo.temperature())   # driver °C, motor °C, bus V, bus A
print(servo.error())         # (code, text)
print(servo.position())      # pos_target in rad
t.close()
```

CLI equivalents:

```bash
python -m umbratek.cli ports
python -m umbratek.cli servo-info --serial COM5 --baud 921600 --id 1
python -m umbratek.cli read  --serial COM5 --id 1 --cmd 40 --len 4     # driver temp (float32)
python -m umbratek.cli read  --serial COM5 --id 1 --cmd 112 --len 61   # calibration status
```

`--len` is the expected payload size; it is checked so a wrong id/baud shows up
as "no reply" rather than garbage.

## 6.7 Sniffing a live bus

```python
import serial
from umbratek.uxbus import Frame

ser = serial.Serial("COM5", 921600, timeout=0.2)   # RX only, never write
buf = b""
while True:
    buf += ser.read(256)
    while len(buf) >= 3:
        need = (buf[2] & 0x7F) + 5
        if len(buf) < need:
            break
        try:
            f = Frame.decode_response(buf[:need])
            print("id", f.slave_id, "cmd", f.cmd, "rw", f.rw, "data", f.data.hex(" "))
        except ValueError as e:
            print("skip:", e)
        buf = buf[need:]
```

Note that frames produced by the *controller* toward the drives use the same
layout, so the sniffer works in either direction.

## 6.8 Drive connectors and bus topology (verified from the hardware)

Each servo drive carries:

| connector | pins | purpose |
|---|---|---|
| RS485/CAN **in** | `GND`, `B-L`, `A-H` | bus from the previous joint |
| RS485/CAN **out** | `GND`, `B-L`, `A-H` | bus to the next joint |
| Battery | `3V`, `GND` | multi-turn backup — **one shared cell wired in parallel across all six drives** |

The data bus is a **daisy chain through every joint**, while drive power is
distributed separately. Consequences:

* The controller reaches J1 → J2 → … → J6 in order. A dead drive breaks
  everything **downstream of it**: observed as J5 LED off, J5 unreachable, and
  J6 powered (LED on) but unreachable too.
* Losing **all six** at once is never six faults — it is the trunk, the
  controller side, or drive power.
* `A-H` is **A+**, `B-L` is **B−**: adapter `A+ → A-H`, `B− → B-L`, `GND → GND`.

### Bypassing a dead drive

To reach the drives beyond a failed joint, bridge its two ports:

```
previous joint OUT  ──  GND ── GND  ──  next joint IN
                        B-L ── B-L
                        A-H ── A-H
```

Keep the stub short and leave the dead drive off the bus. The controller still
reports that one drive missing, but the chain and everything after it works.

### Tapping the bus for a PC adapter

The far end of the chain has a spare RS485 port (the last drive's unused
"out"). That is the correct electrical tap point — not a back-panel connector.
The two-masters rule in §6.4 still applies: the controller is master `0xAA`, so
a PC on the same pair must listen only, or the controller must be disconnected.

### Batteries

**One 3 V cell, wired in parallel to all six drives**, not one per joint. Two
consequences:

* Because it is shared, a **dead cell would clear the multi-turn reference on all
  six at once**. J1–J4 currently retain their references (error 0) across power
  cycles, so the cell is healthy and error 13 was **not** a battery fault.
* Whenever that cell is replaced, **every joint's reference is lost together** —
  plan for six calibrations, not one.

### What error 13 actually is

Verified on J4: `13 → cal_multi → 91 → power cycle → 0`, and it stayed at 0.
So 13 means **calibration data invalid for that drive**, and a multi-turn
calibration repairs it — no cell replacement required. Treat "13" as "this
joint needs calibrating", not "battery flat".

### Indicator LED states (derived empirically)

The LED on each drive is labelled only "indicator". Correlating all six with
the telemetry gives a working key:

| LED | state | code |
|---|---|---|
| slow blink | idle, no error | 0 |
| fast blink | fault present | 13 |
| **solid on** | **enabled / energised** | **42** |
| off | J5's lamp — does not follow the others | — |

Two important readings:

* **`42` is a status, not a fault.** Every enabled joint reports it, and motion
  works with `42` present (verified: a commanded J6 move succeeded while all six
  reported 42). The controller raises `error 10 (servo error)` whenever any drive
  returns a non-zero code, so it flags while the arm is energised — ignore it in
  that state.
* **"Off" is not "unpowered"** — J5 answered on the bus and reported normal
  temperature and voltage while dark, and stayed dark while enabled. Treat that
  one lamp as faulty/unexplained, not as a drive fault.

Codes `59`, `62`, `63`, `64`, `66` and negative values seen in the error bytes
during bus faults are placeholders/corruption, not real codes. The documented
table stops at 41.

## 6.9 Why the drives may look dead

| Symptom | Likely cause |
|---|---|
| No reply to everything, controller answers fine | E-stop engaged → drive logic unpowered |
| Replies at one baud only for some ids | mixed baud configuration |
| Occasional CRC errors | A/B swapped or missing GND, or two 120 Ω terminators on a short cable |
| Works for minutes then drops | FT232 power/cable (documented Waveshare issue); use a powered hub / better cable |
| Garbage replies | two masters on the bus |
