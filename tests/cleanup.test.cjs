const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('endereços especificados foram excluídos do catálogo e exceções preservadas', () => {
  const source = fs.readFileSync('assets/links.js', 'utf8');
  const removed = ['elysiumeco.net', 'olaraos.s3.amazonaws.com/index.html',
    's3.amazonaws.com/olaraos/index.html', 's3.amazonaws.com/solaraos/index.html',
    'solaraos.s3.amazonaws.com/index.html', 's3.amazonaws.com/history-classroom/index.html',
    'd2460bmcqrol01.cloudfront.net', 'd329oui0a76my.cloudfront.net', 'glxy.b-cdn.net',
    'mantle-menu.pages.dev', 'achcroma.bagatz.com', 'edu-rocks.bagatz.com',
    'luna.bagatz.com', 'lunaris.bagatz.com',
    ...['bravemarble93','roughpebble80','cozypillow45','luckypebble87','fancymaple62',
      'boldmuffin94','cozymaple26','dustylemon10'].map(name => `s3.us-east-2.amazonaws.com/${name}/index.html`)];
  for (const value of removed) assert.ok(!source.includes(value), value);
  const groups = vm.runInNewContext(source + '\nLINK_GROUPS');
  const bagatz = groups.find(g => g.name === 'Bagatz Pack').links;
  for (const host of ['bull-33.bagatz.com', 'void.bagatz.com', 're-vault.bagatz.com']) assert.ok(bagatz.includes(host), host);
  for (const host of ['software.freedom-tw.com', 'bull.gcranjit.com.np', 'mantle-menu.mantleunblocked.workers.dev',
    'd65ntvxoot46b.cloudfront.net', 'dolx69675hbws.cloudfront.net']) assert.ok(source.includes(host), host);
});
