/**
 * Print the six joint angles as a JSON array (one line), then exit.
 */
const net = require('net');
const HOST = process.argv[2] || '192.168.1.84';
const PORT = 13666;
const id = String(10000 + Math.floor(Math.random() * 899999));

const req =
  `GET /${id} HTTP/1.1\r\nHost: ${HOST}:${PORT}\r\nUpgrade: websocket\r\n` +
  `Connection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n` +
  `Sec-WebSocket-Version: 13\r\nOrigin: http://${HOST}\r\n\r\n`;

const s = net.connect(PORT, HOST, () => s.write(req));
let buf = Buffer.alloc(0);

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
    if (op !== 1) continue;
    let o; try { o = JSON.parse(p.toString('utf8')); } catch { continue; }
    if (o.test) continue;
    const j = (o.joint || []).slice(0, 6).map(v => (Array.isArray(v) ? Number(v[0]) : Number(v)));
    if (j.length === 6 && !j.some(Number.isNaN)) {
      console.log(JSON.stringify(j));
      s.destroy();
      process.exit(0);
    }
  }
});
s.on('error', () => process.exit(1));
setTimeout(() => process.exit(1), 6000);
