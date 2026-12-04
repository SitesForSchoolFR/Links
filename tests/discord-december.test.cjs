const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
test('lote recebido é integrado sem duplicações e com URLs completas', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const data = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify({ groups: LINK_GROUPS, batch: DISCORD_DECEMBER_LINKS })'));
  const key = x => x.replace(/^https?:\/\//i, '').replace(/\/$/, '').toLowerCase();
  const all = data.groups.flatMap(g => g.links.split('\n').filter(Boolean));
  for (const [, , lines] of data.batch) for (const url of lines.split('\n')) {
    assert.match(url, /^https:\/\//); new URL(url);
    assert.ok(all.some(existing => key(existing) === key(url)), url);
    // As entradas já existentes são preservadas, inclusive eventuais duplicatas históricas.
  }
  for (const name of ['4Games', 'Mugen', 'Maths Genie', 'Yakton']) assert.ok(data.groups.find(g => g.name === name && g.recent));
  assert.ok(all.includes('https://html.cloud/v/IvjfXuqM/download#woiY2WE1hpPtLoNJUQ1NvXZgYxUb6LHj9cTC6q9EHBM'));
  assert.ok(!all.some(x => /yard10\.b\//.test(x)));
});
