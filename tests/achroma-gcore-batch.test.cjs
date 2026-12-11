const { test } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

test('lote Achroma mantém todos os parâmetros exatos e não duplica URLs', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const { groups, ids } = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({groups: LINK_GROUPS, ids: ACHROMA_GCORE_IDS})'));
  assert.equal(ids.length, 2500);
  assert.equal(new Set(ids).size, 2500);
  assert.ok(ids.every(id => /^\d{11}$/.test(id)));
  assert.equal(ids.filter(id => id.startsWith('0')).length, 243);
  assert.equal(crypto.createHash('sha256').update(ids.join('\n')).digest('hex'), '54048e0a171935caf351fde26f0993b9d3d0eb8954e55520b626c7c26d969c8e');
  const group = groups.find(g => g.category === 'Mais links' && g.name === 'Achroma');
  assert.ok(group.recent);
  const counts = new Map();
  for (const g of groups) for (const url of g.links.split('\n').filter(Boolean)) {
    const key = url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  for (const id of ids) {
    const key = `gcore.jsdelivr.net/gh/achroma-ubg/svg@latest/index.svg?h=${id}`;
    assert.equal(counts.get(key), 1, key);
  }
});
