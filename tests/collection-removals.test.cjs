const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('removed collections stay out of old sources; explicitly requested names return with new links', () => {
  const source = [read('assets/links.js'), read('assets/chat-links.js'), read('assets/unblockers.js')].join('\n');
  const data = JSON.parse(vm.runInNewContext(`${source}\nJSON.stringify({
    groups: LINK_GROUPS.map(({category, name, links}) => ({category, name, links})),
    chatBatches: NOV_DEC_CHAT_LINKS.map(({name}) => name),
    unblockers: [...UNBLOCKER_COLLECTIONS]
  })`, {URL}));
  const removed = ['Velara', 'Flight Academy Pack'];
  const readded = new Map([
    ['Glim', ['https://s3.amazonaws.com/deskloft/index.html']],
    ['Interstellar', ['https://pineloft.us-lax-4.linodeobjects.com/index.html', 'https://is5y.z13.web.core.windows.net']],
    ['DogeUB', ['https://studybase.us-lax-4.linodeobjects.com/index.html']]
  ]);
  const portableHtml = read('assets/codigo-catalogo.txt');
  for (const name of removed) {
    assert.equal(data.groups.some(group => group.name === name), false, `${name} remains in the catalog`);
    assert.equal(data.chatBatches.includes(name), false, `${name} would be recreated by the chat batch`);
    assert.equal(data.unblockers.some(value => value.endsWith(`|${name}`)), false, `${name} remains in the Unblocker filter`);
    const escaped = name.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&');
    assert.doesNotMatch(portableHtml, new RegExp(`name\\s*:\\s*(['\"])${escaped}\\1`), `${name} remains in the portable HTML`);
  }
  for (const [name, expectedLinks] of readded) {
    const group = data.groups.find(item => item.category === 'Mais links' && item.name === name);
    assert.ok(group, `${name} was re-added with the requested links`);
    for (const url of expectedLinks) assert.ok(group.links.includes(url), `${name} is missing ${url}`);
    assert.equal(data.chatBatches.includes(name), false, `${name} should not come from the old chat batch`);
    assert.equal(data.unblockers.some(value => value.endsWith(`|${name}`)), false, `${name} should not enter the Unblocker filter`);
  }
  assert.match(portableHtml, /Destaque Xylora em Melhores/);
});

test('Melhores continua no catálogo e Xylora mantém a coleção original e seus links em destaque', () => {
  const data = JSON.parse(vm.runInNewContext(`${read('assets/links.js')}\nJSON.stringify(LINK_GROUPS.map(({category, name, links}) => ({category, name, links})))`, {URL}));
  const original = data.find(group => group.category === 'Mais links' && group.name === 'Xylora');
  const featured = data.find(group => group.category === 'Melhores' && group.name === 'Xylora');
  assert.ok(data.some(group => group.category === 'Melhores'));
  assert.ok(original);
  assert.ok(featured);
  const originalLinks = original.links.split('\n').filter(Boolean);
  const featuredLinks = featured.links.split('\n').filter(Boolean);
  assert.ok(originalLinks.length > 0);
  assert.equal(new Set(featuredLinks).size, featuredLinks.length, 'Xylora must not have duplicate exact links in Best');
  for (const url of originalLinks) assert.ok(featuredLinks.includes(url), `Xylora was not fully copied to Best: ${url}`);
  assert.ok(originalLinks.includes('https://xylora.nwmteducationalcoop.org/'));
});
