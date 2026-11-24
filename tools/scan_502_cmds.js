const net = require('net');
const HOST = process.argv[2] || '192.168.1.84';
const PORT = +(process.argv[3] || 502);

function crc16(buf) {
  let c = 0xFFFF;
  for (const b of buf) { c ^= b; for (let i = 0; i < 8; i++) c = (c & 1) ? (0xA001 ^ (c >> 1)) : (c >> 1); }
  return [c & 0xFF, (c >> 8) & 0xFF];
}
function frame(master, slave, rw, cmd, data = []) {
  const len = data.length + 1;
  const body = [master, slave, len & 0x7F, ((rw & 1) << 7) | (cmd & 0x7F), ...data];
  return Buffer.from([...body, ...crc16(body)]);
}
function xfer(buf, ms = 500) {
  return new Promise((res) => {
    const s = net.connect(PORT, HOST);
    let rx = Buffer.alloc(0);
    const done = setTimeout(() => { s.destroy(); res(rx); }, ms);
    s.on('connect', () => s.write(buf));
    s.on('data', d => { rx = Buffer.concat([rx, d]); });
    s.on('error', () => { clearTimeout(done); res(null); });
    s.on('close', () => { clearTimeout(done); res(rx); });
  });
}

(async () => {
  const hits = [];
  for (let cmd = 0; cmd <= 127; cmd++) {
    const rx = await xfer(frame(0xAA, 1, 0, cmd, []));
    if (rx && rx.length >= 6) {
      const len = rx[2] & 0x7F;
      const data = [...rx.slice(4, 4 + len - 1)];
      hits.push({ cmd, len, data });
      console.log(`cmd ${String(cmd).padStart(3)} -> len=${len} data=[${data.join(',')}] ${JSON.stringify(Buffer.from(data).toString('latin1'))}`);
    }
  }
  console.log(`\n${hits.length} commands answered at controller level (rw=0, id=1)`);
})();
