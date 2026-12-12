const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { JSDOM } = require('jsdom');

test('FigureOS tem dois endereços exatos e sem duplicatas', () => {
  const src = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const groups = JSON.parse(vm.runInNewContext(src + '\nJSON.stringify(LINK_GROUPS)'));
  const figure = groups.find(g => g.category === 'Mais links' && g.name === 'FigureOS');
  assert.ok(figure && figure.recent);
  const urls = ['https://figure-os-v3.b-cdn.net/', 'https://base-figure.figure-softwares.workers.dev/'];
  assert.deepEqual(figure.links.split('\n'), urls);
  for (const url of urls) assert.equal(groups.flatMap(g => g.links.split('\n')).filter(u => u.replace(/^https?:\/\//,'').replace(/\/$/,'') === url.replace(/^https?:\/\//,'').replace(/\/$/,'')).length, 1);
});

test('aba OS contém as coleções solicitadas e mantém categorias originais', () => {
  const dom = new JSDOM('<div id="filters"></div><input id="search"><span id="total"></span><div id="grid"></div><span id="results"></span><span id="empty"></span>', {url:'https://example.org/',runScripts:'outside-only'});
  const w = dom.window;
  const source = fs.readFileSync(path.join(__dirname, '../assets/app.js'), 'utf8').split('// O som é opt-in')[0];
  w.eval(`const LINK_GROUPS = [${[['Mais links','SolaraOS'],['Estudos','Solara'],['Estudos','Aurora'],['Estudos','Revault'],['Estudos','Galaxy V7'],['Mais links','FigureOS'],['Jogos','Outro']].map(([category,name],i)=>`{category:${JSON.stringify(category)},name:${JSON.stringify(name)},links:'https://example.org/${i}',recent:true}`).join(',')}]; const UNBLOCKER_COLLECTIONS = new Set(); function isOldLink(){return false;}\n${source}`);
  const d=w.document, click = name => [...d.querySelectorAll('#filters button')].find(b=>b.dataset.category===name).click();
  click('OS');
  assert.deepEqual([...d.querySelectorAll('.card h3')].map(e=>e.textContent), ['SolaraOS','Solara','Aurora','Revault','Galaxy V7','FigureOS']);
  click('Estudos');
  assert.deepEqual([...d.querySelectorAll('.card h3')].map(e=>e.textContent), ['Solara','Aurora','Revault','Galaxy V7']);
  click('Novos'); assert.equal(d.querySelectorAll('.card').length,7);
  dom.window.close();
});
