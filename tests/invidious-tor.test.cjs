const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const linksSource = fs.readFileSync('assets/links.js', 'utf8');
const groups = vm.runInNewContext(`${linksSource}\nLINK_GROUPS`, { URL }, { timeout: 30000 });

function exactKey(value) {
  const raw = value.trim();
  const address = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  const beforeQuery = raw.split(/[?#]/, 1)[0];
  const path = address.pathname === '/' && !beforeQuery.endsWith('/') ? '' : address.pathname;
  const scheme = address.host.toLowerCase() === 'yt.chocolatemoo53.com' ? `${address.protocol}//` : '';
  return `${scheme}${address.host.toLowerCase()}${path}${address.search}${address.hash}`;
}

function bothSlashForms(value) {
  const address = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
  const path = address.pathname.replace(/\/+$/, '');
  return [`${address.origin}${path}`, `${address.origin}${path || ''}/`];
}

test('Invidious endpoints are in YouTube; Onion Services are also in a separate Tor collection', () => {
  const youtube = groups.find(group => group.category === 'Mais links' && group.name === 'YouTube');
  const tor = groups.find(group => group.category === 'Mais links' && group.name === 'Tor');
  assert.ok(youtube, 'YouTube collection exists');
  assert.ok(tor, 'Tor collection exists');

  const expectedYouTube = [
    'http://inv.nadeko.net',
    'http://invidious.nerdvpn.de',
    'https://yt.chocolatemoo53.com',
    'http://yt.chocolatemoo53.com',
    'http://invidious.tiekoetter.com',
    'http://nadekoohummkxncchcsylr3eku36ze4waq4kdrhcqupckc3pe5qq.b32.i2p/',
    'http://invidious-nerdvpn.i2p/',
    'http://inv-ygg.nadeko.net',
    'https://inv.nadeko.ygg/'
  ];
  const expectedTor = [
    'http://inv.nadekonw7plitnjuawu6ytjsl7jlglk2t6pyq6eftptmiv3dvqndwvyd.onion/',
    'http://nerdvpneaggggfdiurknszkbmhvjndks5z5k3g5yp4nhphflh3n3boad.onion/'
  ];

  for (const [group, addresses] of [[youtube, expectedYouTube], [tor, expectedTor]]) {
    const links = group.links.split(/\s+/).filter(Boolean);
    const present = new Set(links.map(exactKey));
    for (const address of addresses) {
      for (const variant of bothSlashForms(address)) {
        const key = exactKey(variant);
        assert.ok(present.has(key), `${group.name} is missing ${variant}`);
        assert.equal(links.filter(link => exactKey(link) === key).length, 1, `${variant} should not be duplicated`);
      }
    }
  }
});

test('copy/export normalization keeps Tor, I2P, and Yggdrasil protocols intact', () => {
  const appSource = fs.readFileSync('assets/app.js', 'utf8');
  const match = appSource.match(/function httpsLinks\(text\) \{[\s\S]*?\n\}/);
  assert.ok(match, 'httpsLinks helper exists');
  const normalize = vm.runInNewContext(`(${match[0]})`);
  assert.equal(
    normalize('http://hidden.onion/\nhttp://mirror.i2p/\nhttps://mirror.ygg/\nhttp://inv-ygg.nadeko.net\nhttp://example.com/video\nhttp://yt.chocolatemoo53.com\nhttps://yt.chocolatemoo53.com'),
    'http://hidden.onion/\nhttp://mirror.i2p/\nhttps://mirror.ygg/\nhttp://inv-ygg.nadeko.net\nhttps://example.com/video\nhttp://yt.chocolatemoo53.com\nhttps://yt.chocolatemoo53.com'
  );
});
