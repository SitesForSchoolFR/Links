const {test}=require('node:test'); const assert=require('node:assert/strict');
const fs=require('node:fs'); const vm=require('node:vm'); const path=require('node:path');
test('Funny.py contém os nove espelhos para cada parâmetro de 1 a 10', () => {
  const source=fs.readFileSync(path.join(__dirname,'../assets/links.js'),'utf8');
  const {groups,batch}=JSON.parse(vm.runInNewContext(source+'\nJSON.stringify({groups:LINK_GROUPS,batch:FUNNYPY_1_10_RECEIVED})'));
  assert.equal(batch.length,90); assert.equal(new Set(batch).size,90);
  const group=groups.find(g=>g.category==='Jogos'&&g.name==='Funny.py'); assert.ok(group.recent);
  const all=groups.flatMap(g=>g.links.split('\n').filter(Boolean)); const set=new Set(group.links.split('\n'));
  const counts=new Map(); for(const url of all) counts.set(url,(counts.get(url)||0)+1);
  for(let n=1;n<=10;n++) for(const url of batch.slice((n-1)*9,n*9)) {assert.ok(url.endsWith(`?${n}`));assert.ok(set.has(url));assert.equal(counts.get(url),1,url);}
  assert.equal(batch[1], 'https://unpkg.com/ppkiwi-ppkiwigames/funny.py/fun.svg?1');
  assert.equal(batch[89], 'https://fastly.jsdelivr.net/gh/ppkiwi-ppkiwigames/funny.py@main/fun.svg?10');
});
