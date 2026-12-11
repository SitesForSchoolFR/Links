const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

test('lote Godly OS preserva parâmetros e evita duplicatas', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const { groups, batch } = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({groups: LINK_GROUPS, batch: GODLY_OS_0001_2500})'));
  const group = groups.find(g => g.category === 'Mais links' && g.name === 'Godly OS');
  assert.ok(group && group.recent);
  assert.equal(batch.length, 2500);
  const counts = new Map();
  for (const g of groups) for (const url of g.links.split('\n').filter(Boolean)) {
    const key = url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const entries = new Set(group.links.split('\n'));
  for (let i = 1; i <= 2500; i++) {
    const url = `https://cdn.jsdelivr.net/gh/donoEla/Godly-OS-Workspac---Github@v4.1.0/index.svg?h=${String(i).padStart(4, '0')}`;
    assert.equal(batch[i - 1], url);
    assert.equal(counts.get(url.replace(/^https?:\/\//, '')), 1);
    assert.ok(entries.has(url));
  }
});
