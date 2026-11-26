/** Build an endpoint -> UI-component matrix from the dashboard bundle. */
const fs = require('fs');
const L = fs.readFileSync('dashboard/app.pretty.js', 'utf8').split(/\r?\n/);

// component boundaries: `name: "X",` lines
const names = [];
L.forEach((l, i) => {
  const m = l.match(/^\s*name: "([A-Za-z][\w-]*)",\s*$/);
  if (m) names.push({ i, name: m[1] });
});
const componentAt = (line) => {
  let cur = '(root)';
  for (const n of names) { if (n.i <= line) cur = n.name; else break; }
  return cur;
};

const FEATURE = [
  [/paint/i, 'paint'],
  [/photograph/i, 'photography'],
  [/gcode|Gcode|FileContext|editFile|deleteFile|editFileName/i, 'files/gcode'],
  [/blocky/i, 'blocky'],
  [/upgrade|firmware|local_upload|download/i, 'upgrade'],
  [/wifi|wireless|Network|connect/i, 'network'],
  [/servo|clip|vacuum|sucker|gripper/i, 'servo/tool'],
  [/gpio|tgpio|cgpio/i, 'io'],
  [/move_|joint_|tcp_|state|motion|mount|init_position|parameter|sensi|collis|teach/i, 'motion'],
  [/logger|reboot|shutdown|kill|sleep|shell|sys_autorun|save_conf|pass_rs485/i, 'system'],
  [/check_|checkConnect|checkForDepend/i, 'control'],
];
const featureOf = (p) => (FEATURE.find(([re]) => re.test(p)) || [null, 'other'])[1];

const calls = [];
const re = /vr\("(GET|POST)",\s*"(\/api\/[A-Za-z0-9_\/-]+)"(?:\s*,\s*\{([^}]*)\})?/;
L.forEach((l, i) => {
  const m = l.match(re);
  if (!m) return;
  const [, method, path, inline] = m;
  let blob = inline || '';
  for (let j = i + 1; j < Math.min(i + 6, L.length); j++) {
    if (/^\s*\}\);\s*$/.test(L[j])) break;
    blob += ' ' + L[j];
  }
  const params = [...new Set([...blob.matchAll(/([A-Za-z_$][\w$]*):/g)].map(x => x[1]))];
  calls.push({ method, path, params, comp: componentAt(i), line: i + 1 });
});

const byPath = new Map();
for (const c of calls) {
  const k = c.method + ' ' + c.path;
  if (!byPath.has(k)) byPath.set(k, { ...c, comps: new Set([c.comp]) });
  else {
    const e = byPath.get(k);
    c.params.forEach(p => e.params.includes(p) || e.params.push(p));
    e.comps.add(c.comp);
  }
}

const rows = [...byPath.values()].sort((a, b) =>
  featureOf(a.path).localeCompare(featureOf(b.path)) || a.path.localeCompare(b.path));

const out = [];
out.push('| feature | endpoint | method | params | UI component |');
out.push('|---|---|---|---|---|');
for (const r of rows) {
  const params = r.params.filter(p => !['data', 'url', 'method'].includes(p)).join(', ') || '—';
  out.push(`| ${featureOf(r.path)} | \`${r.path}\` | ${r.method} | ${params} | ${[...r.comps].join(', ')} |`);
}
fs.writeFileSync('docs/_endpoint-matrix-table.md', out.join('\n') + '\n');

const counts = {};
for (const r of rows) { const f = featureOf(r.path); counts[f] = (counts[f] || 0) + 1; }
console.log('endpoints:', rows.length);
console.log('by feature:', JSON.stringify(counts, null, 0));
console.log('components seen:', new Set(calls.map(c => c.comp)).size);
