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
