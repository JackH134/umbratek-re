// Read-only Modbus TCP probe: function 3 (holding), 4 (input), 43/14 (device id)
const net = require('net');
const HOST = process.argv[2] || '192.168.1.84';

function req(tid, unit, pdu) {
  const mbap = Buffer.alloc(7);
  mbap.writeUInt16BE(tid, 0); mbap.writeUInt16BE(0, 2); mbap.writeUInt16BE(pdu.length + 1, 4);
  mbap.writeUInt8(unit, 6);
  return Buffer.concat([mbap, pdu]);
}

function talk(buf, ms = 3000) {
  return new Promise((res) => {
    const s = net.connect(502, HOST);
    let out = Buffer.alloc(0);
    const to = setTimeout(() => { s.destroy(); res({ timeout: true, data: out }); }, ms);
    s.on('data', d => { out = Buffer.concat([out, d]); });
    s.on('error', e => { clearTimeout(to); res({ error: e.code }); });
    s.on('close', () => { clearTimeout(to); res({ data: out }); });
    s.on('connect', () => s.write(buf));
  });
}

const hex = b => b.toString('hex').match(/../g)?.join(' ') || '';

(async () => {
  for (const fc of [3, 4]) {
    for (const [addr, qty] of [[0, 10], [0, 20], [100, 10]]) {
      const pdu = Buffer.from([fc, addr >> 8, addr & 0xFF, qty >> 8, qty & 0xFF]);
      const r = await talk(req(1, 1, pdu));
      if (r.data && r.data.length) {
        const body = r.data.slice(7);
        console.log(`fc${fc} addr=${addr} qty=${qty} -> ${hex(r.data)}`);
        if (body[1] === fc * 16 + 2) {
          const regs = [];
          for (let i = 2; i < body.length - 1; i += 2) regs.push(body.readUInt16BE(i));
          console.log('   regs:', regs.join(', '));
        }
      } else console.log(`fc${fc} addr=${addr} -> no data (${JSON.stringify(r)})`);
    }
  }
  // device identification
  const r = await talk(req(2, 1, Buffer.from([0x2B, 0x0E, 0x01, 0x00])));
  console.log('fc43/14 device-id ->', hex(r.data));
})();
