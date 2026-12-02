/**
 * Build the reverse-engineering deck.
 *   node build_slides.js
 * Output: ../../docs/reverse-engineering-umbratek.pptx
 */
const path = require('path');
const PptxGenJS = require('pptxgenjs');

const OUT = path.resolve(__dirname, '..', '..', 'docs', 'reverse-engineering-umbratek.pptx');

const INK = '0F2B46';
const ACCENT = '1A73E8';
const MUTED = '5B6B7F';
const CODE_BG = 'F2F5F8';
const RULE = 'D7DEE6';
const GOOD = '1B7F3B';
const WARN = 'B45309';

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_16x9';
pptx.author = 'Jack Heroux';
pptx.company = 'umbratek-re';
pptx.title = 'Reverse-engineering a robot arm with no vendor support';
pptx.subject = 'Umbratek UTRA 6-axis arm';

const W = 10, H = 5.625;

/* ---------- helpers ---------- */

function slide(title, kicker) {
  const s = pptx.addSlide();
  s.background = { color: 'FFFFFF' };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: W, h: 0.09, fill: { color: ACCENT }, line: { color: ACCENT } });
  if (kicker) {
    s.addText(kicker.toUpperCase(), {
      x: 0.55, y: 0.26, w: 8.9, h: 0.25, fontSize: 10, bold: true, color: ACCENT,
      charSpacing: 1.2, fontFace: 'Segoe UI',
    });
  }
  s.addText(title, {
    x: 0.55, y: kicker ? 0.5 : 0.34, w: 8.9, h: 0.6, fontSize: 26, bold: true,
    color: INK, fontFace: 'Segoe UI', valign: 'top',
  });
  return s;
}

function bullets(s, items, opts = {}) {
  const y = opts.y ?? 1.35;
  const size = opts.size ?? 15;
  return s.addText(
    items.map((t) => (typeof t === 'string' ? { text: t } : t)),
    {
      x: opts.x ?? 0.6, y, w: opts.w ?? 8.8, h: opts.h ?? 3.6,
      fontSize: size, color: opts.color ?? INK, fontFace: 'Segoe UI',
      bullet: { code: '2022', indent: 14 }, lineSpacingMultiple: 1.15,
      valign: 'top', paraSpaceAfter: opts.gap ?? 7,
    },
  );
}

function code(s, text, opts = {}) {
  const { x = 0.6, y = 1.4, w = 8.8, h = 1.6, size = 11 } = opts;
  s.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h, fill: { color: CODE_BG }, line: { color: RULE }, rectRadius: 0.05,
  });
  s.addText(text, {
    x: x + 0.12, y: y + 0.08, w: w - 0.24, h: h - 0.16,
    fontSize: size, fontFace: 'Consolas', color: INK, valign: 'top', lineSpacingMultiple: 1.0,
  });
}

function callout(s, text, opts = {}) {
  const { x = 0.6, y = 4.45, w = 8.8, h = 0.55, color = ACCENT } = opts;
  s.addShape(pptx.ShapeType.rect, { x, y, w, h, fill: { color: 'EAF2FE' }, line: { color: 'C7DBFB' } });
  s.addShape(pptx.ShapeType.rect, { x, y, w: 0.06, h, fill: { color }, line: { color } });
  s.addText(text, {
    x: x + 0.16, y: y + 0.03, w: w - 0.28, h: h - 0.06, fontSize: 12.5, color: INK,
    fontFace: 'Segoe UI', valign: 'middle', bold: false,
  });
}

function table(s, rows, opts = {}) {
  s.addTable(rows, {
    x: opts.x ?? 0.6, y: opts.y ?? 1.4, w: opts.w ?? 8.8,
    colW: opts.colW, fontSize: opts.size ?? 12, fontFace: 'Segoe UI', color: INK,
    border: { type: 'solid', color: RULE, pt: 0.5 },
    autoPage: false,
    valign: 'middle',
  });
}

function notes(s, text) { s.addNotes(text); }

function footer(s, n) {
  s.addText(`umbratek-re · reverse-engineering record`, {
    x: 0.55, y: H - 0.34, w: 6, h: 0.22, fontSize: 9, color: MUTED, fontFace: 'Segoe UI',
  });
  s.addText(String(n), {
    x: W - 1.0, y: H - 0.34, w: 0.5, h: 0.22, fontSize: 9, color: MUTED,
    fontFace: 'Segoe UI', align: 'right',
  });
}

/* ---------- 1. title ---------- */
{
  const s = pptx.addSlide();
  s.background = { color: INK };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 3.55, w: W, h: 0.05, fill: { color: ACCENT }, line: { color: ACCENT } });
  s.addText('Reverse-engineering a robot arm\nwith no vendor support', {
    x: 0.7, y: 1.15, w: 8.6, h: 1.9, fontSize: 38, bold: true, color: 'FFFFFF',
    fontFace: 'Segoe UI', lineSpacingMultiple: 1.05,
  });
  s.addText('Umbratek UTRA 6-axis arm · dead vendor software · verified motion', {
    x: 0.7, y: 3.75, w: 8.6, h: 0.5, fontSize: 15, color: '9FC3F0', fontFace: 'Segoe UI',
  });
  s.addText('December 2026', {
    x: 0.7, y: 4.35, w: 4, h: 0.35, fontSize: 12, color: '6B8FB8', fontFace: 'Segoe UI',
  });
  notes(s, 'One-line summary: the vendor is gone, the software is a servo tuning tool rather than an arm controller, and the robot now runs from a Python API with all six joints verified.');
}

/* ---------- 2. outcome ---------- */
{
  const s = slide('Outcome', 'executive summary');
  const stats = [
    ['6 / 6', 'joints verified moving\nunder software command'],
    ['0.19°', 'worst tracking error\non a commanded move'],
    ['144', 'HTTP endpoints mapped,\nclassified by feature'],
    ['2.4 V', 'voltage drop that caused\nalmost every symptom'],
  ];
  stats.forEach(([big, small], i) => {
    const x = 0.6 + i * 2.25;
    s.addShape(pptx.ShapeType.roundRect, {
      x, y: 1.35, w: 2.05, h: 1.7, fill: { color: 'F7F9FB' }, line: { color: RULE }, rectRadius: 0.06,
    });
    s.addText(big, { x, y: 1.5, w: 2.05, h: 0.6, fontSize: 26, bold: true, color: ACCENT, align: 'center', fontFace: 'Segoe UI' });
    s.addText(small, { x: x + 0.1, y: 2.15, w: 1.85, h: 0.75, fontSize: 10.5, color: MUTED, align: 'center', fontFace: 'Segoe UI' });
  });
  bullets(s, [
    'Started with: a working robot, an Electron app nobody supports, and no documentation.',
    'Ended with: a Python client, a protocol reference, and a repaired arm — no parts replaced.',
    'Two faults accounted for everything: invalid calibration data and one marginal connector.',
  ], { y: 3.3, h: 1.2, size: 13.5 });
  footer(s, 2);
  notes(s, 'The headline: nothing was broken in the way it appeared. Three joints needed calibration; the rest of the chaos was one connector.');
}

/* ---------- 3. constraints ---------- */
{
  const s = slide('The constraints', 'why this was not a normal integration job');
  bullets(s, [
    { text: 'Vendor defunct — no support, no SDK, no credentials for the controller.', options: { bullet: { code: '2022' } } },
    { text: 'The shipped app is not what it appears: a servo-drive tuning tool, not an arm controller.', options: { bullet: { code: '2022' } } },
    { text: 'The arm is production equipment — it had to keep working, and stay safe while being investigated.', options: { bullet: { code: '2022' } } },
    { text: 'No schematic, no register map, no protocol spec.', options: { bullet: { code: '2022' } } },
  ], { y: 1.4, h: 1.9 });
  callout(s, 'Rules of engagement: read-only first · E-stop in reach · never flash firmware to learn · record every observable.', { y: 3.45 });
  bullets(s, [
    'Everything below is measured on the live machine or read out of the vendor binary — no guessing presented as fact.',
  ], { y: 4.2, h: 0.8, size: 12.5, color: MUTED });
  footer(s, 3);
  notes(s, 'The discipline matters more than the cleverness. The rule "read-only first" is what kept the arm working through a day of probing.');
}

/* ---------- 4. method ---------- */
{
  const s = slide('Method', 'five stages, repeated');
  const stages = [
    ['1  Decompile', 'extract the shipped\nElectron app'],
    ['2  Probe', 'ask the live device\nwhat it supports'],
    ['3  Model', 'turn observations into\na protocol description'],
    ['4  Verify', 'reproduce every claim\nagainst the hardware'],
    ['5  Document', 'write it down with\nevidence grades'],
  ];
  stages.forEach(([t, d], i) => {
    const x = 0.5 + i * 1.87;
    s.addShape(pptx.ShapeType.roundRect, { x, y: 1.45, w: 1.72, h: 1.25, fill: { color: i % 2 ? 'F7F9FB' : 'EAF2FE' }, line: { color: RULE }, rectRadius: 0.05 });
    s.addText(t, { x, y: 1.55, w: 1.72, h: 0.3, fontSize: 12, bold: true, color: INK, align: 'center', fontFace: 'Segoe UI' });
    s.addText(d, { x: x + 0.06, y: 1.9, w: 1.6, h: 0.7, fontSize: 9.5, color: MUTED, align: 'center', fontFace: 'Segoe UI' });
    if (i < 4) s.addText('→', { x: x + 1.68, y: 1.9, w: 0.2, h: 0.3, fontSize: 14, color: ACCENT, align: 'center' });
  });
  bullets(s, [
    'Static analysis tells you what the vendor wrote. Only the device tells you what it does.',
    'Every stage produced an artifact: a bundle, a frame capture, a table, a test, a document.',
    'When the two disagreed, the device won — twice that exposed a wrong theory.',
  ], { y: 3.0, h: 1.3, size: 13 });
  callout(s, 'The loop is cheap because each stage is read-only until stage 4, and stage 4 is bounded by the E-stop.', { y: 4.45 });
  footer(s, 4);
  notes(s, 'Emphasise the feedback loop: probing corrected the model, and the model told us what to probe next.');
}

/* ---------- 5. architecture ---------- */
{
  const s = slide('What the system actually is', 'three independent interfaces');
  // boxes
  s.addShape(pptx.ShapeType.roundRect, { x: 0.6, y: 1.5, w: 2.3, h: 1.15, fill: { color: 'F7F9FB' }, line: { color: RULE }, rectRadius: 0.05 });
  s.addText('PC', { x: 0.6, y: 1.6, w: 2.3, h: 0.3, bold: true, fontSize: 13, align: 'center', fontFace: 'Segoe UI' });
  s.addText('vendor app\n+ our Python client', { x: 0.6, y: 1.95, w: 2.3, h: 0.6, fontSize: 10, color: MUTED, align: 'center', fontFace: 'Segoe UI' });

  s.addShape(pptx.ShapeType.roundRect, { x: 3.85, y: 1.5, w: 2.6, h: 1.15, fill: { color: 'EAF2FE' }, line: { color: 'C7DBFB' }, rectRadius: 0.05 });
  s.addText('Control box 192.168.1.84', { x: 3.85, y: 1.6, w: 2.6, h: 0.3, bold: true, fontSize: 12, align: 'center', fontFace: 'Segoe UI' });
  s.addText('x86J1900 · Ubuntu · Python 3.6\nFlask dashboard + Uxbus master', { x: 3.85, y: 1.95, w: 2.6, h: 0.6, fontSize: 9.5, color: MUTED, align: 'center', fontFace: 'Segoe UI' });

  s.addShape(pptx.ShapeType.roundRect, { x: 7.4, y: 1.5, w: 2.0, h: 1.15, fill: { color: 'F7F9FB' }, line: { color: RULE }, rectRadius: 0.05 });
  s.addText('ADRA drives', { x: 7.4, y: 1.6, w: 2.0, h: 0.3, bold: true, fontSize: 13, align: 'center', fontFace: 'Segoe UI' });
  s.addText('J1 … J6\nRS485 daisy chain', { x: 7.4, y: 1.95, w: 2.0, h: 0.6, fontSize: 10, color: MUTED, align: 'center', fontFace: 'Segoe UI' });

  s.addText('HTTP :80\nUxbus TCP :502\nWebSocket :13666', { x: 2.95, y: 1.55, w: 0.85, h: 1.0, fontSize: 7.5, color: ACCENT, align: 'center', fontFace: 'Segoe UI' });
  s.addText('RS485', { x: 6.5, y: 1.85, w: 0.85, h: 0.3, fontSize: 8, color: ACCENT, align: 'center', fontFace: 'Segoe UI' });

  table(s, [
    ['interface', 'speaks', 'used for'],
    ['HTTP :80', 'JSON (144 endpoints)', 'control, config, telemetry, calibration'],
    ['TCP :502', 'Uxbus binary — not Modbus', 'controller identity, state, aggregates'],
    ['RS485', 'same Uxbus frames', 'individual drives (daisy-chained)'],
  ], { y: 3.05, size: 11, colW: [1.7, 2.9, 4.2] });
  callout(s, 'The single most expensive mistake to avoid: assuming :502 is Modbus because of the port number.', { y: 4.5 });
  footer(s, 5);
  notes(s, 'Three interfaces that are often confused. The app only ever used the first two; the servo docs came from its use of the third.');
}

/* ---------- 6. decompile ---------- */
{
  const s = slide('Stage 1 — decompiling the app', 'it is an asar, not a binary');
  code(s, `resources/app.asar            34.5 MB  (archive)
  dist/electron/main.js       174 KB   (1 line, webpack)
  dist/electron/renderer.js  1.22 MB   (UI)

npx @electron/asar extract app.asar asar
npx js-beautify -f main.js -o main.pretty.js`, { y: 1.35, h: 1.62, size: 10.5 });
  bullets(s, [
    'REA (our analysis tool) refused: its native controls need Windows x64 — this is an ARM64 VM.',
    'So: manual extraction, then beautify. 1 line of 171 KB became 9,540 readable lines.',
    '80% of that is Babel/regenerator scaffolding — 260 async state machines, not protocol logic.',
  ], { y: 3.1, h: 1.2, size: 12.5 });
  callout(s, 'What the app is: a servo-drive service tool — tuning, calibration, firmware — with no motion control at all.', { y: 4.45 });
  footer(s, 6);
  notes(s, 'The frustrating part: the tool we wanted to use was blocked by an architecture check, not by encryption. The bundle was plain JavaScript all along.');
}

/* ---------- 7. protocol ---------- */
{
  const s = slide('Stage 2 — the protocol, from the bundle', 'Uxbus: 4-byte header, CRC, 7-bit fields');
  table(s, [
    ['offset', 'field', 'meaning'],
    ['0', 'master_id', '0xAA from the PC'],
    ['1', 'slave_id', 'target device 1–125'],
    ['2', 'flags', '(state << 7) | len'],
    ['3', 'cmd_rw', '(rw << 7) | cmd'],
    ['4…', 'data', 'len − 1 bytes'],
    ['last 2', 'CRC', 'CRC-16/MODBUS, low byte first'],
  ], { y: 1.3, size: 11, colW: [1.2, 1.6, 6.0], h: 2.2 });
  code(s, `TX  aa 01 01 02 f0 6d
RX  01 aa 95 02 "b32a20985c2022-08-29" 3d f8
        ^^ ^^  address bytes SWAPPED in the reply`,
    { x: 5.15, y: 1.35, w: 4.25, h: 1.35, size: 9.5 });
  bullets(s, [
    'Verified against the live controller, not just read: the reply layout is why naive clients time out.',
    'CRC confirmed with the vendor\'s own hard-coded test frame before trusting our implementation.',
  ], { x: 5.15, y: 2.85, w: 4.25, h: 1.4, size: 11 });
  callout(s, 'Frame layout, CRC and addressing are now in docs/02 with line references into the bundle.', { y: 4.5 });
  footer(s, 7);
  notes(s, 'The address swap is the detail that breaks every hand-written client. Requests are AA <id>; replies are <id> AA.');
}

/* ---------- 8. 502 ---------- */
{
  const s = slide('The finding that unlocked everything', 'port 502 is not Modbus');
  bullets(s, [
    'Port 502 is the Modbus/TCP port — so the first assumption was that the controller was a Modbus slave.',
    'Modbus function codes got no reply at all: the connection accepted, then silence.',
    'Sending a Uxbus frame to 502 produced a valid answer: the controller\'s firmware "b32a20985c2022-08-29".',
    'A 128-command read-only sweep then mapped its own command set — 23 commands answered.',
  ], { y: 1.4, h: 2.1, size: 13.5 });
  code(s, `TX  AA 01 01 01 B0 6C              # get_uuid, Uxbus framing
RX  01 AA 92 01 "00:e0:4c:68:00:1a" BF B2`,
    { y: 3.55, h: 0.72, size: 10.5 });
  callout(s, 'Cost of the assumption: an hour. Cost of checking it: one packet.', { y: 4.5 });
  footer(s, 8);
  notes(s, 'A good example of a port number creating a false model. The fix was to stop trusting the label and send the protocol we had.');
}

/* ---------- 9. http api ---------- */
{
  const s = slide('Stage 3 — the 144-endpoint HTTP API', 'the real control surface was in the web UI');
  bullets(s, [
    'The controller serves a Vue dashboard on :80. Its bundle contains every call the UI makes.',
    'Pattern-matching vr("POST", "/api/…") recovered 144 endpoints with their parameters.',
    'The API is stateful — connect first — and returns 200 with success:false on failure.',
  ], { y: 1.4, h: 1.6, size: 13 });
  table(s, [
    ['feature', 'endpoints', 'feature', 'endpoints'],
    ['motion', '29', 'blocky', '11'],
    ['servo / tool', '19', 'system', '8'],
    ['upgrade', '17', 'io', '7'],
    ['network', '14', 'files / gcode', '6'],
    ['paint', '14', 'control / photo', '4'],
  ], { y: 3.05, size: 10.5, colW: [2.2, 1.2, 2.2, 1.2], w: 6.8 });
  callout(s, 'Classified before probing: a blind sweep would have called reboot_system, runGcode and deleteFile.', { y: 4.5 });
  footer(s, 9);
  notes(s, 'Reading the UI bundle gave us the API without touching the device — the only hardware interaction needed was confirming which endpoints this firmware actually implements.');
}

/* ---------- 10. static tables ---------- */
{
  const s = slide('Stage 3 — the servo layer, from static analysis', 'two tables that define the drives');
  bullets(s, [
    'A 70-entry command descriptor table: [cmd, readTxLen, readRxLen, writeTxLen, writeRxLen].',
    'An error table with 30 named codes spanning 0–41 — with gaps.',
    'Both transcribed into docs/03 and servo-commands.tsv, one line per operation.',
  ], { y: 1.4, h: 1.55, size: 13 });
  code(s, `we = [1,  0, 12, null, null]   # get_uuid     read 0, expect 12
He = [48, 0,  4,    4,    0]   # pos_target   read 4 / write 4
St = [124, null, null, 5, 1]   # firmware start (5 bytes)`,
    { y: 3.0, h: 1.05, size: 10.5 });
  callout(s, 'The table stops at 41. Codes 42 and 91 were discovered live — and are therefore still unnamed.', { y: 4.4, color: WARN });
  footer(s, 10);
  notes(s, 'Static analysis is exact but bounded: it tells you what this build implements, and its own gaps tell you where live discovery has to take over.');
}

/* ---------- 11. verification loop ---------- */
{
  const s = slide('Stage 4 — the verification loop', 'what we accepted as proof');
  table(s, [
    ['grade', 'requires', 'example'],
    ['verified', 'reproduced on the live device,\nobservable recorded', 'reply swaps address bytes:\nRX 01 AA 95 02 …'],
    ['static', 'read exactly out of the vendor binary', 'descriptor table has\n70 entries'],
    ['inferred', 'reasoned, testable, not yet tested', 'cmd 80 is the TCP pose\nin mm + rad'],
    ['unknown', 'named gap, with the reason', 'meaning of code 42'],
  ], { y: 1.35, size: 10.5, colW: [1.3, 3.2, 3.3], w: 7.8 });
  bullets(s, [
    'One inference never becomes the premise for another without saying so.',
    'Where a failure mode could not be excluded, the claim was downgraded, not smoothed over.',
  ], { y: 3.9, h: 0.9, size: 12 });
  callout(s, 'Three wrong theories were published and then retracted in the docs: dead cells, LED meaning, adapter support.');
  footer(s, 11);
  notes(s, 'This grading is the reason the documentation can be trusted: it is explicit about what is guesswork. It also records our own wrong turns rather than hiding them.');
}

/* ---------- 12. calibration ---------- */
{
  const s = slide('The calibration discovery', 'error 13 was not a battery');
  bullets(s, [
    'Three joints reported error 13. The drive\'s own text says "plug in the battery and calibrate".',
    'First theory: flat backup cells. Power-cycling kept the error — which looked like confirmation.',
    'It was wrong. The arm has one shared 3 V cell; J1–J4 held their references, so the cell was fine.',
    'Error 13 means "calibration data invalid for this drive" — repaired by calibrating, nothing else.',
  ], { y: 1.4, h: 2.15, size: 13 });
  code(s, `13  →  cal_multi  →  drive drops off bus ~10 s  →  91  →  POWER CYCLE  →  0`,
    { y: 3.65, h: 0.65, size: 11 });
  callout(s, '91 means "calibration written, reboot to apply". Re-issuing cal_multi at 91 is counterproductive.', { y: 4.45 });
  footer(s, 12);
  notes(s, 'The sequence was verified three times, and the result survived later power cycles with no parts replaced. That is what killed the battery theory.');
}

/* ---------- 13. root cause ---------- */
{
  const s = slide('Root cause: a 2.4 V drop', 'one connector explained the chaos');
  table(s, [
    ['path', 'J6 bus voltage'],
    ['through J5\'s pass-through', '45.7 V'],
    ['bypassing J5', '48.1 V'],
  ], { y: 1.35, size: 12, colW: [3.4, 2.2], w: 5.6 });
  bullets(s, [
    'A resistive pass-through at J5 cost 2.4 V and corrupted the RS485 differential pair.',
    'Symptoms it produced: joints vanishing, impossible error bytes (62, 64, −66), the controller\'s poller wedging, calibration commands half-delivering, and a UI pose 900 mm wrong.',
    'Fix: reseat the connector. No component replaced.',
  ], { y: 2.0, x: 6.3, w: 3.3, h: 3.0, size: 11.5 });
  callout(s, 'Six drives never fail at once. A simultaneous dropout is always the trunk, the power rail, or the controller.', { y: 3.55 });
  footer(s, 13);
  notes(s, 'This is the classic intermittent: fine at idle, corrupt under load. It wasted hours because it presented as five different faults.');
}

/* ---------- 14. motion ---------- */
{
  const s = slide('Getting motion', 'the order of two calls decides everything', );
  code(s, `set_motion_en(100, 1)          # enable all six   -> ables = 63
set_state(0)                   # resume
set_joint_pos(pos, velo, acc)  # move IMMEDIATELY after resume
set_state(4)                   # stop
set_motion_en(100, 0)          # disable`, { y: 1.4, h: 1.6, size: 11 });
  bullets(s, [
    'set_state(0) must be the last call before the move. Issued earlier it is swallowed.',
    'The failure mode is silent: set_joint_pos returns {"ret":0,"success":true} and nothing moves.',
    'ret: 0 means "accepted", never "moved" — always confirm with joint feedback.',
  ], { y: 3.15, h: 1.2, size: 12.5 });
  callout(s, 'Enabling while stopped and idling corrupts the controller state: feedback zeroes, all lamps flash. Power-cycle.', { y: 4.45, color: WARN });
  footer(s, 14);
  notes(s, 'A silent no-op on a robot is the most dangerous class of bug: the API tells you it worked.');
}

/* ---------- 15. results ---------- */
{
  const s = slide('Results', 'all six joints, measured');
  table(s, [
    ['joint', 'commanded', 'measured', 'error'],
    ['J1', '+0.0260 rad', '+0.0244', '0.0016'],
    ['J2', '+0.0260', '+0.0260', '0.0000'],
    ['J3', '+0.0260', '+0.0226', '0.0034'],
    ['J4', '+0.0260', '+0.0260', '0.0000'],
    ['J5', '+0.0260', '+0.0231', '0.0029'],
    ['J6', '+0.0260', '+0.0243', '0.0017'],
  ], { y: 1.35, size: 11, colW: [1.2, 2.0, 1.8, 1.4], w: 6.4 });
  bullets(s, [
    'Controller error back to 0 · all six drives error 0.',
    'Pose tracking correct against the physical arm.',
    'Worst case 0.0034 rad ≈ 0.19°.',
  ], { x: 7.3, y: 1.5, w: 2.4, h: 2.4, size: 11 });
  callout(s, 'Each joint was nudged 1.5° and returned, one at a time, with a before/after read.', { y: 4.5 });
  footer(s, 15);
  notes(s, 'This is the slide that proves the whole chain: command in, motion out, measurement back.');
}

/* ---------- 16. evidence ---------- */
{
  const s = slide('How the claims stay checkable', 'evidence model');
  table(s, [
    ['class', 'what it is', 'example'],
    ['primary', 'bytes from the device or the vendor binary', 'app.asar, HTTP bodies, frames'],
    ['derived', 'mechanical transform, never hand-edited', 'main.pretty.js'],
    ['interpretation', 'reasoned; must be labelled', '"42 = enabled"'],
  ], { y: 1.35, size: 11, colW: [1.7, 4.2, 2.9], w: 8.8 });
  bullets(s, [
    'Derived files are byte-identical to their generator output; SHA-256 recorded for every artifact.',
    'That is why the bundle was never annotated inline — a guide and a generated index were written beside it instead.',
    'Not evidence: a 200 response, ret: 0 on a move, a UI readout, a cached value, a single bus read.',
  ], { y: 2.85, h: 1.5, size: 12 });
  callout(s, 'docs/13 defines the classes, the chain of custody and the weakness list for this evidence base.', { y: 4.5 });
  footer(s, 16);
  notes(s, 'The point of the evidence model is that a sceptical reader can re-run the transforms and check the claims instead of trusting prose.');
}

/* ---------- 17. deliverables ---------- */
{
  const s = slide('Deliverables', 'what exists now that did not before');
  table(s, [
    ['artifact', 'contents'],
    ['docs/01–13', 'architecture, protocol, 144 endpoints, servo commands, register map,\ncalibration, RS485, Python guide, endpoint matrix, reading guide, evidence model'],
    ['client/umbratek', 'Python library + CLI: Uxbus codec, controller, servo, HTTP API'],
    ['tools/', '93 scripts: joint sweep, guarded homing, calibration, diagnostics'],
    ['indexes', 'main.pretty.index.md (line-level), tools/INDEX.md (one line per script)'],
  ], { y: 1.4, size: 10.5, colW: [2.2, 6.6], w: 8.8 });
  callout(s, 'Everything is public, reproducible, and derived from the shipped binary plus live observation.', { y: 4.5 });
  footer(s, 17);
  notes(s, 'Roughly: 13 documents, a working library, and the diagnostic toolkit that produced them.');
}

/* ---------- 18. lessons / open ---------- */
{
  const s = slide('Lessons and what is still open', 'honest close');
  bullets(s, [
    { text: 'Port numbers lie. Test the protocol, not the label.', options: { bullet: { code: '2022' } } },
    { text: 'Fault text lies too. "Plug in the battery" cost hours; the fix was calibration.', options: { bullet: { code: '2022' } } },
    { text: 'A silent API success is worse than an error. Verify with the physical observable.', options: { bullet: { code: '2022' } } },
    { text: 'Six simultaneous failures mean one shared cause — never six.', options: { bullet: { code: '2022' } } },
  ], { y: 1.35, h: 1.9, size: 13 });
  s.addText('Still open', { x: 0.6, y: 3.3, w: 3, h: 0.3, fontSize: 13, bold: true, color: WARN, fontFace: 'Segoe UI' });
  bullets(s, [
    'Meaning of codes 42 and 91 — outside the vendor\'s own table.',
    'ADRC/PID register semantics — read, not written.',
    'Cartesian motion (move_line/move_gohome) — mapped, unexecuted.',
    'Controller internals — no source, no SSH credentials.',
  ], { y: 3.6, h: 1.3, size: 11.5 });
  callout(s, 'The arm works. The gaps above are documented as gaps rather than filled with guesses.', { y: 4.55 });
  footer(s, 18);
  notes(s, 'End on the discipline: the value is not that we know everything, it is that the unknowns are named precisely enough to be closed later.');
}

pptx.writeFile({ fileName: OUT }).then((f) => {
  console.log('wrote', f);
}).catch((e) => {
  console.error('FAILED', e);
  process.exit(1);
});
