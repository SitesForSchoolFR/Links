const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
test('lote recebido permanece nas coleções sem novas duplicatas', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const before = JSON.parse(vm.runInNewContext(source.split('// Endereços recebidos sem data de postagem confirmada.')[0] + '\nJSON.stringify(LINK_GROUPS)'));
  const data = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({groups:LINK_GROUPS,batch:RECEIVED_LINODE_BATCH})'));
  // Preserve a trailing slash: the new user batch deliberately keeps both URL forms.
  const key = value => value.replace(/^https?:\/\//i, '').toLowerCase();
  for (const [category, name, lines] of data.batch) {
    const group = data.groups.find(g => g.category === category && g.name === name);
    const prior = before.find(g => g.category === category && g.name === name);
    assert.ok(group.recent, name);
    for (const url of lines.split(/\s+/)) {
      const previous = prior.links.split('\n').filter(v => key(v) === key(url)).length;
      assert.equal(group.links.split('\n').filter(v => key(v) === key(url)).length, Math.max(previous, 1), url);
    }
  }
});
