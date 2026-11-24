const net = require('net');
const HOST = process.argv[2] || '192.168.1.84';
const ranges = [];
for (let p = 1; p <= 300; p++) ranges.push(p);
for (let p = 400; p <= 700; p++) ranges.push(p);
for (let p = 5000; p <= 5200; p++) ranges.push(p);
for (let p = 5900; p <= 6100; p++) ranges.push(p);
for (let p = 8000; p <= 8100; p++) ranges.push(p);
for (let p = 13500; p <= 14100; p++) ranges.push(p);

function probe(port) {
  return new Promise(res => {
    const s = net.connect({ port, host: HOST });
    const fin = open => { s.destroy(); res(open ? port : 0); };
    s.setTimeout(700, () => fin(false));
    s.once('connect', () => fin(true));
    s.once('error', () => fin(false));
  });
}
(async () => {
  const open = [];
  for (let i = 0; i < ranges.length; i += 400) {
    const batch = ranges.slice(i, i + 400);
    const r = await Promise.all(batch.map(probe));
    r.filter(Boolean).forEach(p => open.push(p));
  }
  console.log('open:', open.join(', ') || '(none)');

  for (const ep of ['/api/checkForDependController']) {
    for (const m of ['GET', 'POST']) {
      try {
        const r = await fetch(`http://${HOST}${ep}`, { method: m, signal: AbortSignal.timeout(6000) });
        console.log(m, ep, r.status, (await r.text()).slice(0, 200));
      } catch (e) { console.log(m, ep, 'ERR', e.message); }
    }
  }
})();
