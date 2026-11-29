const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('endereços não verificáveis são ocultados sem bloquear os que carregaram', () => {
  const links = fs.readFileSync('assets/links.js', 'utf8');
  const app = fs.readFileSync('assets/app.js', 'utf8').split("let category = 'Todos';")[0];
  const data = vm.runInNewContext(`${links}\n${app}\n({ groups, linkIsAvailableForDisplay })`, {
    URL, document: { querySelector() { return {}; } }
  });
  for (const url of ['http://aurora.elysiumeco.net', 'https://ddfg.pulsaudio.ro/',
    'https://achcroma.bagatz.com/', 'https://glxy.b-cdn.net/',
    'https://s3.amazonaws.com/history-classroom/index.html',
    'https://s3.us-east-2.amazonaws.com/bravemarble93/index.html']) {
    assert.equal(data.linkIsAvailableForDisplay(url), false, url);
    assert.ok(data.groups.every(group => !group.urls.includes(url)), url);
  }
  for (const url of ['https://bull-33.bagatz.com/', 'https://void.bagatz.com/', 'https://re-vault.bagatz.com/',
    'https://d65ntvxoot46b.cloudfront.net/', 'https://s3.amazonaws.com/other-bucket/index.html']) {
    assert.equal(data.linkIsAvailableForDisplay(url), true, url);
  }
  assert.ok(data.groups.every(group => group.urls.length > 0));
});
