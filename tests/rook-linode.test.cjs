const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
test('lote Linode não adiciona links repetidos em outras coleções', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const before = JSON.parse(vm.runInNewContext(source.split('// Endereços completos separados da mensagem;')[0] + '\nJSON.stringify(LINK_GROUPS)'));
  const data = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({groups:LINK_GROUPS,batch:ROOK_LINODE_RECEIVED})'));
  // Treat slash/no-slash variants as distinct exact targets from the user request.
  const key = value => value.replace(/^https?:\/\//i, '').toLowerCase();
  for (const [category, name, lines] of data.batch) for (const url of lines.split('\n')) {
    const all = groups => groups.flatMap(g => g.links.split('\n').filter(x => key(x) === key(url)).map(() => g));
    const previous = all(before), current = all(data.groups);
    assert.equal(current.length, Math.max(previous.length, 1), url);
    if (!previous.length) assert.ok(current.some(g => g.category === category && g.name === name && g.recent), url);
  }
});
