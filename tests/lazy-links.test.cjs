const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

test('coleções só criam links ao abrir e carregam em páginas sem perder a busca', () => {
  const dom = new JSDOM('<div id="filters"></div><input id="search"><span id="total"></span><div id="grid"></div><span id="results"></span><span id="empty"></span><span id="favorite-status"></span>', {url:'https://example.org/',runScripts:'outside-only'});
  const w = dom.window;
  const source = fs.readFileSync(path.join(__dirname, '../assets/app.js'), 'utf8').split('// O som é opt-in')[0];
  w.eval(`const LINK_GROUPS=[{category:'Jogos',name:'Grande',links:Array.from({length:121},(_,i)=>'https://example.org/'+i).join('\\n'),recent:true}]; const UNBLOCKER_COLLECTIONS=new Set(); function isOldLink(){return true;}\n${source}`);
  const d = w.document; const details = d.querySelector('details');
  assert.equal(d.querySelectorAll('li').length, 0);
  details.open = true; details.dispatchEvent(new w.Event('toggle'));
  assert.equal(d.querySelectorAll('li').length, 50);
  const more = d.querySelector('.load-more-links'); assert.equal(more.hidden, false);
  more.click(); assert.equal(d.querySelectorAll('li').length, 100);
  more.click(); assert.equal(d.querySelectorAll('li').length, 121); assert.equal(more.hidden, true);
  const input = d.querySelector('#search'); input.value = '/120'; input.dispatchEvent(new w.Event('input'));
  assert.equal(d.querySelectorAll('li').length, 1);
  assert.equal(d.querySelector('li a').href, 'https://example.org/120');
  dom.window.close();
});
