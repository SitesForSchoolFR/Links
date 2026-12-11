const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'); const vm = require('node:vm'); const path = require('node:path');
test('lote Cherri e GTA preserva os endereços enviados sem duplicar', () => {
 const source=fs.readFileSync(path.join(__dirname,'../assets/links.js'),'utf8');
 const {groups,batch}=JSON.parse(vm.runInNewContext(source+'\nJSON.stringify({groups:LINK_GROUPS,batch:CHERRI_BUTTON_122_2622})'));
 assert.equal(batch.length,2501); assert.equal(new Set(batch).size,2501);
 const cherri=groups.find(g=>g.category==='Mais links'&&g.name==='Cherri'); const gta=groups.find(g=>g.category==='Jogos'&&g.name==='GTA');
 assert.ok(cherri.recent); assert.ok(gta.recent); assert.ok(gta.links.split('\n').includes('http://playgta5.com'));
 const counts=new Map(); for(const g of groups) for(const url of g.links.split('\n').filter(Boolean)) counts.set(url,(counts.get(url)||0)+1);
 for(const [i,url] of batch.entries()) {const parsed=new URL(url), id=i+122; assert.equal(parsed.search,`?id=${id}&mirror=v${Math.floor(id/6)+1}`); assert.equal(counts.get(url),1,url); assert.ok(cherri.links.includes(url));}
 assert.equal(batch[0],'https://cdn.esm.sh/gh/donoEla/daily-linkdrops@main/Cherri-Button.html?id=122&mirror=v21');
 assert.equal(batch.at(-1),'https://cdn.statically.io/gh/donoEla/daily-linkdrops/main/Cherri-Button.html?id=2622&mirror=v438');
});
