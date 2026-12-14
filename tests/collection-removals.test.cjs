const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('coleções removidas não são recriadas por lotes posteriores nem ficam no filtro Unblocker', () => {
  const source = [read('assets/links.js'), read('assets/chat-links.js'), read('assets/unblockers.js')].join('\n');
  const data = JSON.parse(vm.runInNewContext(`${source}\nJSON.stringify({
    groups: LINK_GROUPS.map(({category, name}) => ({category, name})),
    chatBatches: NOV_DEC_CHAT_LINKS.map(({name}) => name),
    unblockers: [...UNBLOCKER_COLLECTIONS]
  })`, {URL}));
  const removed = ['Velara', 'Glim', 'Interstellar', 'DogeUB', 'Flight Academy Pack'];
  const portableHtml = read('assets/codigo-catalogo.txt');
  for (const name of removed) {
    assert.equal(data.groups.some(group => group.name === name), false, `${name} continua no catálogo`);
    assert.equal(data.chatBatches.includes(name), false, `${name} será recriada pelo lote do chat`);
    assert.equal(data.unblockers.some(value => value.endsWith(`|${name}`)), false, `${name} continua no filtro Unblocker`);
    const escaped = name.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&');
    assert.doesNotMatch(portableHtml, new RegExp(`name\\s*:\\s*(['\"])${escaped}\\1`), `${name} continua no HTML copiável`);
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
  assert.equal(new Set(featuredLinks).size, featuredLinks.length, 'Xylora não deve ter links exatos duplicados em Melhores');
  for (const url of originalLinks) assert.ok(featuredLinks.includes(url), `Xylora não foi copiado inteiro para Melhores: ${url}`);
  assert.ok(originalLinks.includes('https://xylora.nwmteducationalcoop.org/'));
});
