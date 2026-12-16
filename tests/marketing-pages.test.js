'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');

test('homepage renders exactly one Bókun tour catalogue',()=>{
 const html=read('index.html');
 assert.ok(html.includes('product-list/115653'));
 assert.doesNotMatch(html,/class="tour-directory"/);
 assert.equal((html.match(/data-tour-link=/g)||[]).length,0);
 assert.ok(html.includes('web/refined.css?v=15'));
 assert.doesNotMatch(html,/hero-proof|class="section why"|fonts\.googleapis\.com/);
 assert.match(html,/web\/fonts\.css/);
});

test('booking copy is translated while the redundant tour directory is removed',()=>{
 const js=read('web/app.js');
 assert.equal((js.match(/"productListHint"/g)||[]).length,3);
 assert.doesNotMatch(js,/"directoryShared"/);
 assert.doesNotMatch(js,/data-tour-link/);
 assert.match(js,/private bookings are priced per group/);
});

test('tour detail pages use the current shared CSS and JavaScript assets',()=>{
 for(const slug of ['sintra-coast','private-sintra','sintra-walk']){
  const html=read('experiences/'+slug+'/index.html');
  assert.ok(html.includes('web/refined.css?v=15'),slug);
  assert.ok(html.includes('web/app.js?v=30'),slug);
 }
});

test('the walking tour advertises only its supported guide languages',()=>{
 const html=read('experiences/sintra-walk/index.html');
 assert.ok(html.includes('"inLanguage":["en","es"]'));
});

test('individual tour links stay discoverable without a second visible tour directory',()=>{
 const html=read('index.html');
 const start=html.indexOf('<noscript>'),end=html.indexOf('</noscript>',start);
 assert.ok(start>=0&&end>start,'missing no-JavaScript fallback');
 const noscript=html.slice(start,end);
 for(const slug of ['sintra-coast','private-sintra','sintra-walk']){
  assert.ok(noscript.includes('href="/experiences/'+slug+'/"'),slug);
 }
 const loader=html.split('\n').find(line=>line.includes('BokunWidgetsLoader.js'));
 assert.ok(loader&&loader.includes(' defer></script>'),'Bókun loader should run after locale is set');
});

test('legal policies have accessible HTML content before scripts run',()=>{
 for(const p of ['terms','cancellation','privacy']){
  const html=read(p+'/index.html');
  const inner=html.match(/id="legal-copy"[^>]*>([\s\S]*?)<\/div>/);
  assert.ok(inner,p+' has a legal section');
  assert.match(inner[1],/<p>/,p+' should not be blank without JavaScript');
  assert.match(inner[1],/aboutculturethings@gmail\.com/,p+' provides contact');
 }
});

test('sitemap lists each tour and reflects the latest website changes',()=>{
 const xml=read('sitemap.xml');
 assert.match(xml,/2026-10-28/);
 for(const slug of ['sintra-coast','private-sintra','sintra-walk']){
  assert.match(xml,new RegExp('/experiences/'+slug+'/'));
 }
});

test('desktop navigation links to real sections on the homepage',()=>{
 const home=read('index.html');
 for(const id of ['tours','reviews','faq']){
  assert.ok(home.includes('id="'+id+'"'),id+' section');
  assert.ok(home.includes('href="#'+id+'"'),id+' navigation link');
 }
 assert.ok(!home.includes('href="#why" data-copy="navWhy"'));
 for(const slug of ['sintra-coast','private-sintra','sintra-walk']){
  const detail=read('experiences/'+slug+'/index.html');
  for(const id of ['tours','reviews','faq'])assert.ok(detail.includes('href="/#'+id+'"'),slug+' '+id);
  assert.ok(detail.includes('href="#booking" data-copy="book"'),slug+' direct booking');
 }
});
test('translated mobile navigation has FAQ and direct tour booking',()=>{
 const app=read('web/app.js'), mobile=read('web/mobile.js');
 for(const key of ['navLabel','navFAQ'])assert.equal((app.match(new RegExp('"'+key+'"','g'))||[]).length,3);
 for(const section of ['#tours','#reviews','#faq'])assert.ok(mobile.includes(section));
 assert.ok(mobile.includes('href="#booking"'));
 assert.ok(mobile.includes('c().navLabel'));
});


test('homepage retains targeted SEO title and analytics intent tracking',()=>{
 const home=read('index.html'),app=read('web/app.js'),analytics=read('web/analytics.js');
 assert.ok(home.includes('<title>Sintra Tours from Lisbon | About Culture Things</title>'));
 assert.ok(app.includes('SEO_HOME[lang()].title'));
 assert.ok(analytics.includes('booking_cta_click'));
 assert.ok(analytics.includes('contact_click'));
});


test('current company review snapshot is visible and dated in all three languages',()=>{
 const html=read('index.html'),app=read('web/app.js');
 assert.match(html,/data-copy="rating"[^>]*>5\.0\/5 · 53 Tripadvisor reviews \(1 Dec 2026\)/);
 for(const value of ['53 Tripadvisor reviews','53 avaliações no Tripadvisor','53 opiniones de Tripadvisor'])assert.ok(app.includes(value));
 assert.doesNotMatch(app,/40 (Tripadvisor reviews|avaliações no Tripadvisor|opiniones de Tripadvisor)/);
});
test('live booking fallback uses the same Bókun channel and catalogue',()=>{
 const html=read('index.html'),app=read('web/app.js');
 const widget=html.match(/class="bokunWidget bokun-product-list" data-src="([^"]+)"/);
 const link=html.match(/data-live-calendar data-copy="liveCalendar" href="([^"]+)"/);
 assert.ok(widget&&link);assert.equal(link[1],widget[1]);
 assert.ok(app.includes("url.searchParams.set('lang',lang())"));
});

 test('localized landing and experience pages have reciprocal hreflang and static content',()=>{
 const paths=['','experiences/sintra-coast/','experiences/private-sintra/','experiences/sintra-walk/'];
 for(const prefix of ['', 'es/', 'pt/']) for(const p of paths){
  const html=read(prefix+p+'index.html');
  assert.ok(html.includes('rel="canonical" href="https://aboutculturethings.com/'+prefix+p+'"'));
  for(const [code,dir] of [['en',''],['es','es/'],['pt-PT','pt/'],['x-default','']]) assert.ok(html.includes('hreflang="'+code+'" href="https://aboutculturethings.com/'+dir+p+'"'));
  assert.ok(read('sitemap.xml').includes('<loc>https://aboutculturethings.com/'+prefix+p+'</loc>'));
  if(p) assert.match(html,/id="dialog-content"><section/);
  else assert.match(html,/id="faq-list" class="faq-list"><details>/);
 }
});
test('AI summaries agree with current catalogue and defer live conditions to Bókun',()=>{for(const p of ['ai.txt','llms.txt']){const txt=read(p);for(const slug of ['sintra-coast','private-sintra','sintra-walk'])assert.ok(txt.includes('/experiences/'+slug+'/'));assert.doesNotMatch(txt,/Fátima|Évora|€75|40 reviews/);assert.match(txt,/Bókun is the source of truth/);}});

test('private tour pages explain Bókun group minimum and offer a direct date enquiry',()=>{
 const js=read('web/app.js');
 assert.match(js,/function privateBookingHelp\(t\)/);
 assert.ok(js.includes('Select 3–6 guests in the booking calendar'));
 assert.ok(js.includes('Ask Rita about a date'));
 for(const prefix of ['', 'es/', 'pt/']) assert.ok(read(prefix+'experiences/private-sintra/index.html').includes('web/app.js?v=30'));
});

test('private tour travel-window rules are consistent across the localized homepages and detail pages',()=>{
 const closures = {
  '': 'Closed 17 February–18 March 2027, inclusive.',
  'es/': 'Cerrado del 17 de febrero al 18 de marzo de 2027, ambos inclusive.',
  'pt/': 'Encerrado de 17 de fevereiro a 18 de março de 2027, inclusive.',
 };
 for(const [prefix, closure] of Object.entries(closures)){
  const home=read(prefix+'index.html'); const detail=read(prefix+'experiences/private-sintra/index.html');
  assert.ok(home.includes(closure),prefix);
  assert.ok(detail.includes(closure),prefix);
  assert.ok(read('web/app.js').includes(closure),prefix);
  assert.match(home,/3–6/); assert.match(home,/2027/); assert.match(detail,/2027/); assert.match(detail,/3–6|De tres a seis personas|De três a seis pessoas/);
  assert.doesNotMatch(home,/Select 4 or more adults|Selecciona 4 adultos o más|Selecione 4 ou mais adultos/);
 }
 assert.match(read('web/app.js'),/From 9 February to 21 March 2027, a minimum of 4 guests applies/);
});


test('localized homepages keep secondary navigation compact and private capacity consistent',()=>{
 for(const prefix of ['', 'es/', 'pt/']){
  const html=read(prefix+'index.html');
  assert.doesNotMatch(html,/<p class="booking-review-link">|<div class="review-links">/);
  assert.match(html,/<details class="footer-directory">/);
  assert.match(html,/<section class="section travel-guides"><details>/);
  assert.doesNotMatch(html,/(?:Private tours:|Privado:) 4–6/);
  assert.match(html,/(?:Private tours:|Privado:) 3–6/);
 }
});


test('tour details keep the itinerary expandable and the booking widget accessible',()=>{
 const js=read('web/app.js');
 assert.match(js,/<details class="tour-itinerary"><summary>/);
 assert.match(js,/id="booking" class="quick-booking bokun-booking"/);
 assert.match(js,/data-jump-booking/);
 for(const value of ['Choose a date and number of guests.','Elige fecha y número de personas.','Escolha a data e o número de pessoas.'])assert.ok(js.includes(value));
});
