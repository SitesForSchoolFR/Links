const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {JSDOM, VirtualConsole} = require('jsdom');
const read = path => fs.readFileSync(path, 'utf8');
const key = value => {
 const u=new URL(/^https?:\/\//i.test(value)?value:'https://'+value);
 return u.host.toLowerCase()+(u.pathname==='/'?'':u.pathname)+u.search+u.hash;
};

test('lote completo de novembro/dezembro é preservado e não cria duplicatas',()=>{
 const c=vm.createContext({URL});
 vm.runInContext(read('assets/links.js')+'\nthis.before=LINK_GROUPS.map(g=>({...g}));\n'+read('assets/chat-links.js')+'\nthis.after=LINK_GROUPS;this.batches=NOV_DEC_CHAT_LINKS;',c);
 const before=new Map(),after=new Map();
 for(const [map,groups] of [[before,c.before],[after,c.after]])for(const g of groups)for(const url of g.links.split('\n').filter(Boolean)){
   const k=key(url);if(!map.has(k))map.set(k,[]);map.get(k).push({url,group:g.name,recent:g.recent});
 }
 assert.equal(c.batches.reduce((n,b)=>n+b.urls.length,0),543);
 assert.equal([...after.keys()].filter(k=>!before.has(k)).length,486);
 assert.equal(c.batches.some(batch=>batch.name==='DogeUB'),false);
 for(const batch of c.batches)for(const url of batch.urls){
   const k=key(url), entries=after.get(k);
   assert.ok(entries,`${batch.name}: ${url}`);
   assert.ok(entries.some(e=>e.recent),`Novos: ${url}`);
   if(!before.has(k))assert.equal(entries.length,1,`Duplicata nova: ${url}`);
 }
 const achroma=c.after.find(g=>g.category==='Mais links'&&g.name==='Achroma');
 assert.ok(achroma.links.includes('https://gcore.jsdelivr.net/gh/achroma-ubg/svg@latest/index.svg?h=03563821344'));
 assert.ok(achroma.links.includes('https://speech3041.blob.core.windows.net/$web/index.html'));
 assert.ok(achroma.links.includes('https://lrqakfyhovf5.objectstorage.uk-london-1.oci.customer-oci.com/n/lrqakfyhovf5/b/learn-maths-7k2/o/app.html?h=sjdgq352wosvg?h=053nv78rzc'));
 assert.equal(achroma.links.includes('https://bi2inqtkdtg.map.azionedge.n\n'),false);
 assert.ok(c.after.some(g=>g.name==='Serum OS'&&g.links.split('\n').length===34));
});

test('HTML copiável inclui o lote, a aba OS e a exportação atualizada',async()=>{
 const html=read('assets/codigo-catalogo.txt'), errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e));let copied;
 const dom=new JSDOM(html,{url:'https://example.org/',runScripts:'dangerously',virtualConsole:vc,beforeParse(w){w.matchMedia=()=>({matches:true});Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async text=>{copied=text}}});}});
 const d=dom.window.document;[...d.querySelectorAll('#filters button')].find(b=>b.dataset.category==='OS').click();
 assert.ok([...d.querySelectorAll('.card h3')].some(x=>x.textContent==='Serum OS'));
 d.querySelector('#export-all-copy').click();await new Promise(r=>setImmediate(r));
 assert.match(copied,/(?:^|\n\n)Serum OS\n\nhttps:\/\/flux570i\.seis\.cl\//);
 assert.match(copied,/https:\/\/gcore\.jsdelivr\.net\/gh\/achroma-ubg\/svg@latest\/index\.svg\?h=03563821344/);
 assert.equal(errors.length,0,errors.map(e=>e.message).join('\n'));dom.window.close();
});
