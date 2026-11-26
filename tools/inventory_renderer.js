/**
 * Inventory the vendor UI bundle (renderer.pretty.js):
 * routes, i18n key count, blockly block types, dialogs.
 */
const fs = require('fs');
const src = fs.readFileSync('renderer.pretty.js', 'utf8');
const L = src.split(/\r?\n/);

const routes = [...new Set([...src.matchAll(/path: "\/([a-z_]*)[^"]*"/g)].map(m => '/' + m[1]))];

const i18nKeys = new Set();
for (const m of src.matchAll(/(?:^|[\s,{])l\.([a-z_][a-z0-9_]*)\s*:/g)) i18nKeys.add(m[1]);

const blockly = new Set();
for (const m of src.matchAll(/Blocks"\]\["([a-z_0-9]+)"\]/g)) blockly.add(m[1]);

const comps = new Set();
for (const m of src.matchAll(/name: "([A-Z][A-Za-z]+)"/g)) comps.add(m[1]);

const tStrings = new Set();
for (const m of src.matchAll(/\$t\("l\.([a-z_0-9]+)"\)/g)) tStrings.add(m[1]);

console.log('lines:', L.length);
console.log('\nroutes:', routes.join(', '));
console.log('\ncomponent names (' + comps.size + '):', [...comps].slice(0, 40).join(', '));
console.log('\ni18n keys defined:', i18nKeys.size);
console.log('i18n keys used   :', tStrings.size);
const missing = [...tStrings].filter(k => !i18nKeys.has(k));
console.log('used but undefined:', missing.length, missing.slice(0, 12).join(', '));
console.log('\nblockly block types (' + blockly.size + '):');
console.log('  ' + [...blockly].sort().join(', '));
