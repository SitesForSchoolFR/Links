const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('lote Bull33 e Astra preserva coleções, Novos e endereços únicos', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const data = JSON.parse(vm.runInNewContext(source + `\nJSON.stringify({ groups: LINK_GROUPS.filter(g => g.name === 'Bull33' || g.name === 'Astra'), batches: BULL_ASTRA_VERIFIED, dates: BULL_ASTRA_VERIFIED.flatMap(b => b[2].split('\\n')).map(url => isOldLink(url)) })`));
  assert.equal(data.batches[0][2].split('\n').length, 12);
  assert.equal(data.batches[1][2].split('\n').length, 7);
  for (const [category, name, lines] of data.batches) {
    const group = data.groups.find(g => g.category === category && g.name === name);
    assert.ok(group.recent);
    for (const url of lines.split('\n')) {
      const key = value => value.replace(/^https?:\/\//i, '').replace(/\/$/, '');
      assert.equal(group.links.split('\n').filter(value => key(value) === key(url)).length, 1, url);
    }
  }
  assert.ok(data.dates.every(value => !value));
});
