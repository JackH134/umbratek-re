const net = require('net');
const HOST = process.argv[2] || '192.168.1.84';
const ports = [21, 22, 23, 80, 443, 445, 502, 1883, 3000, 5000, 5001, 6000, 6001, 8000, 8069, 8080, 8081, 8443, 8888, 9000, 9090, 10001, 10002, 4001, 4002, 502];

function probe(port) {
  return new Promise(res => {
    const s = net.connect({ port, host: HOST, timeout: 1200 });
    let done = false;
    const fin = v => { if (!done) { done = true; s.destroy(); res(v); } };
    s.once('connect', () => fin({ port, open: true }));
    s.once('timeout', () => fin({ port, open: false }));
    s.once('error', e => fin({ port, open: false, err: e.code }));
  });
}

(async () => {
  const r = await Promise.all(ports.map(probe));
  console.log('OPEN on ' + HOST + ':');
  const open = r.filter(x => x.open);
  if (!open.length) console.log('  (none of the probed ports)');
  open.forEach(x => console.log('  ' + x.port));
})();
