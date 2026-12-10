const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'); const vm=require('node:vm'); const path=require('node:path');
test('links oficiais Opium preservam os endereços enviados sem novas duplicatas', () => {
  const source=fs.readFileSync(path.join(__dirname,'../assets/links.js'),'utf8');
  const {groups,batch}=JSON.parse(vm.runInNewContext(source+'\nJSON.stringify({groups:LINK_GROUPS,batch:OPIUM_OFFICIAL_RECEIVED})'));
  const key=x=>x.replace(/^https?:\/\//i,'').replace(/\/$/,'');
  const all=groups.flatMap(g=>g.links.split('\n').filter(Boolean)); const known=new Set(all.map(key));
  assert.equal(batch.length,20); for(const url of batch) {new URL(url);assert.ok(known.has(key(url)),url);}
  assert.ok(groups.find(g=>g.category==='Estudos' && g.name==='Opium').recent);
  assert.ok(known.has(key('http://esm.sh/gh/OpiumBest/svg/icon.svg?raw')));
});
