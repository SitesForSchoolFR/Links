const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('endereço reportado é removido sem retirar Bull33 de Novos', () => {
  const source = fs.readFileSync('assets/links.js', 'utf8');
  assert.ok(!source.includes('aafxr.sesaech.gob.mx'));
  const groups = vm.runInNewContext(source + '\nLINK_GROUPS');
  const bull = groups.find(g => g.category === 'Melhores' && g.name === 'Bull33');
  assert.ok(bull.recent);
  assert.ok(bull.links.includes('bull-33.bagatz.com'));
  assert.ok(bull.links.split('\n').filter(Boolean).length > 1);
});
