const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('endereços indicados são removidos e Bull33 mantém S3 e Novos', () => {
  const source = fs.readFileSync('assets/links.js', 'utf8');
  for (const host of ['hcxrt', 'qqfum', 'kmr', 'aafxr', 'gjlb', 'education']) {
    assert.ok(!source.includes(`${host}.sesaech.gob.mx`), host);
  }
  assert.ok(!source.includes('http://luna.cobos.mx/'));
  const groups = vm.runInNewContext(source + '\nLINK_GROUPS');
  const bull = groups.find(group => group.category === 'Melhores' && group.name === 'Bull33');
  assert.ok(bull.recent);
  assert.ok(bull.links.includes('superbull.s3.amazonaws.com/index.svg'));
  assert.ok(bull.links.includes('bull-33.bagatz.com'));
});
