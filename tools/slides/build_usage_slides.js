/**
 * Build the "how to use it" deck.
 *   node build_usage_slides.js
 * Output: ../../docs/using-the-arm.pptx
 */
const path = require('path');
const PptxGenJS = require('pptxgenjs');

const OUT = path.resolve(__dirname, '..', '..', 'docs', 'using-the-arm.pptx');

const INK = '0F2B46';
const ACCENT = '1A73E8';
const MUTED = '5B6B7F';
const CODE_BG = 'F2F5F8';
const RULE = 'D7DEE6';
const WARN = 'B45309';
const GOOD = '1B7F3B';

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_16x9';
pptx.author = 'Jack Heroux';
pptx.title = 'Using the UTRA arm';
pptx.subject = 'Operator guide';

const W = 10, H = 5.625;

function slide(title, kicker) {
  const s = pptx.addSlide();
  s.background = { color: 'FFFFFF' };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: W, h: 0.09, fill: { color: ACCENT }, line: { color: ACCENT } });
  if (kicker) {
    s.addText(kicker.toUpperCase(), { x: 0.55, y: 0.26, w: 8.9, h: 0.25, fontSize: 10, bold: true, color: ACCENT, charSpacing: 1.2, fontFace: 'Segoe UI' });
  }
  s.addText(title, { x: 0.55, y: kicker ? 0.5 : 0.34, w: 8.9, h: 0.6, fontSize: 26, bold: true, color: INK, fontFace: 'Segoe UI', valign: 'top' });
  return s;
}

function bullets(s, items, opts = {}) {
  return s.addText(items.map((t) => (typeof t === 'string' ? { text: t } : t)), {
    x: opts.x ?? 0.6, y: opts.y ?? 1.35, w: opts.w ?? 8.8, h: opts.h ?? 3.6,
    fontSize: opts.size ?? 15, color: opts.color ?? INK, fontFace: 'Segoe UI',
    bullet: { code: '2022', indent: 14 }, lineSpacingMultiple: 1.15, valign: 'top', paraSpaceAfter: opts.gap ?? 7,
  });
}

function code(s, text, opts = {}) {
  const { x = 0.6, y = 1.4, w = 8.8, h = 1.6, size = 11 } = opts;
  s.addShape(pptx.ShapeType.roundRect, { x, y, w, h, fill: { color: CODE_BG }, line: { color: RULE }, rectRadius: 0.05 });
  s.addText(text, { x: x + 0.12, y: y + 0.08, w: w - 0.24, h: h - 0.16, fontSize: size, fontFace: 'Consolas', color: INK, valign: 'top', lineSpacingMultiple: 1.0 });
}

function callout(s, text, opts = {}) {
  const { x = 0.6, y = 4.45, w = 8.8, h = 0.55, color = ACCENT, bg = 'EAF2FE', border = 'C7DBFB' } = opts;
  s.addShape(pptx.ShapeType.rect, { x, y, w, h, fill: { color: bg }, line: { color: border } });
  s.addShape(pptx.ShapeType.rect, { x, y, w: 0.06, h, fill: { color }, line: { color } });
  s.addText(text, { x: x + 0.16, y: y + 0.03, w: w - 0.28, h: h - 0.06, fontSize: 12.5, color: INK, fontFace: 'Segoe UI', valign: 'middle' });
}

function warn(s, text, y = 4.45) {
  callout(s, text, { y, color: WARN, bg: 'FDF3E7', border: 'F3D9BC' });
}

function table(s, rows, opts = {}) {
  s.addTable(rows, {
    x: opts.x ?? 0.6, y: opts.y ?? 1.4, w: opts.w ?? 8.8, colW: opts.colW,
    fontSize: opts.size ?? 12, fontFace: 'Segoe UI', color: INK,
    border: { type: 'solid', color: RULE, pt: 0.5 }, autoPage: false, valign: 'middle',
  });
}

function footer(s, n) {
  s.addText('using the UTRA arm', { x: 0.55, y: H - 0.34, w: 6, h: 0.22, fontSize: 9, color: MUTED, fontFace: 'Segoe UI' });
  s.addText(String(n), { x: W - 1.0, y: H - 0.34, w: 0.5, h: 0.22, fontSize: 9, color: MUTED, fontFace: 'Segoe UI', align: 'right' });
}

/* ---------- 1 ---------- */
{
  const s = pptx.addSlide();
  s.background = { color: INK };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 3.55, w: W, h: 0.05, fill: { color: ACCENT }, line: { color: ACCENT } });
  s.addText('Using the arm', { x: 0.7, y: 1.45, w: 8.6, h: 0.9, fontSize: 44, bold: true, color: 'FFFFFF', fontFace: 'Segoe UI' });
  s.addText('Operator guide — Python control, safe sequences, troubleshooting', { x: 0.7, y: 2.45, w: 8.6, h: 0.5, fontSize: 16, color: '9FC3F0', fontFace: 'Segoe UI' });
  s.addText('Umbratek UTRA 6-axis · controller 192.168.1.84', { x: 0.7, y: 3.75, w: 8.6, h: 0.35, fontSize: 12, color: '6B8FB8', fontFace: 'Segoe UI' });
  s.addNotes('This deck is the day-to-day guide. The companion deck covers how the system was reverse-engineered.');
}

/* ---------- 2 ---------- */
{
  const s = slide('Before you move anything', 'prerequisites');
  bullets(s, [
    'Network: PC on 192.168.1.0/24, controller reachable at 192.168.1.84.',
    'Python 3.10+ with requests and websocket-client.',
    'The arm clear of obstructions, and you at the E-stop.',
  ], { y: 1.35, h: 1.3, size: 14 });
  code(s, `pip install requests websocket-client
cd umbratek-re\\client
python -c "from umbratek import ControllerApi; print(ControllerApi('192.168.1.84').connect())"`, { y: 2.65, h: 1.0, size: 10.5 });
  warn(s, 'If connect() returns ret -1 twice, power-cycle the controller. Do not retry in a loop.');
  footer(s, 2);
  s.addNotes('The connect call is idempotent, but a wedged controller will keep refusing. Retrying does not fix it - a power cycle does.');
}

/* ---------- 3 ---------- */
{
  const s = slide('Safety rules', 'non-negotiable');
  table(s, [
    ['rule', 'why'],
    ['E-stop in reach, never unattended', 'the API has no soft limits — nothing stops a bad target'],
    ['Verify pose against the arm before a big move', 'the UI position can be stale by ~900 mm after a fault'],
    ['ret: 0 means "accepted", not "moved"', 'a swallowed resume returns success and moves nothing'],
    ['Always finish with stop + disable', 'energised-and-idle corrupts the controller state'],
    ['One joint at a time when testing', 'a wrong target moves an axis you are not watching'],
  ], { y: 1.35, size: 11.5, colW: [3.6, 5.2] });
  warn(s, 'Cap velocity and acceleration yourself. The vendor UI clamped its sliders; the API does not.');
  footer(s, 3);
  s.addNotes('This is the slide to leave on screen. Everything else assumes these five are respected.');
}

/* ---------- 4 ---------- */
{
  const s = slide('Which interface to use', 'pick one, deliberately');
  table(s, [
    ['task', 'use'],
    ['Move the arm, read state, calibrate', 'HTTP :80 — ControllerApi'],
    ['Diagnose the controller itself', 'Uxbus TCP :502 — ControllerClient'],
    ['Individual drive registers', 'HTTP get_servos_rigster'],
    ['Anything at the wire level', 'RS485 — not needed so far'],
  ], { y: 1.35, size: 12, colW: [4.6, 4.2] });
  bullets(s, [
    'The Python library wraps both HTTP and 502; you rarely need to touch the wire.',
    'Positions are the exception: they only come from the WebSocket on :13666.',
  ], { y: 3.05, h: 1.2, size: 12.5 });
  callout(s, 'Rule of thumb: HTTP for control, 502 for identity and low-level state, WebSocket for live positions.');
  footer(s, 4);
  s.addNotes('Port 502 looks like Modbus and is not. It is Uxbus. The client handles the framing for you.');
}

/* ---------- 5 ---------- */
{
  const s = slide('Read the state first', 'know what you are looking at');
  code(s, `api.get_uuid()             # {'mac': '00:e0:4c:68:00:1a'}
api.get_error_code()       # {'error': [0, 0]}   <- controller
api.get_motion_en()        # {'ables': 63}       <- 6 bits, all enabled
api.get_servo_msg()        # '0 0 0 0 0 0  0 0 0 0 0 0'
                           #  comm J1..J6 | error J1..J6`, { y: 1.3, h: 1.55, size: 10.5 });
  table(s, [
    ['per-joint code', 'meaning'],
    ['0', 'healthy'],
    ['13', 'calibration data invalid — needs calibrating'],
    ['42', 'enabled (normal while energised, not a fault)'],
  ], { y: 3.0, size: 11, colW: [1.8, 6.4], w: 8.2 });
  warn(s, '12 bytes of get_servo_msg is 6 comm + 6 errors — not twelve drives. -4 is "answered", not "failed".', 4.35);
  footer(s, 5);
  s.addNotes('This distinction cost hours during the investigation. -3 means no reply, -4 means a reply arrived flagged, 0 means clean.');
}

/* ---------- 6 ---------- */
{
  const s = slide('Read the positions', 'the only WebSocket dependency');
  code(s, `import json, websocket

def joints(host="192.168.1.84", timeout=6):
    ws = websocket.create_connection(f"ws://{host}:13666/123456", timeout=timeout)
    try:
        while True:
            m = json.loads(ws.recv())
            if m.get("test"):          # arm link down
                return None
            return [float(v[0] if isinstance(v, list) else v) for v in m["joint"][:6]]
    finally:
        ws.close()`, { y: 1.3, h: 2.3, size: 9.5 });
  bullets(s, [
    'Same frame carries pose (mm + rad), mt_able, mt_brake, run_state, err_code — 10 Hz.',
    'All zeros while the arm is not at zero means feedback is lost: power-cycle.',
  ], { y: 3.75, h: 0.9, size: 11.5 });
  footer(s, 6);
  s.addNotes('Ignoring the "test" key is what the vendor dashboard does. It means the controller has no arm data, not that the stream is broken.');
}

/* ---------- 7 ---------- */
{
  const s = slide('Enabling', 'one call, all six');
  code(s, `api.set_motion_en(100, 1)   # axis 100 = all six -> ables = 63
api.set_motion_en(100, 0)   # all off
api.set_motion_en(6, 1)     # single joint`, { y: 1.35, h: 1.05, size: 11 });
  bullets(s, [
    'Enabling is refused (silently — ables stays the same) for a joint with an error.',
    'Enabled joints report code 42 and the indicator lamps change. That is normal.',
    'Do not leave the arm enabled and idle: the controller eventually loses joint feedback.',
  ], { y: 2.65, h: 1.5, size: 13 });
  warn(s, 'If feedback goes all-zero while enabled, disable and power-cycle. Disabling alone does not clear it.');
  footer(s, 7);
  s.addNotes('"Refused silently" is the theme of this API: check the readback, not the return value.');
}

/* ---------- 8 ---------- */
{
  const s = slide('Move a joint — the exact order', 'this sequence is mandatory');
  code(s, `api.set_motion_en(100, 1)                        # 1 enable
api.set_state(0)                                  # 2 resume
api.set_joint_pos(target, velo=0.1, acc=20)       # 3 move — immediately
api.set_state(4)                                  # 4 stop
api.set_motion_en(100, 0)                         # 5 disable`, { y: 1.35, h: 1.55, size: 11 });
  bullets(s, [
    'set_state(0) must be the LAST call before the move. Earlier, it is swallowed.',
    'Failed attempt looks like: ret 0, success true — and the joint never moves.',
    'Positions are radians; all six values are required.',
  ], { y: 3.1, h: 1.2, size: 12.5 });
  callout(s, 'Verified: commanded +0.03 rad on J6, measured +0.0299 rad.');
  footer(s, 8);
  s.addNotes('If you take one slide from this deck, take this one. The silent no-op is the dangerous failure mode.');
}

/* ---------- 9 ---------- */
{
  const s = slide('Verify every move', 'feedback, not return codes');
  code(s, `import time
target = [t for t in joints()]
target[5] += 0.05
api.set_state(0)
api.set_joint_pos(target, velo=0.1, acc=20)

for _ in range(20):
    time.sleep(0.2)
    if abs(joints()[5] - target[5]) < 0.01:
        print("reached"); break
else:
    print("DID NOT MOVE — stop and check state")`, { y: 1.3, h: 2.1, size: 9.5 });
  bullets(s, [
    'Poll until the joint is within tolerance, then continue. Never assume.',
    'A move that reports success but does not move usually means the state order was wrong.',
  ], { y: 3.6, h: 1.0, size: 11.5 });
  footer(s, 9);
  s.addNotes('This pattern is the difference between "the API said OK" and "the robot moved".');
}

/* ---------- 10 ---------- */
{
  const s = slide('Cartesian moves', 'mapped, not yet verified');
  code(s, `api.move_line([x, y, z, rx, ry, rz], velo, acc)     # mm + rad
api.move_lineb(pos, velo, acc, mvradii=0)            # blended
api.move_gohome(velo, acc)`, { y: 1.35, h: 1.0, size: 11 });
  bullets(s, [
    'Same endpoints the vendor dashboard uses, so they are real — but none were executed here.',
    'Start with a 5 mm / 2° step from a known pose, E-stop in hand, and confirm the pose afterwards.',
    'move_gohome needs a correct Init Position first — the stored one on this arm is wrong.',
  ], { y: 2.6, h: 1.6, size: 13 });
  warn(s, 'Treat Cartesian as untested until you have measured one small move yourself.');
  footer(s, 10);
  s.addNotes('Being explicit about this matters: four verified joint moves do not prove the Cartesian planner works.');
}

/* ---------- 11 ---------- */
{
  const s = slide('Calibration', 'when a joint reports 13');
  bullets(s, [
    'Error 13 means invalid calibration data for that drive — not a flat battery.',
    'Fix is a multi-turn calibration, then a power cycle. No parts needed.',
  ], { y: 1.35, h: 0.9, size: 13 });
  code(s, `POST /api/select_servo    {"pw":"pw123","id":4}
POST /api/set_servo_info  {"pw":"pw123","info_type":"cal_multi","value":0}
# expect: joint drops off the bus ~10 s, then reports 91
# power-cycle -> expect 0`, { y: 2.35, h: 1.35, size: 10 });
  bullets(s, [
    '91 = written, reboot to apply. Do not re-issue cal_multi at 91.',
    'The joint moves during calibration — clear the area first.',
  ], { y: 3.9, h: 0.9, size: 11.5 });
  footer(s, 11);
  s.addNotes('Three joints were repaired exactly this way. The procedure is verified; the password is pw123, which is baked into the vendor dashboard.');
}

/* ---------- 12 ---------- */
{
  const s = slide('When it goes wrong', 'troubleshooting');
  table(s, [
    ['symptom', 'cause', 'fix'],
    ['move returns 0, nothing moves', 'state order wrong', 'resume immediately before move'],
    ['joints all read 0 while not at 0', 'controller wedged', 'power-cycle'],
    ['servo_msg all -3, codes 59/66', 'poller wedged', 'power-cycle'],
    ['select_servo returns -3', 'drive missed that poll', 'harmless for cal_multi'],
    ['per-joint 13', 'calibration invalid', 'calibrate, reboot'],
    ['per-joint 42', 'enabled', 'ignore while energised'],
    ['config looks empty', 'device_connect_conf POSTs write', 'read with GET only'],
    ['UI Enable throws a JSON error', 'dashboard bug', 'use the API'],
  ], { y: 1.3, size: 10, colW: [3.3, 2.6, 2.9] });
  footer(s, 12);
  s.addNotes('Seven of these eight were hit during the investigation. The config one cost a wiped connection profile twice.');
}

/* ---------- 13 ---------- */
{
  const s = slide('Tools you already have', 'in tools/');
  table(s, [
    ['script', 'purpose'],
    ['joint_sweep.py', 'nudge each joint 1.5° and verify — the mechanical test'],
    ['move_v2.py', 'single-joint move, correct sequence'],
    ['home_to_init.py', 'guarded move to Init Position (refuses >45° per joint)'],
    ['calib_target_probe.py', 'multi-turn calibration with target/guard joints'],
    ['joint_health.py', 'read-only per-joint health report'],
    ['phase1_probe.py', 'endpoint status sweep + state snapshot'],
    ['ws_joints.js', 'positions for the scripts above'],
  ], { y: 1.3, size: 10.5, colW: [3.6, 5.2] });
  callout(s, 'tools/INDEX.md lists every script with one line from its own header.');
  footer(s, 13);
  s.addNotes('None of these need editing to be useful; they take arguments.');
}

/* ---------- 14 ---------- */
{
  const s = slide('A complete, safe session', 'copy this');
  code(s, `from umbratek import ControllerApi
api = ControllerApi("192.168.1.84"); api.connect()

if api.get_error_code()["error"][0] != 0:
    raise SystemExit("controller faulted")

cur = joints()
if not cur or all(v == 0 for v in cur):
    raise SystemExit("no feedback — power-cycle")

target = list(cur); target[5] += 0.05
api.set_motion_en(100, 1)
try:
    api.set_state(0)
    api.set_joint_pos(target, velo=0.1, acc=20)
    for _ in range(20):
        time.sleep(0.2)
        if abs(joints()[5] - target[5]) < 0.01: break
finally:
    api.set_state(4); api.set_motion_en(100, 0)`, { y: 1.25, h: 3.0, size: 8.8 });
  callout(s, 'Guards first, motion second, cleanup in a finally block — even if the move raises.');
  footer(s, 14);
  s.addNotes('The finally block matters: if anything throws mid-move, the arm still ends stopped and disabled.');
}

/* ---------- 15 ---------- */
{
  const s = slide('Do / Don’t', 'one page summary');
  s.addText('DO', { x: 0.6, y: 1.3, w: 4, h: 0.3, fontSize: 14, bold: true, color: GOOD, fontFace: 'Segoe UI' });
  bullets(s, [
    'Read state before every session',
    'Verify each move against joint feedback',
    'Power-cycle when feedback zeroes',
    'Keep one controller connection open',
    'Stop + disable when finished',
  ], { x: 0.6, y: 1.65, w: 4.2, h: 2.4, size: 12 });
  s.addText('DON’T', { x: 5.3, y: 1.3, w: 4, h: 0.3, fontSize: 14, bold: true, color: WARN, fontFace: 'Segoe UI' });
  bullets(s, [
    'Trust ret: 0 as proof of motion',
    'POST device_connect_conf to read it',
    'Re-issue cal_multi at code 91',
    'Leave joints enabled and idle',
    'Churn TCP connections to :502',
    'Flash firmware to learn the protocol',
  ], { x: 5.3, y: 1.65, w: 4.2, h: 2.4, size: 12 });
  callout(s, 'Full detail: docs/10 (Python guide), docs/04 (API), docs/09 (calibration), docs/13 (evidence).', { y: 4.45 });
  footer(s, 15);
  s.addNotes('If someone reads only one page, make it this one.');
}

pptx.writeFile({ fileName: OUT }).then((f) => console.log('wrote', f))
  .catch((e) => { console.error('FAILED', e); process.exit(1); });
