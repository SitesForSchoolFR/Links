const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
test('lote recebido mantém URLs nas coleções e evita duplicatas', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const result = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({groups: LINK_GROUPS, batches: RECEIVED_ASTRA_FERN_BATCH})'));
  const old = JSON.parse(vm.runInNewContext(source.split('// Endereços recebidos sem data de publicação confirmada.')[0] + '\nJSON.stringify(LINK_GROUPS)'));
  const key = value => { const u = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`); return `${u.hostname}${u.pathname.replace(/\/$/, '')}${u.search}${u.hash}`; };
  for (const [category, name, lines] of result.batches) {
    const group = result.groups.find(g => g.category === category && g.name === name);
    const prior = old.find(g => g.category === category && g.name === name);
    assert.ok(group.recent);
    for (const url of lines.split(/\s+/)) {
      const previous = prior ? prior.links.split('\n').filter(Boolean).filter(v => key(v) === key(url)).length : 0;
      assert.equal(group.links.split('\n').filter(Boolean).filter(v => key(v) === key(url)).length, Math.max(1, previous), url);
    }
  }
});
