const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('Interstellar e Flver incluem os nove endereços sem duplicar', () => {
  const source = fs.readFileSync(require('node:path').join(__dirname, '../assets/links.js'), 'utf8');
  const {groups, batch} = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({groups: LINK_GROUPS, batch: INTERSTELLAR_FLVER_RECEIVED})'));
  const key = x => x.replace(/^https?:\/\//i, '').replace(/\/$/, '').toLowerCase();
  const urls = groups.flatMap(g => g.links.split('\n').filter(Boolean));
  for (const [name, lines] of batch) {
    const group = groups.find(g => g.name === name && g.category === 'Mais links');
    assert.ok(group.recent);
    for (const url of lines.split('\n')) {
      assert.ok(group.links.split('\n').some(x => key(x) === key(url)), url);
      assert.equal(urls.filter(x => key(x) === key(url)).length, 1, url);
    }
  }
});
