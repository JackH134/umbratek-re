const fs = require('fs');
const lines = fs.readFileSync('docs/api-endpoints.tsv', 'utf8').split(/\r?\n/).filter(l => /^(GET|POST)\s/.test(l.trim()));
const rows = lines.map(l => {
  const m = l.trim().match(/^(GET|POST)\s+(\S+)\s*(.*)$/);
  const params = m[3] ? m[3].split(', ').filter(Boolean).map(p => '`' + p + '`').join(', ') : '—';
  return `| \`${m[2]}\` | ${m[1]} | ${params} |`;
});
fs.writeFileSync('docs/_api_table.md', '| Endpoint | Method | Body fields |\n|---|---|---|\n' + rows.join('\n') + '\n');
console.log('rows', rows.length);
