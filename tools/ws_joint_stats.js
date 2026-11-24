/**
 * Sample joint feedback for N seconds and report per-joint min/max spread.
 * Steady joints = healthy feedback path; wandering joints = something moving.
 *
 *   node ws_joint_stats.js [host] [seconds]
 */
const net = require('net');

const HOST = process.argv[2] || '192.168.1.84';
const SECONDS = Number(process.argv[3] || 10);
const PORT = 13666;
const id = String(10000 + Math.floor(Math.random() * 899999));

const req =
  `GET /${id} HTTP/1.1\r\nHost: ${HOST}:${PORT}\r\nUpgrade: websocket\r\n` +
  `Connection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n` +
  `Sec-WebSocket-Version: 13\r\nOrigin: http://${HOST}\r\n\r\n`;

const s = net.connect(PORT, HOST, () => s.write(req));
let buf = Buffer.alloc(0);
const mins = Array(6).fill(Infinity);
const maxs = Array(6).fill(-Infinity);
let n = 0;
let last = null;

function onText(text) {
  let o; try { o = JSON.parse(text); } catch { return; }
  if (o.test) return;
  const j = (o.joint || []).slice(0, 6).map(v => (Array.isArray(v) ? Number(v[0]) : Number(v)));
  if (j.length < 6 || j.some(Number.isNaN)) return;
  j.forEach((v, i) => { mins[i] = Math.min(mins[i], v); maxs[i] = Math.max(maxs[i], v); });
  last = { joints: j, pose: o.pose, run: o.run_state, err: o.err_code, able: o.mt_able };
  n++;
}

s.on('data', d => {
  buf = Buffer.concat([buf, d]);
  if (buf.toString('latin1').startsWith('HTTP/1.1 101')) {
    const i = buf.indexOf('\r\n\r\n');
    if (i >= 0) buf = buf.slice(i + 4);
  }
  while (buf.length > 2) {
    const op = buf[0] & 0x0f;
    let len = buf[1] & 0x7f, off = 2;
    if (len === 126) { len = buf.readUInt16BE(2); off = 4; }
    else if (len === 127) { len = Number(buf.readBigUInt64BE(2)); off = 10; }
    if (buf.length < off + len) return;
    const p = buf.slice(off, off + len);
    buf = buf.slice(off + len);
    if (op === 1) onText(p.toString('utf8'));
  }
});

setTimeout(() => {
  s.destroy();
  if (!n) { console.log('no frames'); process.exit(1); }
  console.log(`frames=${n}  run_state=${last.run}  err=${last.err}  able=0x${(last.able >>> 0).toString(16)}`);
  console.log('joint   min        max        spread(rad)');
  for (let i = 0; i < 6; i++) {
    console.log(`J${i + 1}  ${mins[i].toFixed(6)}  ${maxs[i].toFixed(6)}  ${(maxs[i] - mins[i]).toFixed(6)}`);
  }
  const maxSpread = Math.max(...mins.map((_, i) => maxs[i] - mins[i]));
  console.log(`\nmax spread ${maxSpread.toFixed(6)} rad`);
  console.log(maxSpread < 0.002 ? '=> feedback is STEADY' : '=> joints are MOVING or noisy');
}, SECONDS * 1000);
