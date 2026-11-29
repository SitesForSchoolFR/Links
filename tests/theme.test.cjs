const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('tema escuro suavizado é aplicado aos dois modos e ao seletor', () => {
  const css = fs.readFileSync('assets/minimal.css', 'utf8');
  const html = fs.readFileSync('index.html', 'utf8');
  assert.match(css, /html\[data-theme="minimal"\] body \{ background:#202020; \}/);
  assert.match(css, /#study,\s*html\[data-theme="minimal"\] #links-site \{ filter:grayscale\(1\) invert\(\.88\); color-scheme:light; \}/);
  assert.match(css, /\.language-menu \{[^}]*background:#292929; color:#f0f0f0;/);
  assert.match(html, /name="theme-color" content="#202020"/);
});
