'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const tours = {
  'sintra-coast': 1333724,
  'private-sintra': 1333723,
  'sintra-walk': 1333725,
};
const locales = {en: '', es: 'es/', 'pt-PT': 'pt/'};
const domain = 'https://aboutculturethings.com';

test('each homepage links to exactly three indexable tours without loading a second catalogue', () => {
  for (const prefix of Object.values(locales)) {
    const html = read(prefix + 'index.html');
    const cards = [...html.matchAll(/<article class="tour-card">([\s\S]+?)<\/article>/g)];
    assert.equal(cards.length, 3);
    for (const [index, [slug, id]] of Object.entries(tours).entries()) {
      const [, card] = cards[index];
      assert.equal((card.match(/<a /g) || []).length, 1);
      assert.ok(card.includes(`href="/${prefix}experiences/${slug}/" data-open-tour="${id}"`));
    }
    assert.doesNotMatch(html, /BokunWidgetsLoader|product-list|private-calendar-help|Tripadvisor reviews \(/);
    assert.ok(html.includes('data-src="/site/hero.mp4" data-mobile-src="/site/hero-mobile.mp4" autoplay muted loop playsinline preload="none"'));
  }
});

test('each localized tour uses its matching calendar and has a static booking fallback', () => {
  for (const [locale, prefix] of Object.entries(locales)) {
    for (const [slug, id] of Object.entries(tours)) {
      const html = read(prefix + 'experiences/' + slug + '/index.html');
      const [url] = html.match(/https:\/\/widgets\.bokun\.io\/online-sales\/[^"]+experience-calendar\/[^"]+/);
      assert.ok(new URL(url).pathname.endsWith('/' + id));
      assert.equal(new URL(url).searchParams.get('lang'), locale.slice(0, 2));
      assert.match(html, /id="booking"[\s\S]+data-calendar-fallback/);
      assert.doesNotMatch(html, /2027|(?:€|EUR)\s*\d|<form\b/);
    }
  }
});

test('locales have one H1, reciprocal alternates and matching sitemap entries', () => {
  const sitemap = read('sitemap.xml');
  const titles = new Set();
  for (const prefix of Object.values(locales)) {
    for (const route of ['', ...Object.keys(tours).map((slug) => 'experiences/' + slug + '/')]) {
      const html = read(prefix + route + 'index.html');
      const [title] = html.match(/<title>[^<]+<\/title>/);
      assert.ok(!titles.has(title), title);
      titles.add(title);
      assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1);
      assert.ok(html.includes(`rel="canonical" href="${domain}/${prefix}${route}"`));
      assert.ok(sitemap.includes(`<loc>${domain}/${prefix}${route}</loc>`));
      for (const [code, alternate] of Object.entries({...locales, 'x-default': ''})) {
        assert.ok(html.includes(`hreflang="${code}" href="${domain}/${alternate}${route}"`));
      }
    }
  }
});

test('legal policies include readable HTML and a contact address', () => {
  for (const name of ['terms', 'privacy', 'cancellation']) {
    const html = read(name + '/index.html');
    assert.match(html, /id="legal-copy"[^>]*>\s*<p>[\s\S]+mailto:aboutculturethings@gmail\.com/);
  }
});

test('AI summaries list the published tours and defer live conditions to Bókun', () => {
  for (const filename of ['ai.txt', 'llms.txt']) {
    const copy = read(filename);
    for (const slug of Object.keys(tours)) assert.ok(copy.includes('/experiences/' + slug + '/'));
    assert.match(copy,/Fátima, Óbidos & Nazaré/);
    assert.ok(copy.includes('/experiences/tour-1396533/'));
    assert.doesNotMatch(copy, /Batalha|Évora|€75|40 reviews/);
    assert.match(copy, /Bókun is the source of truth/);
  }
});


test('tour content is visible before checkout and direct contact exists on each locale', () => {
  for (const prefix of Object.values(locales)) {
    const home = read(prefix + 'index.html');
    assert.match(home, /<h1 id="hero-title">(?:Discover|Descubra|Descubre) Portugal<\/h1>/);
    assert.match(home, /class="primary-nav"/);
    assert.match(home, /class="act-whatsapp" href="https:\/\/wa\.me\/351968510019/);
    for (const slug of Object.keys(tours)) {
      const html = read(prefix + 'experiences/' + slug + '/index.html');
      assert.ok(html.indexOf('class="tour-gallery"') < html.indexOf('id="booking"'));
      assert.match(html, /class="tour-facts"/);
      assert.match(html, /class="act-whatsapp"/);
      assert.match(html, /class="credits"/);
    }
  }
});


test('tour layout puts the booking beside details at desktop widths and avoids duplicate credits', () => {
  const css = read('web/visitor.css');
  assert.match(css, /@media\(min-width:1000px\)[\s\S]*?\.experience #main\{display:grid;grid-template-columns:/);
  for (const prefix of Object.values(locales)) for (const slug of Object.keys(tours)) {
    const html = read(prefix + 'experiences/' + slug + '/index.html');
    assert.equal((html.match(/<details class="credits">/g)||[]).length,1);
    assert.match(html,/visitor\.css\?v=10/);
  }
});

test('all travel guides and enquiry pages are localized, indexable and linked', () => {
  const routes=['guides/', 'guides/sintra-day-trip/', 'guides/cascais-day-trip/', 'guides/cabo-da-roca/', 'guides/pena-regaleira/', 'tailor-made/', 'partners/'];
  const sitemap=read('sitemap.xml');
  for(const [code,prefix] of Object.entries(locales)) {
    const home=read(prefix+'index.html');
    assert.match(home,/id="guides"/);
    for(const route of routes){
      const html=read(prefix+route+'index.html');
      assert.ok(html.includes(`<html lang="${code}">`));
      assert.ok(html.includes(`rel="canonical" href="${domain}/${prefix}${route}"`));
      assert.ok(sitemap.includes(`<loc>${domain}/${prefix}${route}</loc>`));
      for(const [lang,p] of Object.entries({...locales,'x-default':''})) assert.ok(html.includes(`hreflang="${lang}" href="${domain}/${p}${route}"`));
      assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1);
      assert.doesNotMatch(html,/data-open-tour|BokunWidgetsLoader|data-calendar/);
    }
    assert.ok(home.includes(`href="/${prefix}tailor-made/"`));
    assert.ok(home.includes(`href="/${prefix}partners/"`));
    assert.match(home,/data-share href="https:\/\/wa\.me\/\?text=/);
    assert.match(read(prefix+'tailor-made/index.html'),/wa\.me\/351968510019\?text=/);
    assert.match(read(prefix+'partners/index.html'),/mailto:aboutculturethings@gmail\.com\?subject=/);
  }
});

