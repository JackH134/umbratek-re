const fs = require('fs');
const lines = fs.readFileSync(process.argv[2], 'utf8').split(/\r?\n/);

const table = new Map();
const reT = /^\s{8}([A-Za-z_$][\w$]*) = \[(\d+), (null|\d+), (null|\d+), (null|\d+), (null|\d+)\],\s*$/;
lines.forEach((l, i) => {
  const m = l.match(reT);
  if (m) table.set(m[1], { cmd: +m[2], rxTx: m[3], rxRx: m[4], txTx: m[5], txRx: m[6] });
});

const keys = [];
lines.forEach((l, i) => { const m = l.match(/key: "([a-zA-Z_][\w]*)",\s*$/); if (m) keys.push({ i, name: m[1] }); });

const rows = [];
for (let k = 0; k < keys.length; k++) {
  const { i, name } = keys[k];
  const end = k + 1 < keys.length ? keys[k + 1].i : Math.min(i + 60, lines.length);
  const block = lines.slice(i, end).join('\n');
  const send = block.match(/__send\((Lt|jt),\s*([A-Za-z_$][\w$]*)/);
  if (!send) continue;
  const rw = send[1] === 'Lt' ? 0 : 1;
  const c = table.get(send[2]);
  if (!c) continue;
  const pend = block.match(/__pend\((Lt|jt),\s*[A-Za-z_$][\w$]*(?:,\s*([^),]+))?/);
  rows.push({
    method: name, rw, cmd: c.cmd,
    txLen: rw ? c.txTx : c.rxTx,
    rxLen: rw ? c.txRx : c.rxRx,
    override: (block.match(/__send\((?:Lt|jt),\s*[A-Za-z_$][\w$]*,\s*([^)]*)\)/) || [])[1] || '',
    pendTimeout: pend && pend[2] ? pend[2].trim() : '',
  });
}

rows.sort((a, b) => a.cmd - b.cmd || b.rw - a.rw || a.method.localeCompare(b.method));
console.log('cmd\trw\tmethod\ttxLen\trxLen\toverride');
for (const r of rows) console.log([r.cmd, r.rw ? 'W' : 'R', r.method, r.txLen ?? 'null', r.rxLen ?? 'null', r.override.replace(/\s+/g, '')].join('\t'));
console.error(`${rows.length} methods`);
