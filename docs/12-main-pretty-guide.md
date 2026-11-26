# 12 — Reading `main.pretty.js`

A guide to the vendor's Electron main process: what it is, how it's built, where
everything lives, and how to trace a command from the UI down to the bytes on
the wire.

Companion file: **[`../main.pretty.index.md`](../main.pretty.index.md)** — a
generated index of every method, IPC handler and command descriptor with line
numbers. Regenerate with `node tools/gen_main_index.js`.

## 12.1 What this file is

| | |
|---|---|
| Artifact | `Umbratek_Assistant/resources/app.asar → dist/electron/main.js` |
| Original | webpack bundle, 171 KB, **one line** |
| This copy | `js-beautify` output, 9,540 lines, 389 KB |
| Manual edits | **none** — byte-for-byte the beautifier's output |
| Contains | the serial/socket protocol, servo command set, firmware flashing, 114 IPC handlers |
| Does **not** contain | arm motion, kinematics, path planning |

If you need to regenerate it:

```bash
npx -y @electron/asar extract "<install>\resources\app.asar" asar
npx -y js-beautify -f asar/dist/electron/main.js -o main.pretty.js
```

Keeping it unedited matters: it is evidence. Add notes in this file, not
comments in there.

## 12.2 Why it looks the way it does

Two transforms inflate it, and both hide the author's code:

**Babel down-levels `async` to ES5.** Regenerator turns each async function into
a `switch` state machine. 260 of them. Roughly 80% of the file is this
scaffolding.

```js
// author wrote
async function f() { const a = await step1(); return step2(a); }

// bundle contains (condensed)
value: function () {
  var e = w()(d.a.mark(function e() {
    return d.a.wrap(function (e) {
      for (;;) switch (e.prev = e.next) {
        case 0: return e.next = 2, step1();
        case 2: return e.context.sent, e.abrupt("return", step2(e.sent));
        case 4: case "end": return e.stop();
      }
    }, e);
  }));
}
```

Reading rule: `e.next = N, expr` means "call expr", `e.sent` means "its result",
`case "end": return e.stop()` means "function over".

**Classes are ES5 objects.** Every method is
`{ key: "name", value: function () {} }` inside an array passed to `A()`.

## 12.3 Structural map

| lines | block |
|---|---|
| 1–120 | polyfill helpers, Babel `q()` / `A()` class wrappers |
| 127–137 | **CRC-16/MODBUS** |
| 1655–1960 | serial transport (`O`) |
| 1900–2087 | UDP transport (`P`, port 5001) |
| 2087–2260 | TCP transport (`U`, port 6001) |
| 2259–2288 | **RS485 frame class** (`z`) |
| 2447–2480 | stream decoder (`ee`) |
| 2488–2521 | **CAN frame class** (`ie`) |
| 2522–2750 | CAN session + decoder (`oe`, `xe`) |
| 2753–2822 | **command descriptor table** (70 entries) |
| 2823–2854 | **servo error table** (0–41, with gaps) |
| 2864–5370 | **client** (`Xt`) — one method per command |
| 5374–5560 | firmware upload + `into_boot` |
| 5600–5830 | config file, connection setup |
| 5830–9540 | **114 IPC handlers** |

Line numbers are landmarks, not boundaries — webpack interleaves modules.

## 12.4 Trace a command end to end

Take "read the drive's position target" (cmd 48). The chain is:

**1. Descriptor.** Find `He` in the table (~line 2790):

```js
He = [48, 0, 4, 4, 0],
// [cmd, readTxLen, readRxLen, writeTxLen, writeRxLen]
```

Read sends 0 bytes, expects 4 back.

**2. Call site.** The method reads through the generic float helper:

```js
key: "get_pos_target"  ->  this.get_template_function(He, !0)
```

**3. Helper** (`get_template_function`, ~2968):

```js
this.__send(Lt, t)   // Lt = 0 = read
this.__pend(Lt, t)   // wait, validate
Buffer.from(a.data.slice(0, 4)).readFloatBE(0)
```

**4. Frame build.** `__send` fills the request pack from the descriptor, then
`protocol.send()` → `z.pack()`:

```js
[ master_id, slave_id,
  ((1 & state) << 7) + (127 & len),
  ((1 & rw)    << 7) + (127 & cmd),
  ...data ]  + crc16
```

**5. Wire.** `port.write(frame)` — serial, UDP or TCP depending on the
configured transport.

That five-step path is identical for all 70 commands; only the descriptor
changes. Which is why `docs/03` is essentially the descriptor table plus units.

## 12.5 Glossary of mangled names

| symbol | is |
|---|---|
| `d.a.mark` / `d.a.wrap` | regenerator runtime |
| `w()` | Babel `asyncToGenerator` |
| `R` | the CRC module (`R.crc_modbus`) |
| `C` | Node `buffer` |
| `g.a` | `Promise` |
| `B` | `serialport` |
| `I` | `net` / `dgram` |
| `z` / `H` / `ee` | RS485 frame / session / decoder |
| `ie` / `oe` / `xe` | CAN frame / session / decoder |
| `O` / `P` / `U` | serial / UDP / TCP transports |
| `Xt` | the client (all servo commands) |
| `Kt` | raw TCP console (`# …` text commands) |
| `It` | servo error-code table |
| `Lt` / `jt` | read / write (`rw` 0 / 1) |
| `we`, `ye`, `He`, `tt`… | command descriptor constants |
| `Nt` / `Dt` | read timeout (100 ms Win / 500 ms unix), long timeout (1000/5000) |

## 12.6 The two tables worth memorising

**Command descriptor** — `[cmd, readTxLen, readRxLen, writeTxLen, writeRxLen]`
at ~2753. This is the servo API. See `docs/03`.

**Error codes** — `It` at ~2823, 30 named codes spanning 0–41. Codes 42 and 91
are **not** in it; they were discovered live (`docs/09`).

## 12.7 What it deliberately does not do

Nothing in this file computes motion. Search for `kinematic`, `joint_pos`,
`move_line` — you get nothing. The application is a **servo service tool**:
tuning, calibration, firmware, and a passive monitor.

That is the single most important structural fact about the vendor software, and
the reason arm control had to come from the controller's HTTP API
(`docs/04`, `docs/10`).

## 12.8 Practical navigation

- Search **string literals**, not identifiers (`"pos_target"`, `"saved_parm"`,
  `"# NETIP"`). Names are mangled; strings are not.
- Use `main.pretty.index.md` to jump to a method, then read ±30 lines.
- `__send(Lt, …)` = read, `__send(jt, …)` = write.
- If a block looks like a `switch` with `case 0: … case "end":`, you're inside
  compiled async — read only the `e.next = N, expr` lines.
