const fs = require('fs');
const src = fs.readFileSync('main.pretty.js', 'utf8');
const L = src.split(/\r?\n/);
const count = (re) => (src.match(re) || []).length;

const stats = {
  'total lines': L.length,
  'bytes (beautified)': src.length,
  'async state machines (switch e.prev)': count(/switch \(e\.prev = e\.next\)/g),
  'regenerator wrap calls': count(/d\.a\.wrap\(/g),
  'd.a.mark calls': count(/d\.a\.mark\(/g),
  'ES5 method entries (key: ")': count(/key: "/g),
  'module wrappers (function(e, t, r))': count(/\}, function\(e, t, r\) \{/g),
  'ipcMain handlers': count(/ipcMain\.on\(/g),
  'try/catch scaffolding (case "end")': count(/case "end":/g),
};

for (const [k, v] of Object.entries(stats)) console.log(`${k.padEnd(42)} ${v}`);
