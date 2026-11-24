// Minimal Uxbus test client (TCP 6001 / RS485 framing identical)
const net = require('net');

function crc16(buf) {
  let crc = 0xFFFF;
  for (const b of buf) {
    crc ^= b;
    for (let i = 0; i < 8; i++) crc = (crc & 1) ? (0xA001 ^ (crc >> 1)) : (crc >> 1);
  }
  return [crc & 0xFF, (crc >> 8) & 0xFF]; // low byte first
}

function frame(slave, rw, cmd, data = [], state = 0) {
  const len = data.length + 1;
  const body = [0xAA, slave, ((state & 1) << 7) | (len & 0x7F), ((rw & 1) << 7) | (cmd & 0x7F), ...data];
  return Buffer.from([...body, ...crc16(body)]);
}

function hex(b) { return Buffer.from(b).toString('hex').match(/../g).join(' '); }

const HOST = process.argv[2] || '192.168.1.84';
const PORT = +(process.argv[3] || 6001);

const tests = [
  { name: 'get_uuid (cmd 1)', slave: 1, rw: 0, cmd: 1, data: [] },
  { name: 'get_sw_version (cmd 2)', slave: 1, rw: 0, cmd: 2, data: [] },
  { name: 'get_hw_version (cmd 3)', slave: 1, rw: 0, cmd: 3, data: [] },
  { name: 'get_pos_current (cmd 51)', slave: 1, rw: 0, cmd: 51, data: [] },
  { name: 'cmd 127 / id 85 handshake', slave: 85, rw: 0, cmd: 127, data: [0xFF, 0xFF, 0xFF, 0xFF, 0x7F, 0x7F, 0x7F] },
];

(async () => {
  const sock = net.connect(PORT, HOST);
  let rx = Buffer.alloc(0);
  sock.on('data', d => { rx = Buffer.concat([rx, d]); });
  await new Promise((res, rej) => { sock.once('connect', res); sock.once('error', rej); });
  console.log(`connected ${HOST}:${PORT}\n`);

  for (const t of tests) {
    const f = frame(t.slave, t.rw, t.cmd, t.data);
    rx = Buffer.alloc(0);
    sock.write(f);
    await new Promise(r => setTimeout(r, 300));
    console.log(`${t.name}\n  tx: ${hex(f)}\n  rx: ${rx.length ? hex(rx) : '(no reply)'}\n`);
  }
  sock.destroy();
})().catch(e => { console.error('FAILED:', e.message); process.exit(1); });
