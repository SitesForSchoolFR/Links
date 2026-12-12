const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {JSDOM,VirtualConsole}=require('jsdom');

test('arquivo completo abre sem disfarce e sorteia somente links da coleção filtrada',()=>{
  const html=fs.readFileSync('links-for-me-completo.html','utf8');
  const errors=[]; const vc=new VirtualConsole(); vc.on('jsdomError',error=>errors.push(error));
  const dom=new JSDOM(html,{url:'https://example.org/',runScripts:'dangerously',virtualConsole:vc,beforeParse(w){w.matchMedia=()=>({matches:true});}});
  const d=dom.window.document;
  assert.equal(errors.length,0,errors.map(e=>e.message).join('\n'));
  assert.equal(d.querySelector('#study'),null);
  const search=d.querySelector('#search'); search.value='FigureOS'; search.dispatchEvent(new dom.window.Event('input'));
  const card=[...d.querySelectorAll('.card')].find(c=>c.querySelector('h3').textContent==='FigureOS');
  assert.ok(card);
  let opened; dom.window.open=(...args)=>{opened=args};
  card.querySelector('.random-collection').click();
  assert.ok(['https://figure-os-v3.b-cdn.net/','https://base-figure.figure-softwares.workers.dev/'].includes(opened[0]));
  assert.equal(opened[1],'_blank');
  assert.match(opened[2],/noopener/);
  assert.ok([...d.querySelectorAll('#filters button')].find(b=>b.dataset.category==='OS'));
  dom.window.close();
});

test('total distingue URLs únicas de ocorrências e exportação respeita filtro e protocolo', async () => {
  const dom = new JSDOM('<div id="filters"></div><input id="search"><span id="total"></span><div id="grid"></div><span id="results"></span><span id="empty"></span><span id="favorite-status"></span>', {url:'https://example.org/',runScripts:'outside-only'});
  const w = dom.window; let copied; let blob;
  Object.defineProperty(w.navigator, 'clipboard', {value:{writeText: async text=>{copied=text;}}});
  w.URL.createObjectURL = b => { blob=b; return 'blob:test'; }; w.URL.revokeObjectURL = ()=>{};
  w.HTMLAnchorElement.prototype.click = function() {};
  const source = fs.readFileSync('site-aberto/app.js','utf8').split('// O som é opt-in')[0];
  w.eval(`const LINK_GROUPS=[{category:'Jogos',name:'Grupo A',links:'http://example.com/?x=1\\nhttps://example.org/a\\nhttps://example.org/b'},{category:'Estudos',name:'Grupo B',links:'http://example.com?x=1\\nhttps://example.net/'}]; const UNBLOCKER_COLLECTIONS=new Set(); function isOldLink(){return false;}\n${source}`);
  const d=w.document;
  assert.match(d.querySelector('#total').textContent,/4 links únicos · 5 nas coleções/);
  d.querySelector('#search').value='example.org/a'; d.querySelector('#search').dispatchEvent(new w.Event('input'));
  d.querySelector('.copy-all').click(); await new Promise(r=>setImmediate(r));
  assert.equal(copied,'https://example.org/a');
  d.querySelector('.download-links').click();
  const result=await new Promise((resolve,reject)=>{const reader=new w.FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsText(blob)});
  assert.equal(result,'https://example.org/a');
  d.querySelector('#search').value='http://example.com'; d.querySelector('#search').dispatchEvent(new w.Event('input'));
  d.querySelector('.copy-all').click(); await new Promise(r=>setImmediate(r));
  assert.equal(copied,'http://example.com/?x=1');
  dom.window.close();
});

test('contador do catálogo publicado usa URLs únicas e mantém os dois totais explícitos',()=>{
  const vm=require('node:vm');
  const app=fs.readFileSync('site-aberto/app.js','utf8');
  const context=vm.createContext({URL});
  vm.runInContext(fs.readFileSync('site-aberto/links.js','utf8')+'\n'+app.slice(app.indexOf('// Endereços relatados'),app.indexOf('let category'))+'\nthis.groups=groups;',context);
  const entries=context.groups.flatMap(g=>g.urls);
  assert.equal(entries.length,41391);
  assert.equal(new Set(entries.map(url=>new URL(url).href)).size,41177);
});

test('seção final carrega e copia exatamente o HTML completo', async () => {
  const html=fs.readFileSync('links-for-me-completo.html','utf8');
  const vc=new VirtualConsole(); const errors=[]; vc.on('jsdomError',e=>errors.push(e));
  let requested, copied;
  const dom=new JSDOM(html,{url:'https://example.org/links-for-me-completo.html',runScripts:'dangerously',virtualConsole:vc,beforeParse(w){
    w.matchMedia=()=>({matches:true});
    w.fetch=async url=>{requested=url;return {ok:true,text:async()=>html}};
    Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async text=>{copied=text;}}});
  }});
  const d=dom.window.document, details=d.querySelector('#source-details');
  details.open=true; details.dispatchEvent(new dom.window.Event('toggle'));
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(requested,'./links-for-me-completo.html');
  assert.equal(d.querySelector('#source-code').value,html);
  assert.equal(d.querySelector('#source-copy').disabled,false);
  d.querySelector('#source-copy').click(); await new Promise(resolve=>setImmediate(resolve));
  assert.equal(copied,html);
  assert.match(d.querySelector('#source-status').textContent,/copiado/i);
  assert.equal(errors.length,0,errors.map(e=>e.message).join('\n'));
  dom.window.close();
});
