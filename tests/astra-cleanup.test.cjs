const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('Astra remove apenas hosts informados e preserva os demais', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const group = vm.runInNewContext(source + '\nLINK_GROUPS.find(g => g.category === "Estudos" && g.name === "Astra")');
  const urls = group.links.split('\n').map(url => new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`));
  for (const host of ['astra-bull.noble-house.tk', 'tra.ipdz.com', 'oqyo.corea.is', 'ryym.corea.is', 'svoe.corea.is', 'dvkfb.corea.is', 'nxxzx.corea.is']) assert.ok(!urls.some(url => url.hostname === host), host);
  for (const host of ['sixseven.chanka.com', 'animals.solidaritysafaris.com', 'bull.solidaritysafaris.com', 'info.veranda.co.id', 'astra-education.top', 'cdn.jsdelivr.net', 'astra.apexflightacademy.com', 'mega-math22.c00lcars.media', 'nova-hub84.c00lkiddtech.live', 'vivid-learn50.learninghub.fit', 'dark-study97.lucario.site', 'sharp-bear11.reroblox.com', 'clever-spark19.six-seven.best', 'turbo-hub67.ssquatch.lol']) assert.ok(urls.some(url => url.hostname === host), host);
  assert.equal(group.recent, true);
});
