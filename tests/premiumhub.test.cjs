const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
test('PremiumHub contém as duas séries exatas sem duplicatas', () => {
  const source = fs.readFileSync(path.join(__dirname, '../assets/links.js'), 'utf8');
  const group = JSON.parse(vm.runInNewContext(source + '\nJSON.stringify(LINK_GROUPS.find(g => g.name === "PremiumHub"))'));
  assert.equal(group.category, 'Mais links'); assert.equal(group.recent, true);
  const urls = group.links.split('\n');
  assert.equal(urls.length, 2500); assert.equal(new Set(urls).size, 2500);
  for (let i = 1; i <= 500; i++) assert.equal(urls[i-1], `https://220ffa9c.edu-4gv.pages.dev/Linklet/PremiumHub-${String(i).padStart(3, '0')}.svg`);
  const hosts = ['redbrookhillschools', 'bluewestschool', 'irebrookschooldst'];
  for (let i = 1; i <= 2000; i++) assert.equal(urls[499+i], `https://${hosts[(i-1)%3]}.ytextreem.workers.dev/daily/2026-12-02-18/PremiumHub.svg?id=${i}&worker_edge=cf_${String(i).padStart(5, '0')}`);
});
