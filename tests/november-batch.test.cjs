const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('lote de novembro é deduplicado e preserva datas e coleções', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const data = JSON.parse(vm.runInNewContext(source + `\nJSON.stringify({ groups: LINK_GROUPS, batch: NOVEMBER_VERIFIED, dates: [...LINK_DATES], old: isOldLink('https://kizzy.familiawhite.com.ar/', new Date(2027, 0, 1)) })`));
  const before = JSON.parse(vm.runInNewContext(source.split('// Publicações recebidas de novembro:')[0] + '\nJSON.stringify(LINK_GROUPS)'));
  const key = url => url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
  const dates = new Map(data.dates);
  assert.equal(data.old, true);
  for (const [category, name, date, lines] of data.batch) {
    const group = data.groups.find(item => item.category === category && item.name === name);
    assert.ok(group.recent, name);
    for (const url of lines.split('\n')) {
      const matches = data.groups.flatMap(g => g.links.split('\n').filter(item => key(item) === key(url)));
      const previous = before.flatMap(g => g.links.split('\n').filter(item => key(item) === key(url)));
      assert.equal(matches.length, Math.max(1, previous.length), url);
      if (date) assert.ok(dates.get(/^https?:\/\//i.test(matches[0]) ? matches[0] : `https://${matches[0]}`) <= date, url);
      // Uma postagem posterior pode fornecer data antes desconhecida.
    }
  }
});
