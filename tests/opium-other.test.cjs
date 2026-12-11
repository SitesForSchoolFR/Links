const {test}=require('node:test'); const assert=require('node:assert/strict'); const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
test('endereços Opium são incluídos, sem supor datas relativas',()=>{
 const src=fs.readFileSync(path.join(__dirname,'../assets/links.js'),'utf8');
 const {groups,batch,dates}=JSON.parse(vm.runInNewContext(src+'\nJSON.stringify({groups:LINK_GROUPS,batch:OPIUM_OTHER_RECEIVED,dates:[...LINK_DATES]})'));
 const key=x=>x.replace(/^https?:\/\//i,'').replace(/\/$/,'');const all=groups.flatMap(g=>g.links.split('\n').filter(Boolean));const keys=new Set(all.map(key));
 for(const [,lines] of batch) for(const url of lines.split('\n')) assert.ok(keys.has(key(url)),url);
 assert.ok(groups.find(g=>g.category==='Estudos'&&g.name==='Opium').recent);
 assert.ok(dates.some(([url,date])=>key(url)===key('https://computerscience.suzannesorganicssalon.com/apple.svg')&&date<='2026-09-13'));
 assert.ok(!dates.some(([url])=>key(url)===key('https://ixl-backend-cdn.b-cdn.net/')));
});
