const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

test('filtros grandes e amazon filtram links e observador conta sem remover cartões', async () => {
  const dom = new JSDOM('<div id="filters"></div><input id="search"><span id="total"></span><div id="grid"></div><span id="results"></span><span id="empty"></span><span id="favorite-status"></span>', {url:'https://example.org/',runScripts:'outside-only'});
  const w = dom.window; const observers = [];
  w.CULLING_OVERSCAN_PX = 240;
  w.IntersectionObserver = class {
    constructor(callback, options) { this.callback = callback; this.options = options; this.targets = []; observers.push(this); }
    observe(target) { this.targets.push(target); }
    disconnect() { this.disconnected = true; }
  };
  let copied;
  Object.defineProperty(w.navigator, 'clipboard', {value:{writeText: async x => {copied = x;}}});
  const source = fs.readFileSync(path.join(__dirname, '../assets/app.js'), 'utf8').split('// O som é opt-in')[0];
  w.eval(`const LINK_GROUPS=[{category:'Jogos', name:'Mil', links:Array.from({length:1000},(_,i)=>'https://example.com/'+i).join('\\n')},{category:'Jogos', name:'Grande', links:Array.from({length:1001},(_,i)=>'https://example.org/'+i).join('\\n')},{category:'Estudos', name:'Misto', links:'https://example.net/\\nhttps://bucket.amazonaws.com/x\\nhttps://s3.amazonaws.com/example/y'}]; const UNBLOCKER_COLLECTIONS=new Set(); function isOldLink(){return false;}\n${source}`);
  const d=w.document, filter = category => [...d.querySelectorAll('#filters button')].find(b=>b.dataset.category===category);
  assert.equal(observers[0].options.rootMargin, '240px 0px');
  observers[0].callback([{target:observers[0].targets[0],isIntersecting:true}]);
  assert.match(d.querySelector('.culling-counter').textContent, /1 \/ 3 no DOM/);
  const card=observers[0].targets[0], details=card.querySelector('details'); details.open=true;
  details.dispatchEvent(new w.Event('toggle')); const first=card.querySelector('a');
  observers[0].callback([{target:card,isIntersecting:false}]);
  assert.equal(card.querySelector('details').open,true); assert.equal(card.querySelector('a'),first);
  filter('Mais de 1.000 links').click();
  assert.equal(observers.length,1, 'filter renders reuse the existing IntersectionObserver');
  assert.equal(observers[0].disconnected,true);
  assert.deepEqual([...d.querySelectorAll('.card h3')].map(x=>x.textContent),['Grande']);
  filter('amazonaws.com').click();
  assert.deepEqual([...d.querySelectorAll('.card h3')].map(x=>x.textContent),['Misto']);
  assert.match(d.querySelector('summary').textContent, /2 links/);
  d.querySelector('.copy-all').click(); await new Promise(resolve=>setImmediate(resolve));
  assert.equal(copied,'https://bucket.amazonaws.com/x\nhttps://s3.amazonaws.com/example/y');
  const selected=d.querySelector('details'); selected.open=true; selected.dispatchEvent(new w.Event('toggle'));
  assert.equal(d.querySelectorAll('.card li').length,2);
  dom.window.close();
});
