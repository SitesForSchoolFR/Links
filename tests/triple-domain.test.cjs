const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
test('lote de três domínios e URLs concatenadas são integrados', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const {groups, triples, extra} = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({groups: LINK_GROUPS, triples: TRIPLE_DOMAIN_RECEIVED, extra: CONCATENATED_RECEIVED})'));
  const key = x => x.replace(/^https?:\/\//i, '').replace(/\/$/, '').toLowerCase();
  const all = groups.flatMap(g => g.links.split('\n').filter(Boolean));
  const input = triples.flatMap(([,,prefix]) => ['mydreamworld.co.za','hciledcloud.com','donadescuentos.cl'].map(d => `http://${prefix}.${d}`)).concat(extra.flatMap(([,,lines]) => lines.split('\n')));
  assert.equal(input.length, 85);
  for (const url of input) {
    assert.ok(all.some(x => key(x) === key(url)), url);
    assert.equal(all.filter(x => key(x) === key(url)).length, 1, url);
  }
  for (const [, name] of triples.concat(extra)) assert.ok(groups.find(g => g.name === name && g.recent), name);
});
