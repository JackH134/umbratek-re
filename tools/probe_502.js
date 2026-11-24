const net = require('net');
const HOST = process.argv[2] || '192.168.1.84';
const PORT = +(process.argv[3] || 502);

function crc16(buf) {
  let c = 0xFFFF;
  for (const b of buf) { c ^= b; for (let i = 0; i < 8; i++) c = (c & 1) ? (0xA001 ^ (c >> 1)) : (c >> 1); }
  return [c & 0xFF, (c >> 8) & 0xFF];
}
function frame(slave, rw, cmd, data = []) {
  const len = data.length + 1;
  const body = [0xAA, slave, len & 0x7F, ((rw & 1) << 7) | (cmd & 0x7F), ...data];
  return Buffer.from([...body, ...crc16(body)]);
}
const hex = b => Buffer.from(b).toString('hex').match(/../g)?.join(' ') || '(none)';

const trials = [
  { name: 'Uxbus get_sw_version id=1', buf: frame(1, 0, 2) },
  { name: 'Uxbus get_sw_version id=85', buf: frame(85, 0, 2) },
  { name: 'Uxbus get_uuid id=1', buf: frame(1, 0, 1) },
  { name: 'text # STATUS', buf: Buffer.from('# STATUS\n') },
  { name: 'text # HELP', buf: Buffer.from('# HELP\n') },
  { name: 'text # RS485', buf: Buffer.from('# RS485\n') },
];

(async () => {
  for (const t of trials) {
    const out = await new Promise((res) => {
      const s = net.connect(PORT, HOST);
      let rx = Buffer.alloc(0);
      const done = setTimeout(() => { s.destroy(); res(rx); }, 1200);
      s.on('connect', () => s.write(t.buf));
      s.on('data', d => { rx = Buffer.concat([rx, d]); });
      s.on('error', () => { clearTimeout(done); res(Buffer.from('ERR')); });
      s.on('close', () => { clearTimeout(done); res(rx); });
    });
    console.log(`${t.name}\n  tx: ${hex(t.buf)}\n  rx: ${hex(out)}  |  ${out.toString('latin1').replace(/[^\x20-\x7e]/g, '.').slice(0, 120)}`);
  }
})();
