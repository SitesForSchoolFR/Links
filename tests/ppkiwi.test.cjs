const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
test('links ppkiwi visíveis preservam parâmetros e não criam duplicatas', () => {
  const code = fs.readFileSync(path.join(__dirname,'../assets/links.js'),'utf8');
  const {groups,batch} = JSON.parse(vm.runInNewContext(code + '\nJSON.stringify({groups:LINK_GROUPS,batch:PPKIWI_RECEIVED})'));
  const key = x => x.replace(/^https?:\/\//i, '').replace(/\/$/, '');
  const known = new Set(groups.flatMap(g => g.links.split('\n').filter(Boolean)).map(key));
  for (const [, , urls] of batch) for (const url of urls) { new URL(url); assert.ok(known.has(key(url)),url); }
  const funny = groups.find(g => g.name === 'Funny.py'); assert.ok(funny.recent);
  assert.equal(batch.find(x => x[1] === 'Achroma')[2].length, 6);
  assert.equal(batch.find(x => x[1] === 'Duck Math')[2].length, 10);
  assert.ok(funny.links.includes('https://cdn.jsdelivr.net/gh/ppkiwi-ppkiwigames/funny.py@main/svgs/fun.svg?1'));
});
