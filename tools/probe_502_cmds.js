const net = require('net');
const HOST = process.argv[2] || '192.168.1.84';
const PORT = +(process.argv[3] || 502);

function crc16(buf) {
  let c = 0xFFFF;
  for (const b of buf) { c ^= b; for (let i = 0; i < 8; i++) c = (c & 1) ? (0xA001 ^ (c >> 1)) : (c >> 1); }
  return [c & 0xFF, (c >> 8) & 0xFF];
}
function frame(master, slave, rw, cmd, data = [], state = 0) {
  const len = data.length + 1;
  const body = [master, slave, ((state & 1) << 7) | (len & 0x7F), ((rw & 1) << 7) | (cmd & 0x7F), ...data];
  return Buffer.from([...body, ...crc16(body)]);
}
const hex = b => Buffer.from(b).toString('hex').match(/../g)?.join(' ') || '(none)';

function xfer(buf, ms = 900) {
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

function decode(b) {
  if (!b || b.length < 6) return 'no reply';
  const dev = b[0], master = b[1], len = b[2] & 0x7F, st = (b[2] >> 7) & 1;
  const rw = (b[3] >> 7) & 1, cmd = b[3] & 0x7F;
  const data = [...b.slice(4, 4 + len - 1)];
  return `dev=${dev} master=0x${master.toString(16)} state=${st} cmd=${cmd} rw=${rw} data=[${data.join(',')}]`;
}

const probes = [
  ['ctrl: get_uuid', 0xAA, 1, 0, 1, []],
  ['ctrl: get_sw_version', 0xAA, 1, 0, 2, []],
  ['ctrl: get_hw_version', 0xAA, 1, 0, 3, []],
  ['ctrl: get_multi_version', 0xAA, 1, 0, 4, []],
  ['ctrl: cmd5 (mech/elec ratio)', 0xAA, 1, 0, 5, []],
  ['ctrl: get_motion_mode (32)', 0xAA, 1, 0, 32, []],
  ['ctrl: get_motion_enable (33)', 0xAA, 1, 0, 33, []],
  ['ctrl: get_brake_enable (34)', 0xAA, 1, 0, 34, []],
  ['ctrl: get_drive_temp (40)', 0xAA, 1, 0, 40, []],
  ['ctrl: get_bus_volt (42)', 0xAA, 1, 0, 42, []],
  ['ctrl: get_error_code (47)', 0xAA, 1, 0, 47, []],
  ['ctrl: get_pos_target (48)', 0xAA, 1, 0, 48, []],
  ['ctrl: get_pos_current (51)', 0xAA, 1, 0, 51, []],
  ['ctrl: cal_status (112)', 0xAA, 1, 0, 112, []],
  ['ctrl: cmd 127 handshake', 0xAA, 85, 0, 127, [0xFF, 0xFF, 0xFF, 0xFF, 0x7F, 0x7F, 0x7F]],
  ['servo1: get_sw_version', 0xAA, 1, 0, 2, []],
  ['servo1: get_pos_current', 0xAA, 1, 0, 51, []],
];

(async () => {
  for (const [name, m, s, rw, cmd, data] of probes) {
    const tx = frame(m, s, rw, cmd, data);
    const rx = await xfer(tx);
    console.log(`${name}\n  tx: ${hex(tx)}\n  rx: ${hex(rx)}   ${decode(rx)}`);
  }
  // try alternate master id to learn whether byte0 is echoed
  const alt = frame(0x55, 1, 0, 2);
  const altRx = await xfer(alt);
  console.log(`master=0x55 test\n  tx: ${hex(alt)}\n  rx: ${hex(altRx)}   ${decode(altRx)}`);
})();
