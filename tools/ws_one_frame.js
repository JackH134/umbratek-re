const net = require('net');
const HOST = '192.168.1.84';
const PORT = 13666;
const id = String(10000 + Math.floor(Math.random() * 899999));
const fs = require('fs');

const req =
  `GET /${id} HTTP/1.1\r\nHost: ${HOST}:${PORT}\r\nUpgrade: websocket\r\n` +
  `Connection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n` +
  `Sec-WebSocket-Version: 13\r\nOrigin: http://${HOST}\r\n\r\n`;

const s = net.connect(PORT, HOST, () => s.write(req));
let buf = Buffer.alloc(0);
let got = false;

s.on('data', d => {
  buf = Buffer.concat([buf, d]);
  if (buf.toString('latin1').startsWith('HTTP/1.1 101')) {
    const idx = buf.indexOf('\r\n\r\n');
    if (idx >= 0) buf = buf.slice(idx + 4);
  }
  while (buf.length > 2 && !got) {
    const opcode = buf[0] & 0x0f;
    let len = buf[1] & 0x7f;
    let off = 2;
    if (len === 126) { len = buf.readUInt16BE(2); off = 4; }
    else if (len === 127) { len = Number(buf.readBigUInt64BE(2)); off = 10; }
    if (buf.length < off + len) break;
    const payload = buf.slice(off, off + len);
    buf = buf.slice(off + len);
    if (opcode === 1) {
      const text = payload.toString('utf8');
      try {
        const obj = JSON.parse(text);
        fs.writeFileSync('ws_state.json', JSON.stringify(obj, null, 1));
        console.log('keys:', Object.keys(obj).join(', '));
        console.log('sample:', JSON.stringify(obj).slice(0, 900));
        got = true;
        s.destroy();
        process.exit(0);
      } catch (e) { /* not json yet */ }
    }
  }
});
s.on('error', e => { console.log('err', e.code); process.exit(1); });
setTimeout(() => { console.log('no frame captured'); s.destroy(); process.exit(1); }, 8000);
