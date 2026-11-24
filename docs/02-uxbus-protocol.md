# 02 — The Uxbus protocol

Uxbus is Umbratek's binary request/response protocol. The same frames run over
three transports:

| Transport | Where | Notes |
|---|---|---|
| Serial (USB CDC or USB→RS485) | PC ↔ servo drive | 8N1, no flow control |
| TCP | controller `:502` | verified working |
| UDP | controller `:5001` | referenced by the app, closed on this firmware |

## 2.1 Frame layout

**Request (PC → device)**

| Offset | Size | Field | Meaning |
|---|---|---|---|
| 0 | 1 | `master_id` | bus master; `0xAA` from the PC |
| 1 | 1 | `slave_id` | target device id (1..125 in practice) |
| 2 | 1 | `flags` | `(state << 7) \| (len & 0x7F)` |
| 3 | 1 | `cmd_rw` | `(rw << 7) \| (cmd & 0x7F)` |
| 4 | `len-1` | `data` | payload |
| 4+len-1 | 2 | CRC | CRC-16/MODBUS, **low byte first** |

`len` counts the payload **plus one**. So the payload is `len - 1` bytes, and
the total frame is `len + 5` bytes. `len` is limited to 127 by the 7-bit field.

* `rw = 0` → read (device answers with data)
* `rw = 1` → write (device answers with a status byte, usually)
* `state = 0` in requests.

**Response (device → PC)** — the address bytes are **swapped** and bit 7 of the
flags byte is set:

| Offset | Size | Field | Meaning |
|---|---|---|---|
| 0 | 1 | `slave_id` | id of the device that answered |
| 1 | 1 | `master_id` | echoes the master id from the request |
| 2 | 1 | `flags` | `0x80 \| (len & 0x7F)` |
| 3 | 1 | `cmd_rw` | `(rw << 7) \| (cmd & 0x7F)`, same as the request |
| 4 | `len-1` | `data` | payload |
| … | 2 | CRC | CRC-16/MODBUS, low byte first |

> Getting this wrong is the single easiest way to write a client that "times
> out". The request starts `AA <id>`; the reply starts `<id> AA`.

## 2.2 CRC

CRC-16/MODBUS (reflected polynomial `0xA001`, init `0xFFFF`, no final XOR),
transmitted least-significant byte first.

The vendor app contains a table-driven implementation and a mathematical one;
both agree. Reference implementation:

```python
def crc16(data: bytes) -> int:
    crc = 0xFFFF
    for b in data:
        crc ^= b
        for _ in range(8):
            crc = (crc >> 1) ^ 0xA001 if crc & 1 else crc >> 1
    return crc

# frame bytes: data + bytes([crc & 0xFF, crc >> 8])
```

Test vector (taken from the app's own `testcode` handler):

```
AA 04 06 FC 00 00 00 12 5C   →  CRC = F3 01
```

## 2.3 Worked example (verified against the live controller)

Read the controller's firmware string:

```
TX  aa 01 01 02 f0 6d
    │  │  │  └─ cmd_rw 0x02 = rw 0, cmd 2 (get_sw_version)
    │  │  └──── flags  0x01 = state 0, len 1  → 0 payload bytes
    │  └─────── slave  0x01 (controller address)
    └────────── master 0xAA

RX  01 aa 95 02 62 33 32 61 32 30 39 38 35 63 32 30 32 32 2d 30 38 2d 32 39 3d f8
    │  │  │  └─ same cmd, rw 0
    │  │  └──── flags 0x95 = state 1, len 0x15 (21) → 20 payload bytes
    │  └─────── master echo 0xAA
    └────────── answering device 0x01

payload = "b32a20985c2022-08-29"      CRC = 3d f8
```

## 2.4 Status codes

The vendor client maps receive conditions to negative codes (`main.js`):

| Code | Name in app | Meaning |
|---|---|---|
| 0 | — | clean frame, `state == 0` |
| -1 | `M_ID` | first address byte did not match the expected peer |
| -2 | `S_ID` | second address byte did not match |
| -3 | `len/timeout` | no frame within the read window — **the usual "no reply"** |
| -4 | `state` | frame arrived but the state bit was set |
| -5 | `LEN` | length byte disagrees with actual frame length |
| -6 | `RW` | read/write bit mismatch |
| -7 | `CMD` | command byte mismatch |

**Important quirk:** real devices set the state bit on every reply, so a
perfectly good answer decodes as `-4`, not `0`. The vendor UI treats any code
other than `-3` as success, and the dashboard's HTTP layer returns `ret: -4`
with `success: true`. Do not treat `-4` as an error.

In practice:
* `ret = -4` → answered
* `ret = -3` → no answer (device absent, bus unpowered, wrong id/baud)
* `ret = 0`  → config/parameter calls that do not touch the bus

## 2.5 Timing and retry behaviour

From the vendor client (`main.js`):

| Parameter | Windows | Linux/macOS |
|---|---|---|
| Read window per request | 100 ms | 500 ms |
| Long/update read window | 1000 ms | 5000 ms |
| Error latch | after 3 consecutive `-3` | same |

The client also flushes the receive queue and re-arms its parser before every
transmit (`flush(slave, master)`), which is what makes the swapped-address
decoder work. A robust client should:

1. flush input,
2. transmit one frame,
3. read until `len + 5` bytes are available or the timeout expires,
4. verify CRC, address, cmd and length,
5. retry a small number of times on timeout only.

`client/umbratek/uxbus.py` implements exactly this.

## 2.6 The CAN variant (framing only — no CAN hardware here)

The vendor app contains a second framing, selected with `bus_type: "CAN"`:

| | RS485 variant | CAN variant |
|---|---|---|
| addresses | `master_id` (0xAA), `slave_id` | `head` (0xAA), `id` (15-bit, 2 bytes) |
| length field | 7-bit in flags byte | separate byte, low 15 bits |
| data | `len-1` bytes, max 7 in practice | up to 7 bytes |
| CRC | CRC-16/MODBUS | same |

Crucially, **the transport is identical**: both variants run over the same
serial port or the same UDP/TCP socket. The app does not open a CAN socket.

The drive connectors are labelled `RS485/CAN` with `A-H` / `B-L`, i.e.
`CAN_H` / `CAN_L` on the same pair, so the *drives* support either — but this
controller exposes no CAN interface: the dashboard has no CAN endpoint or
bus-type setting, and the x86J1900 has no CAN peripheral. Using CAN would
require a CAN adapter on the PC side plus this framing; RS485 is the practical
path here.

## 2.7 Fragmentation

The parser is a byte-at-a-time state machine (`X → J → $ → Y → K → Q`), so
splitting a frame across several `read()` calls is fine, and several frames in
one `read()` are also fine — the decoder accumulates and validates each in
turn. A TCP or serial client must therefore buffer, not assume one read = one
frame.
