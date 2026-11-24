const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const lines = src.split(/\r?\n/);

// 1. command descriptor table:  VAR = [cmd, readTxLen, readRxLen, writeTxLen, writeRxLen],
const table = new Map();
const re = /^\s{8}([A-Za-z_$][\w$]*) = \[(\d+), (null|\d+), (null|\d+), (null|\d+), (null|\d+)\],\s*$/;
lines.forEach((l, i) => {
  const m = l.match(re);
  if (m) table.set(m[1], { cmd: +m[2], rxTx: m[3], rxRx: m[4], txTx: m[5], txRx: m[6], line: i + 1 });
});

// 2. methods of the Uxbus client: key: "name", ... this.__send(Lt|jt, CONST)
const out = [];
for (let i = 0; i < lines.length; i++) {
  const km = lines[i].match(/key: "([a-zA-Z_][\w]*)",\s*$/);
  if (!km) continue;
  const name = km[1];
  let blk = lines.slice(i, i + 80).join('\n');
  if (!/__send\(/.test(blk)) continue;
  const send = blk.match(/__send\((Lt|jt),\s*([A-Za-z_$][\w$]*)(?:,\s*([^)]*))?\)/);
  if (!send) continue;
  const rw = send[1] === 'Lt' ? 0 : 1;
  const c = table.get(send[2]);
  const customLen = send[3] ? send[3].trim() : null;
  const pend = blk.match(/__pend\((Lt|jt),\s*[A-Za-z_$][\w$]*(?:,\s*([^),]+))?/);
  out.push({
    method: name,
    rw,
    constName: send[2],
    cmd: c ? c.cmd : '?',
    txLen: c ? (rw ? c.txTx : c.rxTx) : '?',
    rxLen: c ? (rw ? c.txRx : c.rxRx) : '?',
    overrideLen: customLen,
    pendLen: pend && pend[2] ? pend[2].trim() : null,
    tableLine: c ? c.line : null,
  });
}

fs.writeFileSync('cmds.json', JSON.stringify(out, null, 1));
const rows = out.map(x => [x.cmd, x.rw ? 'W' : 'R', x.method, x.txLen ?? 'null', x.rxLen ?? 'null', x.overrideLen ?? ''].join('\t'));
fs.writeFileSync('cmds.tsv', 'cmd\trw\tmethod\ttxLen\trxLen\toverride\n' + rows.join('\n'));
console.error('table entries: ' + table.size + ', methods mapped: ' + out.length);
