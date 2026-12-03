Use this prompt when the model has **no access** to the repository and no
internet: everything it needs is inlined below.

* Self-contained (this file, `15`): one deck, full fact payload, no files needed.
* Repo-aware ([`14-slideshow-prompt.md`](14-slideshow-prompt.md)): both decks, but
  the model must be able to read this repository.

---

Everything in this file is the prompt. Copy it whole into the other model; it
needs no other context and no internet access. The facts below are the payload —
they were measured during the original work, so the model should not "improve"
them, only present them.

---

# ROLE

You are preparing a conference-quality slide deck about a reverse-engineering
project. The deck must be technically exact, honest about uncertainty, and
visually clean. You do not have access to the machine, the robot, or the original
repository — everything you need is in this prompt.

# GOAL

Produce an 18-slide PowerPoint (16:9) titled **"Reverse-engineering a robot arm
with no vendor support"**, explaining how a Umbratek UTRA 6-axis arm was
reverse-engineered after the vendor disappeared, and what was found.

Audience: engineers who will judge the work by whether the claims are credible.
They care more about method and evidence than about marketing.

# DELIVERABLE

* File: `reverse-engineering-umbratek.pptx`, 16:9 (10 × 5.625 in).
* 18 slides, each with speaker notes (2–5 sentences, spoken register).
* All diagrams drawn with native shapes and tables — no external images, no
  clip art, no icons that require a download.
* Code blocks as monospace text boxes on a light background.
* Reproducible: deliver the build script alongside the file if you generate
  programmatically.

Implementation notes:

* Preferred: Node + `pptxgenjs` (pure JS, no native dependencies).
* Acceptable: Python + `python-pptx`.
* Do not use fonts other than Segoe UI (text) and Consolas (code).

# DESIGN SYSTEM

| token | value | use |
|---|---|---|
| INK | `#0F2B46` | body text, titles |
| ACCENT | `#1A73E8` | top rule, kickers, numbers, links |
| MUTED | `#5B6B7F` | captions, footer |
| CODE_BG | `#F2F5F8` | code blocks |
| RULE | `#D7DEE6` | borders, table lines |
| WARN | `#B45309` | caveats |
| GOOD | `#1B7F3B` | positive results |

Layout conventions:

* White background; a 0.09 in accent rule across the very top of every content
  slide.
* Small uppercase accent kicker above the title.
* Title: 26 pt bold, INK. Body 12–15 pt. Code 9–11 pt Consolas.
* Footer left: `umbratek-re · reverse-engineering record`; footer right: slide number.
* Title slide: INK background, white 38–44 pt title, accent divider.
* Charts and emphasis: a "callout" bar (light blue fill, accent left edge) for the
  one takeaway per slide; swap to warn colours for caveats.

# THE FACT PAYLOAD (use exactly; do not embellish)

## System

* Robot: Umbratek UTRA, 6 axes, drives labelled J1–J6 (ADRA drives).
* Control box: x86J1900 industrial PC, Ubuntu, Python 3.6, IP 192.168.1.84.
* Firmware string: `b32a20985c2022-08-29`. Dashboard build date 2022-05-27.
* Successor software (the vendor app) is an Electron app called
  `Umbratek_Assistant`; the company is defunct.
* Three independent interfaces:
  * HTTP port 80 — a Flask/Vue dashboard, 144 JSON endpoints.
  * TCP port 502 — **Uxbus**, a custom binary protocol. It is NOT Modbus.
  * RS485 — the same Uxbus frames, daisy-chained through every joint.
  * Also WebSocket port 13666, which streams full state at ~10 Hz.

## Method

Five repeating stages: decompile → probe → model → verify → document.

* Decompilation: `resources/app.asar` (34.5 MB) extracted with `@electron/asar`;
  `dist/electron/main.js` (174 KB, one line) beautified with `js-beautify` into
  9,540 lines. The renderer bundle (1.22 MB) was beautified too.
* A prior attempt with a purpose-built reverse-engineering tool (REA) was blocked
  because its native controls require Windows x64 and the machine is a Windows 11
  ARM64 VM. Manual extraction worked because the bundle is plain JavaScript.
* ~80% of the beautified main process is Babel/regenerator scaffolding: 260
  async state machines, 184 methods, 114 IPC handlers, 61 webpack modules.

## The protocol (Uxbus)

Request frame:

| offset | field | meaning |
|---|---|---|
| 0 | master_id | 0xAA from the PC |
| 1 | slave_id | target device, 1–125 |
| 2 | flags | `(state << 7) | (len & 0x7F)` |
| 3 | cmd_rw | `(rw << 7) | (cmd & 0x7F)` |
| 4… | data | `len − 1` bytes |
| last 2 | CRC | CRC-16/MODBUS, low byte first |

* Total frame length = `len + 5`.
* Replies **swap the two address bytes** and set bit 7 of the flags byte:
  a request goes `AA <id>`, the reply comes `<id> AA`.
* Worked example (verified against hardware):
  `TX aa 01 01 02 f0 6d` → `RX 01 aa 95 02 "b32a20985c2022-08-29" 3d f8`.

## Discovery: port 502 is not Modbus

Modbus function codes returned nothing (connection accepted, then silence).
Sending a Uxbus frame returned the controller's firmware string. A read-only
sweep of commands 0–127 showed 23 answered at the controller level. This was the
finding that unlocked the rest of the work.

## HTTP API

* 144 endpoints, recovered by pattern-matching `vr("POST", "/api/…")` in the
  dashboard bundle.
* The API is stateful: call `/api/connect` first.
* Responses are HTTP 200 with `{"success": false}` on failure — the status code
  proves nothing.
* `ret` semantics: `-4` = frame answered (normal success), `-3` = no answer,
  `0` = config operation, `1` = handler error.
* Feature counts: motion 29, servo/tool 19, upgrade 17, network 14, paint 14,
  blocky 11, system 8, io 7, files/gcode 6, control 2, photography 2.

## Servo layer (static analysis of the vendor app)

* 70-entry command descriptor table, each entry:
  `[cmd, readTxLen, readRxLen, writeTxLen, writeRxLen]`.
  Example: `He = [48, 0, 4, 4, 0]` = position target, read 4 / write 4.
* 30 named error codes spanning 0–41, with gaps. Codes 42 and 91 are outside it
  and remain **unnamed**.
* 114 IPC channels in the Electron main process; each wraps a device call.
* Transports implemented in the app: serial 8N1, UDP 5001, TCP 6001 — note the
  real controller in this case exposed 502 instead, so those defaults did not
  apply here.

## Per-drive registers (read over HTTP)

`POST /api/get_servos_rigster {"ids":[1..6]}` returns 12 registers per drive:
ten at `0x39` (ADRC parameters `h0,h1,h2,h3,r1,c2,b`, `beta01..03`) and one each
at `0x55` (`P`) and `0x56` (`I`). Values differ per joint — the arm is
individually tuned (for example `P` is 1.826 on J1/J2, 1.029 on J3, 2.95 on
J4–J6).

## The calibration story (important, and counter-intuitive)

* Three joints reported **error 13**. The drive's own documentation says
  "plug in the battery and calibrate".
* First theory: flat backup cells. A power cycle kept the error, which looked
  like confirmation.
* **The theory was wrong.** The arm has one 3 V cell wired in parallel across all
  six drives, and four joints retained their references — so the cell was healthy.
* Error 13 actually means **invalid calibration data for that drive**.
* The verified repair sequence:
  `13 → cal_multi → drive drops off the bus ~10 s → reports 91 → power-cycle → 0`.
* `91` means "calibration written, reboot to apply". Re-issuing `cal_multi` at 91
  is counterproductive.
* Three joints were repaired this way with **no parts replaced**, and the result
  survived later power cycles.

## The root cause of the instability

* A resistive pass-through connector at J5 dropped **2.4 V** (45.7 V through it
  vs 48.1 V when bypassed).
* Symptoms it produced: joints vanishing from the bus, impossible error bytes
  (62, 64, −66), the controller's poller wedging, calibration commands
  half-delivering, joint feedback collapsing to zeros, and a UI pose that was
  ~900 mm wrong (944 mm displayed while the arm was at 56 mm).
* Fix: reseat the connector. No component replaced.
* Generalisable lesson: **six drives never fail at once**; a simultaneous
  dropout means the trunk, the power rail, or the controller.

## Getting motion (the expensive lesson)

Mandatory sequence:

```
set_motion_en(100, 1)      # enable all six  → ables = 63 (bitfield)
set_state(0)               # resume
set_joint_pos(pos, velo, acc)   # move IMMEDIATELY after resume
set_state(4)               # stop
set_motion_en(100, 0)      # disable
```

* `set_state(0)` must be the **last call before the move**. Issued earlier (for
  example before enabling) it is swallowed.
* The failure mode is silent: `set_joint_pos` returns `{"ret":0,"success":true}`
  and nothing moves.
* `set_state(0)` alone never changes the reported `run_state`; it stays 4.
* Enabling while stopped and then idling corrupts the controller state: joint
  feedback zeroes and all indicator lamps flash. Power-cycle to recover.
* `ret: 0` means "accepted", never "moved". Always verify with joint feedback.

## Results (measured)

Six joints nudged +1.5° and returned, one at a time:

| joint | commanded | measured | error |
|---|---|---|---|
| J1 | +0.0260 rad | +0.0244 | 0.0016 |
| J2 | +0.0260 | +0.0260 | 0.0000 |
| J3 | +0.0260 | +0.0226 | 0.0034 |
| J4 | +0.0260 | +0.0260 | 0.0000 |
| J5 | +0.0260 | +0.0231 | 0.0029 |
| J6 | +0.0260 | +0.0243 | 0.0017 |

Worst-case tracking error 0.0034 rad ≈ 0.19°. Controller error returned to 0.
A separate single move commanded +0.03 rad on J6 and measured +0.0299 rad.

## Evidence discipline (this is part of the story, not a footnote)

Three classes:

* **Primary — observed**: bytes from the vendor binary or the live device
  (the asar, HTTP bodies, frames).
* **Derived — faithful**: a mechanical, reproducible transform never edited by
  hand (beautified bundles). If a derived file drifted from its source, the
  protocol claims would rest on nothing.
* **Interpretation**: human reasoning, must be labelled as such.

Claim grades: **verified** (reproduced on hardware), **static** (read exactly out
of the binary), **inferred** (reasoned, testable, untested), **unknown** (named
gap).

Things that are NOT evidence, each of which caused a real mistake:

* an HTTP `200` (the API returns 200 with `success:false`);
* `ret: 0` on a motion call ("accepted", not "moved");
* a `ret` of `-4` ("frame received", not "failed");
* the vendor UI's position readout (stale by ~900 mm after a fault);
* a cached value (`get_servos_rigster` served error 0 for a silent joint);
* a single bus read (five different payloads in eight reads);
* an error byte of `59`/`62`/`66` (placeholder or corruption during bus faults).

The original work also published and retracted three theories: dead backup
cells, the meaning of the indicator lamps, and whether the RS485 adapter could
ever work on ARM64. The honest deck mentions the retractions.

# SLIDE-BY-SLIDE OUTLINE (follow this structure)

1. **Title** — "Reverse-engineering a robot arm with no vendor support";
   subtitle "Umbratek UTRA 6-axis · dead vendor software · verified motion".
2. **Outcome** — four stat cards: 6/6 joints verified, 0.19° worst error,
   144 endpoints mapped, 2.4 V root cause. Three bullets: what we started with,
   what exists now, and that two faults explained everything.
3. **The constraints** — vendor defunct; the app is a servo tool not a controller;
   production equipment that had to keep working; no schematic or spec. Callout:
   the rules of engagement (read-only first, E-stop in reach, never flash
   firmware to learn, record every observable).
4. **Method** — five boxes in a row (Decompile → Probe → Model → Verify →
   Document), plus the point that static analysis says what the vendor wrote,
   only the device says what it does.
5. **Architecture** — PC → control box → drives, with the interface labels on
   the arrows, and a 3-row table of interface / protocol / purpose. Callout:
   assuming 502 is Modbus was the expensive mistake.
6. **Stage 1 decompile** — the asar tree, the two commands, the REA-blocked-on-
   ARM64 detail, and the 171 KB one-liner → 9,540 lines. Callout: the app is a
   servo service tool with no motion control.
7. **Stage 2 protocol** — the frame table plus the verified TX/RX hex example,
   with the address swap annotated. Callout: this is in docs/02 with line
   references.
8. **Port 502** — the assumption, the silence, the Uxbus frame that answered,
   the 23-command sweep. Callout: cost of the assumption an hour, cost of
   checking one packet.
9. **Stage 3 API** — how 144 endpoints were recovered, the statefulness, and the
   feature-count table. Callout: classify before probing, or you will call
   reboot_system.
10. **Stage 3 servo tables** — the descriptor format with three example rows and
    the error table stopping at 41. Callout: codes 42 and 91 are still unnamed.
11. **Stage 4 verification** — the four claim grades as a table, the rule about
    not stacking inferences, and the three retracted theories.
12. **Calibration** — the 13 theory, why it was wrong, the shared cell, the
    verified sequence as a code line. Callout: 91 means reboot to apply.
13. **Root cause** — the 45.7 vs 48.1 V table, the symptom list, the fix. Callout:
    six drives never fail at once.
14. **Getting motion** — the five-line sequence, the silent no-op, and the
    warning about enabling while stopped.
15. **Results** — the six-joint table and the "worst case 0.19°" bullet.
16. **Evidence model** — the three classes and the not-evidence list.
17. **Deliverables** — documents, Python library, tools, generated indexes.
18. **Lessons and open questions** — port numbers lie; fault text lies; a silent
    API success is worse than an error; six simultaneous failures mean one cause.
    Then what is still unknown: code 42/91, ADRC semantics (read not written),
    Cartesian motion (mapped, unexecuted), controller internals (no source).
    Close on: the arm works, and the gaps are documented as gaps.

# OPTIONAL SECOND DECK

If asked for an operator guide instead, reuse the same design and produce 15
slides: prerequisites; safety rules; interface choice; reading state
(6+6 byte layout, codes 0/13/42); reading positions (the WebSocket snippet);
enabling (`axis 100`); the mandatory move order; verifying moves; Cartesian
caveats; calibration; troubleshooting table; the available tools; a complete
guarded example script; a Do/Don't page.

# WRITING RULES

* Past tense for what happened; present tense for how the system behaves.
* No marketing language. No "revolutionary", no "seamless".
* Every number must come from this prompt. If a number is not here, omit it
  rather than invent one.
* Keep caveats on the slide where they matter, not only in the notes.
* When describing a mistake, state it plainly and say what corrected it.
* Do not claim the vendor software was decompiled to source: it was a webpack
  bundle, beautified.
* Do not describe the arm as "fully documented": Cartesian motion and two error
  codes are explicitly unresolved.
* Speaker notes should sound spoken, and add detail that is not on the slide.

# QUALITY CHECKLIST BEFORE RETURNING

* 18 slides, 16:9, every slide has a title and speaker notes.
* No slide has more than ~45 words of body text.
* All code blocks fit without wrapping; all tables fit within the margins.
* Colour palette and fonts match the design system exactly.
* The three numbers 144, 70 and 0.19° appear correctly.
* Nothing claims verification for Cartesian motion, ADRC writing, or codes 42/91.
* The deck reads correctly if the audience has not seen the repository.
