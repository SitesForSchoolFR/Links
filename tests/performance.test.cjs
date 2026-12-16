const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

test('link search precomputes URL terms and reuses the visibility observer', () => {
  const dom = new JSDOM('<div id="filters"></div><input id="search"><span id="total"></span><div id="grid"></div><span id="results"></span><span id="empty"></span><span id="favorite-status"></span>', { url: 'https://example.org/', runScripts: 'outside-only' });
  const w = dom.window;
  const observers = [];
  w.IntersectionObserver = class {
    constructor(callback, options) { this.callback = callback; this.options = options; this.targets = []; observers.push(this); }
    observe(target) { this.targets.push(target); }
    disconnect() { this.disconnected = true; }
  };
  const originalLowercase = w.String.prototype.toLocaleLowerCase;
  let lowercaseCalls = 0;
  w.String.prototype.toLocaleLowerCase = function(...args) {
    lowercaseCalls++;
    return originalLowercase.apply(this, args);
  };
  const source = fs.readFileSync(path.join(__dirname, '../assets/app.js'), 'utf8').split('// O som é opt-in')[0];
  w.eval(`const LINK_GROUPS=[{category:'Jogos',name:'Cached',links:Array.from({length:2000},(_,i)=>'https://example.org/'+i).join('\\n')}]; const UNBLOCKER_COLLECTIONS=new Set(); function isOldLink(){return false;}\n${source}`);

  try {
    assert.equal(observers.length, 1);
    const callsAfterFirstRender = lowercaseCalls;
    const search = w.document.querySelector('#search');
    search.value = '/1999';
    search.dispatchEvent(new w.Event('input', { bubbles: true }));
    assert.equal(lowercaseCalls - callsAfterFirstRender, 1, 'only the query is lowercased during a search');
    assert.equal(w.document.querySelector('.card summary').textContent, 'Ver 1 link');

    [...w.document.querySelectorAll('#filters button')].find(button => button.dataset.category === 'Jogos').click();
    assert.equal(observers.length, 1, 'changing filters reuses the observer');
    assert.equal(observers[0].disconnected, true, 'old cards are detached before observing the new set');
    assert.equal(w.document.querySelector('.card summary').textContent, 'Ver 1 link');
  } finally {
    dom.window.close();
  }
});
