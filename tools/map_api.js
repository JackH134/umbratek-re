const fs = require('fs');
const lines = fs.readFileSync(process.argv[2], 'utf8').split(/\r?\n/);
const calls = [];
const reCall = /vr\("(GET|POST)",\s*"(\/api\/[A-Za-z0-9_/-]+)"(?:\s*,\s*\{([^}]*)\})?/;

for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(reCall);
  if (!m) continue;
  const [, method, path, inline] = m;
  let params = [];
  if (method === 'POST') {
    // body object may span several lines
    let blob = inline || '';
    for (let j = i + 1; j < Math.min(i + 6, lines.length); j++) {
      if (/^\s*\}\);\s*$/.test(lines[j])) break;
      blob += ' ' + lines[j];
    }
    params = [...blob.matchAll(/([A-Za-z_$][\w$]*):/g)].map(x => x[1]).filter(k => !['data', 'ip', 'pos', 'velo', 'acc'].includes(k) || true);
  }
  calls.push({ line: i + 1, method, path, params });
}

// dedupe by path+method, keep union of params
const map = new Map();
for (const c of calls) {
  const k = c.method + ' ' + c.path;
  if (!map.has(k)) map.set(k, { ...c, params: new Set(c.params) });
  else c.params.forEach(p => map.get(k).params.add(p));
}
const out = [...map.values()].sort((a, b) => a.path.localeCompare(b.path));
for (const c of out) console.log(`${c.method.padEnd(4)} ${c.path.padEnd(38)} ${[...c.params].join(', ')}`);
console.log(`\n# ${out.length} endpoints (${calls.length} call sites) at ${process.argv[2]}`);
