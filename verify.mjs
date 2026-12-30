// Run from any directory with Node.js. No network or third-party packages.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const base = JSON.parse(read('data/cases.json'));
const {watch, audits, deck, POINTS} = JSON.parse(read('data/extra.json'));
const records = [...base, ...watch];
const ids = new Set(records.map(r => r.id));
assert.equal(ids.size, records.length, 'Duplicate case ID');
const routes = new Set();
const docs = new Set();
function checkLink(url) {
  const u = new URL(url);
  assert.equal(u.protocol,'https:');
  assert.ok(!u.username && !u.password);
  docs.add(url);
}
for (const r of records) {
  assert.match(r.code,/^\d{6}$/);
  assert.match(r.date,/^\d{4}-\d{2}-\d{2}$/);
  assert.ok(r.links.length > 0, 'Missing sources for '+r.id);
  assert.ok(r.company && r.target && r.summary);
  const path = r.code+'/'+r.date+(r.id.startsWith('C')?'/ref-'+r.id.slice(1):'');
  assert.ok(!routes.has(path), 'Duplicate share path '+path);
  routes.add(path);
  for (const [,url] of r.links) checkLink(url);
  for (const section of r.sections)
    for (const [,,url] of section.rows) if (url) checkLink(url);
}
for (const item of audits) {
  assert.ok(ids.has(item.id));
  for (const [,url] of item.links) checkLink(url);
}
for (const id of Object.keys(POINTS)) assert.ok(ids.has(id), id);
for (const group of deck) for (const item of group.items) for (const example of item.examples) {
  assert.ok(ids.has(example.key));
  for (const [,url] of example.extra) checkLink(url);
}
const app = read('app.js');
assert.ok(app.includes('ma-opensource:reading-list:'));
assert.doesNotMatch(app, /sessionStorage|document\.cookie|Authorization:|password|access_token/i);
assert.equal((app.match(/\bfetch\(/g)||[]).length,1);
const total = base.length;
const highlights = base.filter(r => r.highlight).length;
for (const label of ['主库 '+total+' 笔','主库共有 '+highlights+' 笔创新案例','对照与待核的 '+watch.length+' 笔'])
  assert.ok(app.includes(label),'Update the data notes for '+label);
console.log({total, highlights, watch:watch.length, audits:audits.length, links:docs.size, routes:routes.size});
