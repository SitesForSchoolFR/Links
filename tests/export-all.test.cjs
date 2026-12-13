const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {JSDOM,VirtualConsole}=require('jsdom');
const tick=()=>new Promise(r=>setImmediate(r));

test('cópia e download incluem todas as coleções, separados por linhas em branco e com protocolos intactos',async()=>{
 const dom=new JSDOM('<button id="export-all-copy"></button><button id="export-all-download"></button><p id="export-all-status"></p>',{url:'https://example.org/',runScripts:'outside-only'});
 const w=dom.window;let copied,blob,filename;
 Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async text=>{copied=text;}}});
 w.URL.createObjectURL=b=>{blob=b;return 'blob:test'};w.URL.revokeObjectURL=()=>{};w.HTMLAnchorElement.prototype.click=function(){filename=this.download;};
 w.eval(`const groups=[{name:'Cherri',urls:['http://example.com/?id=001&x=2','https://example.org/']},{name:'IMPV2',urls:['https://example.net/?a=1']}];\n${fs.readFileSync('assets/export-all.js','utf8')}`);
 w.document.querySelector('#export-all-copy').click();await tick();
 const expected='Cherri\n\nhttp://example.com/?id=001&x=2\nhttps://example.org/\n\nIMPV2\n\nhttps://example.net/?a=1\n';
 assert.equal(copied,expected);
 w.document.querySelector('#export-all-download').click();
 const text=await new Promise((resolve,reject)=>{const r=new w.FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsText(blob)});
 assert.equal(text,expected);assert.equal(filename,'all-links-by-collection.txt');dom.window.close();
});

test('exportação é recalculada a cada clique, sem depender da pesquisa',async()=>{
 const dom=new JSDOM('<button id="export-all-copy"></button><button id="export-all-download"></button><p id="export-all-status"></p>',{url:'https://example.org/',runScripts:'outside-only'});
 const w=dom.window;let copied;Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async t=>{copied=t;}}});
 w.eval(`const groups=[{name:'A',urls:['https://a.example/']}]; window.addSample=()=>groups[0].urls.push('https://new.example/?id=001');\n${fs.readFileSync('assets/export-all.js','utf8')}`);
 w.document.querySelector('#export-all-copy').click();await tick();assert.doesNotMatch(copied,/new.example/);
 w.addSample();w.document.querySelector('#export-all-copy').click();await tick();assert.match(copied,/https:\/\/new.example\/\?id=001/);
 dom.window.close();
});

test('HTML copiável contém os botões e o exportador',()=>{
 const html=fs.readFileSync('assets/codigo-catalogo.txt','utf8');assert.match(html,/id="export-all-copy"/);assert.match(html,/id="export-all-download"/);assert.match(html,/function serializeCollections\(\)/);
});

test('HTML do catálogo exporta coleções completas mesmo com busca ativa',async()=>{
 const vc=new VirtualConsole(), errors=[];vc.on('jsdomError',e=>errors.push(e));
 let copied;
 const dom=new JSDOM(fs.readFileSync('assets/codigo-catalogo.txt','utf8'),{url:'https://example.org/',runScripts:'dangerously',virtualConsole:vc,beforeParse(w){w.matchMedia=()=>({matches:true});Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async t=>{copied=t;}}});}});
 const d=dom.window.document,search=d.querySelector('#search');search.value='FigureOS';search.dispatchEvent(new dom.window.Event('input'));
 d.querySelector('#export-all-copy').click();await tick();
 assert.match(copied,/(?:^|\n\n)FigureOS\n\nhttps:\/\/figure-os-v3\.b-cdn\.net\//);
 assert.match(copied,/(?:^|\n\n)Cherri/);assert.match(copied,/godly/i);assert.ok(copied.length>1000000);
 assert.equal(errors.length,0,errors.map(e=>e.message).join('\n'));dom.window.close();
});
