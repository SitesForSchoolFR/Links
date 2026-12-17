const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
test('filtros aparecem ordenados, sem repetição e permanecem funcionais', () => {
 const dom = new JSDOM('<div id="filters"></div><input id="search"><span id="total"></span><div id="grid"></div><span id="results"></span><span id="empty"></span>', {url:'https://example.org/',runScripts:'outside-only'});
 const w=dom.window; const source=fs.readFileSync(path.join(__dirname,'../assets/app.js'),'utf8').split('// O som é opt-in')[0];
 w.eval(`const LINK_GROUPS=[{category:'Estudos',name:'Opium',links:'https://example.org/',recent:true},{category:'Jogos',name:'Jogo',links:'https://example.net/',recent:true},{category:'Filmes',name:'Filme',links:'https://example.com/'},{category:'Antigos',name:'Outro',links:'https://example.edu/'}]; const UNBLOCKER_COLLECTIONS=new Set(); function isOldLink(){return true;}\n${source}`);
 const buttons=[...w.document.querySelectorAll('#filters button')]; const names=buttons.map(b=>b.dataset.category);
 assert.deepEqual(names.slice(0,9),['Todos','Novos','Jogos','Roblox','Unblocker','Estudos','OS','Favoritos','IA']); assert.equal(names.at(-1),'Antigos'); assert.equal(new Set(names).size,names.length);
 buttons.find(b=>b.dataset.category==='Jogos').click(); assert.equal(w.document.querySelectorAll('.card').length,1); assert.equal(w.document.querySelector('.card h3').textContent,'Jogo');
 buttons.find(b=>b.dataset.category==='Novos').click(); assert.equal(w.document.querySelectorAll('.card').length,2); dom.window.close();
});
