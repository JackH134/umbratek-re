/**
 * Complete inventory of main.pretty.js:
 *  - external modules actually required
 *  - every ipcMain channel -> the device method it calls -> the Uxbus command
 *  - notable string constants (URLs, paths, ports, magic strings)
 */
const fs = require('fs');
const src = fs.readFileSync('main.pretty.js', 'utf8');
const L = src.split(/\r?\n/);

// ---- 1. external requires -------------------------------------------------
const requires = new Map();
for (const m of src.matchAll(/require\("([^"]+)"\)/g)) {
  requires.set(m[1], (requires.get(m[1]) || 0) + 1);
}

// ---- 2. ipcMain channel -> method calls -----------------------------------
// method -> command number, from the earlier extraction
let cmds = {};
try { cmds = JSON.parse(fs.readFileSync('cmds.json', 'utf8')); } catch { /* optional */ }
const cmdOf = {};
for (const c of cmds) if (c.cmd !== '?') cmdOf[c.method] = c.cmd;

const channels = [];
for (let i = 0; i < L.length; i++) {
  const m = L[i].match(/ipcMain\.on\("([a-zA-Z0-9_]+)"/);
  if (!m) continue;
  const name = m[1];
  // scan forward until the next ipcMain.on or 140 lines
  let blob = '';
  for (let j = i; j < Math.min(i + 140, L.length); j++) {
    if (j > i && /ipcMain\.on\(/.test(L[j])) break;
    blob += L[j] + '\n';
  }
  const methods = new Set();
  for (const mm of blob.matchAll(/(?:Gt|zt)\.([a-z_][a-z0-9_]*)\s*\(/g)) {
    if (!['protocol', 'getPort', 'is_err', 'close', 'connect'].includes(mm[1])) methods.add(mm[1]);
  }
  const special = [];
  if (/into_usb_pm/.test(blob)) special.push('port.into_usb_pm');
  if (/sendEtherNetCom/.test(blob)) special.push('raw TCP text');
  if (/testcode/.test(blob)) special.push('raw frame write');
  if (/upgrade\.umbratek\.com|8069/.test(blob)) special.push('HTTP firmware');
  channels.push({
    name,
    methods: [...methods],
    cmds: [...new Set([...methods].map(x => cmdOf[x]).filter(Boolean))].sort((a, b) => a - b),
    special,
  });
}

// ---- 3. notable constants -------------------------------------------------
const urls = [...new Set([...src.matchAll(/"[a-z][a-z0-9+.-]*:\/\/[^"]+"/g)].map(m => m[0]))];
const ports = [...new Set([...src.matchAll(/(?:port|:)\s*[:=]?\s*(5001|6001|8069|921600)\b/g)].map(m => m[1]))];
const paths = [...new Set([...src.matchAll(/"[^"]*\.(json|log|bin|xml)"|"\/[a-z][^"]*\/[^"]*"/g)].map(m => m[0]))].slice(0, 20);

console.log('=== external requires ===');
for (const [k, v] of [...requires].sort((a, b) => b[1] - a[1])) console.log(`  ${k.padEnd(24)} ${v}`);
console.log(`\n=== ipcMain channels: ${channels.length} ===`);
for (const c of channels) {
  const mm = c.methods.join(',') || '-';
  const cc = c.cmds.length ? ' cmd:' + c.cmds.join('+') : '';
  const sp = c.special.length ? ' [' + c.special.join('; ') + ']' : '';
  console.log(`  ${c.name.padEnd(24)} ${mm}${cc}${sp}`);
}
console.log('\n=== urls ===');
urls.forEach(u => console.log('  ' + u));
console.log('\n=== paths / file constants ===');
paths.forEach(p => console.log('  ' + p));

fs.writeFileSync('tools/main-inventory.json', JSON.stringify({ requires: [...requires], channels }, null, 1));
