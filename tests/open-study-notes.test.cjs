const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const read = path => fs.readFileSync(path, 'utf8');

test('Open Study Notes endpoints are kept in Studies without duplicate or malformed URLs', () => {
  const groups = vm.runInNewContext(`${read('assets/links.js')}\nLINK_GROUPS`, { URL }, { timeout: 30000 });
  const group = groups.find(item => item.category === 'Estudos' && item.name === 'Open Study Notes');
  assert.ok(group);
  const expected = [
    'https://s3.amazonaws.com/open-study-notes/logo.svg',
    'https://d1czzqae7i9rj6.cloudfront.net/logo.svg',
    'https://cdn.jsdelivr.net/gh/Stellite-Games/cdn-build@master/logo.svg',
    'https://pub-a83c2e2eca084e1c9363042179f3f71b.r2.dev/logo.svg'
  ];
  assert.deepEqual(group.links.split('\n'), expected);
  assert.equal(new Set(group.links.split('\n')).size, expected.length);
  assert.ok(group.links.split('\n').every(value => value.startsWith('https://') && !value.includes('#8Q')));
});

test('site keeps its black theme and English as the initial language', () => {
  const html = read('index.html');
  const minimalCss = read('assets/minimal.css');
  const language = read('assets/language.js');
  assert.match(html, /<html lang="en-US" data-theme="minimal">/);
  assert.match(html, /<meta name="theme-color" content="#000000">/);
  assert.match(html, /data-lang="en-US" aria-label="United States — English" aria-pressed="true"/);
  assert.match(minimalCss, /html\[data-theme="minimal"\]\s*\{\s*background:#000/);
  assert.match(language, /let language = 'en-US';/);
});
