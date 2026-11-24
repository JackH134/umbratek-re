const fs = require('fs');
const L = fs.readFileSync('dashboard/app.pretty.js', 'utf8').split(/\r?\n/);
for (let i = 0; i < L.length; i++) {
  if (/var\s+lr\s*=\s*\[\{path:"\/"/.test(L[i]) || (/path: "\/setting"/.test(L[i]))) {
    console.log('--- around line ' + (i + 1) + ' ---');
    for (let j = i; j < Math.min(i + 30, L.length); j++) console.log((j + 1) + ': ' + L[j].trim().slice(0, 140));
    console.log();
  }
}
