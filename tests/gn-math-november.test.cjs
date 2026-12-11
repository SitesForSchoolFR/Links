const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

test('GN-Math preserva links, datas e evita duplicatas', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const {groups, received, dates} = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({groups: LINK_GROUPS, received: GN_MATH_NOVEMBER_RECEIVED, dates: [...LINK_DATES]})'));
  const counts = new Map();
  const key = url => url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
  for (const group of groups) for (const url of group.links.split('\n').filter(Boolean)) {
    const k = key(url); const entries = counts.get(k) || []; entries.push(group); counts.set(k, entries);
  }
  const datesMap = new Map(dates);
  const urls = received.flatMap(([date, lines]) => lines.split('\n').map(url => [date,url]));
  assert.equal(urls.length, 98);
  for (const [date,url] of urls) {
    const entries = counts.get(key(url));
    assert.ok(entries && entries.length === 1, url);
    assert.ok(entries[0].recent, url);
    const stored = entries[0].links.split('\n').find(v => key(v) === key(url));
    const storedUrl = /^https?:\/\//i.test(stored) ? stored : `https://${stored}`;
    assert.ok(datesMap.get(storedUrl) <= date, url);
  }
});
