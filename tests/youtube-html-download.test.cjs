const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM, VirtualConsole } = require('jsdom');

const read = path => fs.readFileSync(path, 'utf8');

test('a coleção YouTube aparece em Mais links e contém o endereço solicitado', () => {
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', error => errors.push(error));
  const dom = new JSDOM(read('assets/codigo-catalogo.txt'), {
    url: 'https://example.org/',
    runScripts: 'dangerously',
    virtualConsole,
    beforeParse(window) { window.matchMedia = () => ({ matches: true }); }
  });
  const document = dom.window.document;
  const moreLinks = [...document.querySelectorAll('#filters button')]
    .find(button => button.dataset.category === 'Mais links');
  assert.ok(moreLinks, 'filtro Mais links');
  moreLinks.click();
  const card = [...document.querySelectorAll('.card')]
    .find(item => item.querySelector('h3')?.textContent === 'YouTube');
  assert.ok(card, 'coleção YouTube');
  const details = card.querySelector('details');
  details.open = true;
  details.dispatchEvent(new dom.window.Event('toggle'));
  assert.equal(card.querySelector('li a')?.getAttribute('href'), 'https://yt.chocolatemoo53.com');
  assert.equal(errors.length, 0, errors.map(error => error.message).join('\n'));
  dom.window.close();
});

test('o clique no download dá retorno visível ao visitante', () => {
  const dom = new JSDOM(read('index.html'), {
    url: 'https://sitesforschoolfr.github.io/Planos/',
    runScripts: 'outside-only'
  });
  const window = dom.window;
  window.eval(read('assets/source-code.js'));
  const link = window.document.querySelector('#source-download');
  link.addEventListener('click', event => event.preventDefault(), { once: true });
  link.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }));
  assert.match(window.document.querySelector('#source-download-status').textContent, /links-for-me\.html/);
  dom.window.close();
});

test('o HTML completo tem download nativo com nome .html, sem depender de CORS', () => {
  const artifact = read('assets/codigo-catalogo.txt');
  assert.match(artifact, /^\s*<!doctype html/i);
  assert.match(artifact, /name: 'YouTube', links: 'https:\/\/yt\.chocolatemoo53\.com'/);
  for (const [html, expectedHref] of [
    [read('index.html'), 'assets/codigo-catalogo.txt'],
    [artifact, '']
  ]) {
    const dom = new JSDOM(html, { url: 'https://sitesforschoolfr.github.io/Planos/' });
    const download = dom.window.document.querySelector('#source-download');
    assert.ok(download, 'link de download do HTML');
    assert.equal(download.getAttribute('href'), expectedHref);
    assert.equal(download.getAttribute('download'), 'links-for-me.html');
    dom.window.close();
  }
});
