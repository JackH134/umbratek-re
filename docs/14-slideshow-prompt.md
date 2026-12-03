# 14 — Prompt for generating the slide decks

Copy everything below into a fresh chat that has access to this repository.

> **Which prompt?** This one assumes the model can read the repo and asks for
> **both** decks. If the model has no filesystem access, use the self-contained
> [`15-prompt-standalone.md`](15-prompt-standalone.md) instead — it inlines every
> fact and covers one deck.

---

You are working in `C:\Users\jack\Documents\Default Project\umbratek-re`.

It is a reverse-engineering record for an **Umbratek UTRA 6-axis robot arm** whose
vendor software is dead. The arm now works: control is a Python client against
the controller's HTTP API at `192.168.1.84`, and the protocol was reconstructed
from the shipped Electron app (`main.pretty.js`) plus live probing.

## Your task

Produce two PowerPoint decks, each **built reproducibly by a script**:

| file | audience | content |
|---|---|---|
| `docs/reverse-engineering-umbratek.pptx` | engineers / reviewers | how it was reverse-engineered |
| `docs/using-the-arm.pptx` | operators | how to actually run the arm |

Do not hand-author slides in PowerPoint. Write build scripts.

## Read these first, in this order

1. `README.md` — outcome block and repository map.
2. `docs/13-evidence-model.md` — **obey its claim grades**; this governs what may be asserted.
3. `docs/01-system-architecture.md`, `docs/04-controller-http-api.md`,
   `docs/09-calibration.md`, `docs/10-python-control-guide.md`,
   `docs/12-main-pretty-guide.md` — source material.
4. `docs/08-verification-and-unknowns.md` — what is verified vs inferred vs unknown.
5. `tools/slides/build_slides.js` and `tools/slides/build_usage_slides.js` —
   the existing decks. Reuse their helpers and design tokens; do not redesign.

## Content rules (non-negotiable)

- **Facts only from the repository.** If `docs/08` marks something `inferred`
  or `unknown`, the slide must say so in the same breath.
- **Never present a planned or unverified feature as working.** Cartesian motion
  (`move_line`, `move_lineb`, `move_gohome`) is currently *mapped but not
  executed* — that distinction has to survive onto the slide.
- **Keep the failure modes.** They are the most valuable content:
  - `ret: 0` means "accepted", not "moved"
  - the UI pose was stale by ~900 mm after a fault
  - port 502 is Uxbus, **not** Modbus
  - error 13 means invalid calibration data, **not** a flat battery
  - `get_servo_msg` is 6 comm + 6 error bytes, not twelve drives
- **Speaker notes on every slide**, 1–3 sentences, spoken voice, no bullet echo.

## Toolchain

- Node.js + **pptxgenjs** (pure JS).
  Do **not** use python-pptx: its `lxml` dependency has no win-arm64 wheel on
  this machine and fails to build.
- `cd tools/slides && npm install pptxgenjs`
- One build script per deck; the script writes to `../../docs/<name>.pptx`.
- Commit `package.json` + `package-lock.json`; `node_modules/` is gitignored.

## Design system — match the existing decks exactly

- `pptx.layout = 'LAYOUT_16x9'`; `W = 10`, `H = 5.625` inches.
- Tokens: `INK #0F2B46`, `ACCENT #1A73E8`, `MUTED #5B6B7F`, `RULE #D7DEE6`,
  `CODE_BG #F2F5F8`, `WARN #B45309`, `GOOD #1B7F3B`.
- Fonts: `Segoe UI` for prose, `Consolas` for code.
- Title slide: `INK` background, 44 pt white title, accent rule at `y = 3.55`.
- Content slide: white; 0.09" accent bar across the top; kicker 10 pt uppercase,
  `charSpacing: 1.2`; title 26 pt bold at `y ≈ 0.5`.
- Helper functions to re-implement (copy from the existing scripts):
  `slide(title, kicker)`, `bullets()`, `code()`, `callout()`, `warn()`,
  `table()`, `footer(pageNumber)`.
- **Native shapes only — no images.** Nothing to break when the deck moves.
- Density: max ~5 bullets per slide, body 11–15 pt, code 8.8–11 pt, tables 10–12 pt.

## Deck A — "how it was done" (18 slides)

1. Title
2. Outcome — 6/6 joints, 0.19°, 144 endpoints, 2.4 V (four stat cards)
3. Constraints and rules of engagement
4. Method — five stages diagram (Decompile → Probe → Model → Verify → Document)
5. What the system actually is — three interfaces diagram
6. Stage 1: decompiling the asar; why the analysis tool was blocked on ARM64
7. Stage 2: the Uxbus frame, CRC, and the address swap
8. Port 502 is not Modbus (the unlocking finding)
9. Stage 3: 144 HTTP endpoints recovered from the web bundle
10. Stage 3: servo command table + error table, and their gaps
11. Stage 4: the verification loop and claim grades
12. Calibration discovery — 13 → 91 → reboot → 0
13. Root cause — the 2.4 V drop at J5
14. Getting motion — the mandatory call order and the silent no-op
15. Results — all six joints, commanded vs measured
16. Evidence model — provenance, hashes, what is *not* evidence
17. Deliverables
18. Lessons + what is still open

## Deck B — "how to use it" (15 slides)

1. Title
2. Prerequisites — network, `pip install requests websocket-client`, first connect
3. Safety rules (E-stop, no soft limits, verify pose, verify motion, stop+disable)
4. Which interface for which task
5. Read state — `get_servo_msg` layout, codes 0 / 13 / 42
6. Read positions — the pure-Python WebSocket snippet
7. Enabling — `axis 100` = all six; silent refusal for faulted joints
8. Move a joint — the exact five-step order
9. Verify every move — poll feedback to tolerance
10. Cartesian moves — mapped, unverified, how to try safely
11. Calibration — when a joint reports 13
12. Troubleshooting table (8 rows)
13. Tools already in `tools/`
14. A complete, safe session — copy-paste script with `try/finally`
15. Do / Don't summary + doc pointers

## Build and verify

```bash
cd tools/slides
node build_slides.js
node build_usage_slides.js
cd ../..
python tools/slides/check_deck.py docs/reverse-engineering-umbratek.pptx
python tools/slides/check_deck.py docs/using-the-arm.pptx
python tools/qa_docs.py
```

Acceptance: expected slide counts, every slide has text, **no U+FFFD**, speaker
notes present, `qa_docs.py` reports no broken links.

## Gotchas learned the hard way

- **PowerShell eats backticks.** Never inline JS or Python containing `` ` `` via
  `python -c` / `node -e`; write a file instead.
- **Console encoding.** Printing `→`, `°` or `—` from Python on this box raises
  `UnicodeEncodeError` (cp1252). Use `sys.stdout.reconfigure(encoding="utf-8")`.
- **pptxgenjs table syntax.** Rows are arrays — one stray `}` instead of `]`
  throws a syntax error with a useless-looking line number.
- **No renderer installed.** LibreOffice and PowerPoint are absent, so you can
  verify structure but *not* rendered layout. Say so when you report back.
- **Overflow risk.** Long bullets spill; keep to the sizes above or split slides.
- `check_deck.py` takes the deck path as its first argument.

## Definition of done

- Both decks rebuild from scratch with one command each.
- `check_deck.py` reports zero problems for both.
- Every claim on a slide is traceable to a file in `docs/`.
- `README.md` links both decks; `tools/INDEX.md` regenerated.
- Committed and pushed.
