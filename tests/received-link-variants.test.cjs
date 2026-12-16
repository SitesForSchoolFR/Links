const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('assets/links.js', 'utf8');
const { groups, received } = vm.runInNewContext(
  `${source}\n({ groups: LINK_GROUPS, received: RECEIVED_TRAILING_SLASH_LINKS })`,
  { URL },
  { timeout: 30000 }
);

function parseAddress(value) {
  const raw = value.trim();
  return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
}

function exactKey(value) {
  const raw = value.trim();
  const address = parseAddress(raw);
  const beforeQuery = raw.split(/[?#]/, 1)[0];
  const path = address.pathname === '/' && !beforeQuery.endsWith('/') ? '' : address.pathname;
  return `${address.host.toLowerCase()}${path}${address.search}${address.hash}`;
}

function variants(value) {
  const address = parseAddress(value);
  const path = address.pathname.replace(/\/+$/, '');
  const suffix = `${address.search}${address.hash}`;
  return [
    `${address.origin}${path}${suffix}`,
    `${address.origin}${path || ''}/${suffix}`
  ];
}

test('new user-submitted links are kept in their named collections with both slash forms', () => {
  assert.equal(received.length, 21, 'all named and unnamed batches should be represented');
  assert.equal(received.reduce((total, [, , links]) => total + links.split('\n').filter(Boolean).length, 0), 103);

  const newNames = ['Interstellar', 'DogeUB', 'TungTung Stella', 'Rook Mochi', 'Truffled', 'Lunar v3', 'Glim', 'Tor', 'Links without names ig'];
  for (const name of newNames) {
    assert.equal(groups.filter(group => group.name === name).length, 1, `${name} should be one collection`);
  }

  for (const [category, name, entries] of received) {
    const group = groups.find(item => item.category === category && item.name === name);
    assert.ok(group, `missing collection ${category} / ${name}`);
    const present = new Set(group.links.split(/\s+/).filter(Boolean).map(exactKey));
    for (const entry of entries.split('\n').filter(Boolean)) {
      for (const address of variants(entry)) {
        assert.ok(present.has(exactKey(address)), `${name} is missing ${address}`);
      }
    }
  }

  const unnamed = groups.find(group => group.category === 'Mais links' && group.name === 'Links without names ig');
  for (const host of ['farms.bistrivet.eu', 'eschoolr.com', 'stonebridge-classwork-9.s3.us-east-2.amazonaws.com', 'cancer.hardinmt.com']) {
    assert.ok(unnamed.links.includes(host), `${host} should be in Links without names ig`);
  }
});
