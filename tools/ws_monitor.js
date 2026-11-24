/**
 * Live state monitor for the UTRA controller.
 *
 *   node ws_monitor.js [host] [seconds]
 *
 * Prints joint feedback, pose, brake/enable bitfields, run state and error code
 * once per second, and flags the moment joint feedback becomes non-zero (i.e.
 * the servo bus is talking again).
 */
const net = require('net');

const HOST = process.argv[2] || '192.168.1.84';
const PORT = 13666;
const SECONDS = Number(process.argv[3] || 60);
const id = String(10000 + Math.floor(Math.random() * 899999));

const RUN_STATES = { 0: 'normal', 3: 'pause', 4: 'e-stop' };
const ERRORS = { 0: 'ok', 10: 'servo error', 1: 'e-stop switch', 2: '12V switch' };

const req =
  `GET /${id} HTTP/1.1\r\nHost: ${HOST}:${PORT}\r\nUpgrade: websocket\r\n` +
  `Connection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n` +
  `Sec-WebSocket-Version: 13\r\nOrigin: http://${HOST}\r\n\r\n`;

const s = net.connect(PORT, HOST, () => s.write(req));
let buf = Buffer.alloc(0);
let latest = null;
let frames = 0;
let sawJoints = false;

function handle(text) {
  let o;
  try { o = JSON.parse(text); } catch { return; }
  latest = o;
  frames++;
  const joints = (o.joint || []).slice(0, 6).map(v => (Array.isArray(v) ? v[0] : v));
  const nonzero = joints.some(v => v !== 0);
  if (nonzero && !sawJoints) {
    sawJoints = true;
    console.log('\n*** JOINT FEEDBACK CAME ALIVE ***', joints);
  }
  return joints;
}

s.on('data', d => {
  buf = Buffer.concat([buf, d]);
  if (buf.toString('latin1').startsWith('HTTP/1.1 101')) {
    const i = buf.indexOf('\r\n\r\n');
    if (i >= 0) buf = buf.slice(i + 4);
  }
  while (buf.length > 2) {
    const opcode = buf[0] & 0x0f;
    let len = buf[1] & 0x7f;
    let off = 2;
    if (len === 126) { len = buf.readUInt16BE(2); off = 4; }
    else if (len === 127) { len = Number(buf.readBigUInt64BE(2)); off = 10; }
    if (buf.length < off + len) return;
    const payload = buf.slice(off, off + len);
    buf = buf.slice(off + len);
    if (opcode === 1) handle(payload.toString('utf8'));
  }
});

const tick = setInterval(() => {
  if (!latest) { console.log('  (no data)'); return; }
  const joints = (latest.joint || []).slice(0, 6).map(v => (Array.isArray(v) ? v[0] : v));
  const pose = (latest.pose || []).map(v => (Array.isArray(v) ? v[0] : v))
    .map(v => Number(v).toFixed(2)).join(', ');
  console.log(
    `${String(frames).padStart(4)} frames | run=${RUN_STATES[latest.run_state] ?? latest.run_state}` +
    ` err=${latest.err_code}(${ERRORS[latest.err_code] ?? '?'}) able=0x${(latest.mt_able >>> 0).toString(16)}` +
    ` brake=0x${(latest.mt_brake >>> 0).toString(16)}` +
    `\n        joints=[${joints.join(', ')}]  pose=[${pose}]`
  );
}, 1000);

setTimeout(() => {
  clearInterval(tick);
  s.destroy();
  console.log(`\nclosed after ${frames} frames; joint feedback ${sawJoints ? 'PRESENT' : 'absent (bus silent)'}`);
  process.exit(0);
}, SECONDS * 1000);
