const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
test('Duck Math mantém todos os IDs, domínios e parâmetros recebidos', () => {
  const text = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const data = JSON.parse(vm.runInNewContext(text + '\nJSON.stringify({groups: LINK_GROUPS, batch: DUCKMATH_DAILY_RECEIVED})'));
  assert.equal(data.batch.length, 2500);
  assert.equal(new Set(data.batch).size, 2500);
  const prefixes = [
    'https://cdn.statically.io/gh/donoEla/daily-linkdrops/main/DuckMath.html',
    'https://esm.sh/gh/donoEla/daily-linkdrops@main/DuckMath.html',
    'https://cdn.esm.sh/gh/donoEla/daily-linkdrops@main/DuckMath.html',
    'https://raw.esm.sh/gh/donoEla/daily-linkdrops@main/DuckMath.html',
    'https://rawcdn.githack.com/donoEla/daily-linkdrops/main/DuckMath.html',
    'https://raw.githack.com/donoEla/daily-linkdrops/main/DuckMath.html'
  ];
  const group = data.groups.find(g => g.category === 'Jogos' && g.name === 'Duck Math');
  assert.ok(group.recent);
  const catalog = data.groups.flatMap(g => g.links.split('\n').filter(Boolean));
  const count = new Map();
  for (const url of catalog) count.set(url, (count.get(url) || 0) + 1);
  for (let id = 383; id <= 2882; id++) {
    const url = `${prefixes[id % 6]}?id=${id}&mirror=v${Math.floor(id / 6) + 1}`;
    assert.equal(data.batch[id - 383], url); assert.equal(count.get(url), 1, url);
    assert.ok(group.links.includes(url), url);
  }
  assert.equal(data.batch[0], 'https://raw.githack.com/donoEla/daily-linkdrops/main/DuckMath.html?id=383&mirror=v64');
  assert.equal(data.batch.at(-1), 'https://cdn.esm.sh/gh/donoEla/daily-linkdrops@main/DuckMath.html?id=2882&mirror=v481');
});
