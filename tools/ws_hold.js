const net = require('net');
const HOST = '192.168.1.84';
const PORT = 13666;
const id = String(10000 + Math.floor(Math.random() * 899999));

const req =
  `GET /${id} HTTP/1.1\r\nHost: ${HOST}:${PORT}\r\nUpgrade: websocket\r\n` +
  `Connection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n` +
  `Sec-WebSocket-Version: 13\r\nOrigin: http://${HOST}\r\n\r\n`;

const s = net.connect(PORT, HOST, () => s.write(req));
let payloads = 0;
let nonTest = 0;
s.on('data', d => {
  const txt = d.toString('latin1');
  if (txt.startsWith('HTTP/1.1 101')) { console.log('WS open'); return; }
  payloads++;
  if (!txt.includes('"test"')) {
    nonTest++;
    console.log('REAL DATA:', txt.slice(2, 300));
  }
});
s.on('error', e => console.log('WS err', e.code));
const DURATION = 45000;
console.log(`holding WS for ${DURATION / 1000}s`);
setTimeout(() => {
  s.destroy();
  console.log(`closed: ${payloads} frames, ${nonTest} non-test`);
  process.exit(0);
}, DURATION);
