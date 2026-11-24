const fs = require('fs');
const L = fs.readFileSync('dashboard/app.pretty.js', 'utf8').split(/\r?\n/);
const re = /setting\/servo|servo"|servo:|Servo/;
for (let i = 7180; i < 7420; i++) {
  const l = L[i] || '';
  if (re.test(l)) console.log((i + 1) + ': ' + l.trim().slice(0, 120));
}
console.log('--- also search routes/component registration ---');
const src = L.join('\n');
for (const m of src.matchAll(/key: "\/setting\/[a-z_]+"/g)) console.log(' menu key:', m[0]);
