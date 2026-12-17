'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('legacy legal and payment pages initialize the saved language before rendering', () => {
  for (const page of ['terms', 'privacy', 'cancellation', 'thank-you']) {
    const html = read(page + '/index.html');
    assert.match(html, /document\.documentElement\.lang=l/, page);
    assert.match(html, /new URLSearchParams\(location\.search\)/, page);
  }
});

test('marketing pages declare the correct language in static HTML', () => {
  for (const [prefix, code] of [['', 'en'], ['es/', 'es'], ['pt/', 'pt-PT']]) {
    const home = read(prefix + 'index.html');
    assert.ok(home.includes(`<html lang="${code}">`));
    assert.ok(home.includes(`href="/${prefix}" hreflang="${code}" lang="${code}" aria-current="page"`));
  }
});

test('translated legal policies and historical payment confirmation remain available', () => {
  const legal = read('template/js/legal.js');
  assert.match(legal, /Las entradas a monumentos y las comidas no están incluidas/);
  assert.match(legal, /Os bilhetes para monumentos e as refeições não estão incluídos/);
  const confirmation = read('thank-you/app.js');
  assert.doesNotThrow(() => new (require('node:vm').Script)(confirmation));
  assert.match(confirmation, /pendingTotal/);
  assert.doesNotMatch(read('thank-you/index.html'), /analytics\.js/);
});
