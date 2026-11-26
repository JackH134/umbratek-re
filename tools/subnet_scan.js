/** Sweep 192.168.1.0/24 for hosts with port 80 or 502 open. */
const net = require('net');

const BASE = '192.168.1.';

function probe(ip, port) {
  return new Promise((res) => {
    const s = net.connect({ host: ip, port });
    let done = false;
    const fin = (ok) => { if (done) return; done = true; s.destroy(); res(ok); };
    s.setTimeout(600, () => fin(false));
    s.once('connect', () => fin(true));
    s.once('error', () => fin(false));
  });
}

(async () => {
  const hosts = [];
  for (let i = 1; i <= 254; i++) hosts.push(BASE + i);

  const found = [];
  const CHUNK = 64;
  for (let i = 0; i < hosts.length; i += CHUNK) {
    const batch = hosts.slice(i, i + CHUNK);
    const r = await Promise.all(batch.map(async ip => {
      const [p80, p502] = await Promise.all([probe(ip, 80), probe(ip, 502)]);
      return (p80 || p502) ? { ip, p80, p502 } : null;
    }));
    r.filter(Boolean).forEach(x => found.push(x));
  }

  console.log('hosts with :80 or :502 open:');
  if (!found.length) console.log('  (none)');
  for (const f of found) console.log(`  ${f.ip}  http:${f.p80}  uxbus:${f.p502}`);
})();
