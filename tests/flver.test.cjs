const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

test('Flver preserva seus endereços recebidos sem duplicação', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const {groups, batch} = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({groups: LINK_GROUPS, batch: FLVER_RECEIVED})'));
  const group = groups.find(item => item.category === 'Mais links' && item.name === 'Flver');
  assert.ok(group);
  assert.equal(batch.length, 1);
  const expected = batch[0][1].split('\n');
  const allUrls = groups.flatMap(item => item.links.split('\n').filter(Boolean));
  for (const url of expected) {
    assert.ok(group.links.split('\n').includes(url), url);
    assert.equal(allUrls.filter(value => value === url).length, 1, url);
  }
});
