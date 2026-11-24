const HOST = process.argv[2] || '192.168.1.84';
const id = String(Math.floor(10000 + Math.random() * 989999));
const ws = new WebSocket(`ws://${HOST}:13666/${id}`);
let n = 0;
const t0 = Date.now();
ws.onopen = () => console.log('WS OPEN', `ws://${HOST}:13666/${id}`);
ws.onmessage = (ev) => {
  n++;
  if (n <= 3) console.log(`\n--- msg #${n} @${Date.now() - t0}ms ---\n` + String(ev.data).slice(0, 2000));
};
ws.onerror = (e) => console.log('WS ERROR', e.message || e.type);
ws.onclose = () => console.log('WS CLOSE');
setTimeout(() => { console.log(`\ntotal messages in 6s: ${n}`); ws.close(); process.exit(0); }, 6000);
