const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
test('links recebidos mantêm coleções, não duplicam e não inventam dados', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const data = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({ groups: LINK_GROUPS, batches: RECEIVED_MIXED_LINKS, dates: [...LINK_DATES] })'));
  const before = JSON.parse(vm.runInNewContext(source.split('// Endereços completos recebidos sem data;')[0] + '\nJSON.stringify(LINK_GROUPS)'));
  const key = value => value.replace(/^https?:\/\//i, '').replace(/\/$/, '');
  for (const [category, name, lines] of data.batches) {
    const group = data.groups.find(g => g.category === category && g.name === name);
    const prior = before.find(g => g.category === category && g.name === name);
    assert.ok(group.recent);
    for (const url of lines.split(/\s+/).filter(Boolean)) {
      assert.ok(!url.includes('...')); assert.doesNotThrow(() => new URL(url));
      const count = group.links.split('\n').filter(item => key(item) === key(url)).length;
      const old = prior ? prior.links.split('\n').filter(item => key(item) === key(url)).length : 0;
      assert.equal(count, Math.max(old, 1), url);
    }
  }
});
