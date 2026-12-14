const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

test('ProxyFox gera 2000 links main em Novos na ordem dos CDNs', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const result = vm.runInNewContext(source + `\nJSON.stringify({ group: LINK_GROUPS.find(g => g.name === 'ProxyFox'), old: proxyFoxLinks.filter(url => isOldLink(url)).length })`);
  const { group, old } = JSON.parse(result);
  assert.equal(group.category, 'Mais links');
  assert.equal(group.recent, true);
  assert.equal(old, 0);
  const urls = group.links.split('\n');
  const prefixes = [
    'https://cdn.jsdelivr.net/gh/CaptainCSS/proxyfox-mxyxt@main/',
    'https://fastly.jsdelivr.net/gh/CaptainCSS/proxyfox-mxyxt@main/',
    'https://gcore.jsdelivr.net/gh/CaptainCSS/proxyfox-mxyxt@main/',
    'https://testingcf.jsdelivr.net/gh/CaptainCSS/proxyfox-mxyxt@main/',
    'https://cdn.statically.io/gh/CaptainCSS/proxyfox-mxyxt/main/',
    'https://rawcdn.githack.com/CaptainCSS/proxyfox-mxyxt/main/',
    'https://raw.githack.com/CaptainCSS/proxyfox-mxyxt/main/',
    'https://raw.githubusercontent.com/CaptainCSS/proxyfox-mxyxt/main/',
    'https://esm.sh/gh/CaptainCSS/proxyfox-mxyxt@main/',
    'https://raw.esm.sh/gh/CaptainCSS/proxyfox-mxyxt@main/'
  ];
  assert.equal(urls.length, 2000);
  assert.equal(new Set(urls).size, 2000);
  urls.forEach((url, index) => assert.equal(url, `${prefixes[index % 10]}v${String(index + 1).padStart(4, '0')}/proxyfox.svg`));
});

test('ProxyFox aparece em Novos e permite copiar links', async () => {
  const { JSDOM } = require('jsdom');
  const root = path.join(__dirname, '..');
  const links = fs.readFileSync(path.join(root, 'assets/links.js'), 'utf8');
  const unblockers = fs.readFileSync(path.join(root, 'assets/unblockers.js'), 'utf8');
  const app = fs.readFileSync(path.join(root, 'assets/app.js'), 'utf8').split('// O som é opt-in')[0];
  const dom = new JSDOM('<div id="grid"></div><div id="filters"></div><input id="search"><div id="total"></div><div id="results"></div><div id="empty"></div><div id="favorite-status"></div>', { url: 'https://example.org/', runScripts: 'outside-only' });
  try {
    let copied = '';
    Object.defineProperty(dom.window.navigator, 'clipboard', { value: { writeText: async text => { copied = text; } } });
    dom.window.eval(`${links}\n${unblockers}\n${app}`);
    dom.window.document.querySelector('[data-category="Novos"]').click();
    const card = [...dom.window.document.querySelectorAll('.card')].find(el => el.querySelector('h3').textContent === 'ProxyFox');
    assert.ok(card);
    const details = card.querySelector('details');
    details.open = true;
    details.dispatchEvent(new dom.window.Event('toggle'));
    assert.equal(card.querySelectorAll('li').length, 50);
    card.querySelector('.copy-link').click();
    await Promise.resolve();
    assert.equal(copied, 'https://cdn.jsdelivr.net/gh/CaptainCSS/proxyfox-mxyxt@main/v0001/proxyfox.svg');
    card.querySelector('.copy-all').click();
    await Promise.resolve();
    assert.equal(copied.split('\n').length, 2000);
  } finally { dom.window.close(); }
});
