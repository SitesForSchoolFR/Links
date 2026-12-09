const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
test('links úteis aparecem nas coleções corretas uma só vez', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const { groups, batch } = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({groups: LINK_GROUPS, batch: USEFUL_LINKS_RECEIVED})'));
  const key = x => x.replace(/^https?:\/\//i, '').replace(/\/$/, '').toLowerCase();
  const all = groups.flatMap(g => g.links.split('\n').filter(Boolean));
  assert.equal(batch.length, 3);
  for (const [category, name, url] of batch) {
    const group = groups.find(g => g.category === category && g.name === name);
    assert.ok(group && group.recent && group.links.split('\n').includes(url));
    assert.equal(all.filter(x => key(x) === key(url)).length, 1);
  }
});
