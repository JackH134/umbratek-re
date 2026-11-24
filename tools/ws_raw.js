const net = require('net');
const HOST = process.argv[2] || '192.168.1.84';
const PORT = +(process.argv[3] || 13666);
const path = process.argv[4] || '/123456';

const req =
  `GET ${path} HTTP/1.1\r\n` +
  `Host: ${HOST}:${PORT}\r\n` +
  `Upgrade: websocket\r\n` +
  `Connection: Upgrade\r\n` +
  `Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n` +
  `Sec-WebSocket-Version: 13\r\n` +
  `Origin: http://${HOST}\r\n\r\n`;

const s = net.connect(PORT, HOST, () => s.write(req));
let buf = Buffer.alloc(0);
s.on('data', d => {
  buf = Buffer.concat([buf, d]);
  console.log('RX', JSON.stringify(d.toString('latin1').slice(0, 400)));
});
s.on('error', e => console.log('ERR', e.code));
setTimeout(() => { s.destroy(); console.log('total bytes', buf.length); process.exit(0); }, 4000);
