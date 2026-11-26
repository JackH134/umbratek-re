const fs = require('fs');
const line = (t) => t.split(/\r?\n/);
const L = line(fs.readFileSync('main.pretty.js', 'utf8'));
const find = (re) => { const out = []; L.forEach((l, i) => { if (re.test(l)) out.push(i + 1); }); return out; };

console.log('total lines:', L.length);
console.log('bytes      :', fs.statSync('main.pretty.js').size);

const marks = {
  'CRC module (crc_modbus)': /crc_modbus = function/,
  'class z  (request pack)': /var t = 0 < arguments\.length && void 0 !== arguments\[0\] \? arguments\[0\] : 170/,
  'class ee (rx decoder)': /key: "put", value: function\(e, t, r\)/,
  'class ie (CAN pack)': /this\.head = t, this\.id = r, this\.state = n/,
  'class Xt (uxbus client)': /key: "get_template_function"/,
  'serial transport O': /"# INTO-USB-PM\\n"/,
  'TCP transport (6001)': /r = 1 < arguments\.length && void 0 !== arguments\[1\] \? arguments\[1\] : 6001/,
  'UDP transport (5001)': /void 0 !== arguments\[1\] \? arguments\[1\] : 5001/,
  'firmware chunking': /ServoApi\] file name/,
  'device_connect.json': /device_connect\.json/,
  'testcode raw frames': /Buffer\.from\(\[170, 4, 6, 252/,
};
for (const [k, re] of Object.entries(marks)) {
  const hits = find(re);
  console.log(`${k.padEnd(26)} ${hits.slice(0, 3).join(', ') || '(not found)'}`);
}

const ipc = new Set();
L.forEach(l => { const m = l.match(/ipcMain\.on\("([a-zA-Z0-9_]+)"/); if (m) ipc.add(m[1]); });
console.log('\nipcMain channels:', ipc.size);
console.log('ipc names sample:', [...ipc].slice(0, 8).join(', '));

const descriptors = L.filter(l => /^\s{8}[A-Za-z_$][\w$]* = \[\d+, (null|\d+), (null|\d+), (null|\d+), (null|\d+)\],?$/.test(l));
console.log('command descriptor entries:', descriptors.length);

const errs = L.filter(l => /^\s{12}\d+: "[^"]+",?$/.test(l));
console.log('error-code table rows (approx):', errs.length);

const sendCalls = (fs.readFileSync('main.pretty.js','utf8').match(/__send\(/g) || []).length;
console.log('__send call sites:', sendCalls);
