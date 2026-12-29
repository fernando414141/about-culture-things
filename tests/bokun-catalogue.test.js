'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {load,project,signedHeaders,route}=require('../lib/bokun-catalogue');
const {renderHome,renderTour,renderSitemap}=require('../lib/catalogue-pages');
const sample={id:12345,published:true,title:'Tour <b>name</b>',description:'<p>First line</p><p>Second</p><script>bad()</script>',excerpt:'Short summary',durationHours:2,durationMinutes:30,photos:[{originalUrl:'https://cdn.bokun.io/photo.jpg',width:900,height:600}],included:'Guide',excluded:'Tickets',agendaItems:[{title:'Second',index:2},{title:'First',index:1}]};
test('signing uses the official date and HMAC-SHA1 convention',()=>{
 const h=signedHeaders('/activity.json/search?lang=EN&currency=ISK','de235a6a15c340b6b1e1cb5f3687d04a','23e2c7da7f7048e5b46f96bc91324800',new Date('2013-11-09T14:33:46Z'));
 assert.equal(h['X-Bokun-Date'],'2013-11-09 14:33:46');assert.equal(h['X-Bokun-AccessKey'],'de235a6a15c340b6b1e1cb5f3687d04a');assert.ok(h['X-Bokun-Signature']);
});
test('catalogue contains only owned, activated, sellable products; supports additions and removals',async()=>{
 const call=async path=>path.includes('experiences/ids')?[12345,45678]:path.includes('active-ids')?{suppliers:[{supplierId:5,activityIds:[12345,98765]}]}:{...sample};
 const result=await load('en',call);assert.deepEqual(result.map(p=>p.id),[12345]);assert.equal(result[0].minutes,150);
 const empty=await load('en',async path=>path.includes('experiences/ids')?[]:{suppliers:[]});assert.deepEqual(empty,[]);
});
test('malformed upstream data is not treated as an empty catalogue',async()=>{
 await assert.rejects(load('en',async()=>({})));
});
test('native pages render new products with localized canonical, calendar, escaped content and sitemap',()=>{
 const p=project(sample);assert.equal(p.title,'Tour name');assert.doesNotMatch(p.description,/bad\(\)/);assert.equal(p.itinerary[0].title,'First');
 for(const lang of ['en','pt','es']){
 const home=renderHome(lang,[p]);assert.equal((home.match(/data-open-tour="/g)||[]).length,1);assert.ok(home.includes(route(p.id,lang)));
 const tour=renderTour(lang,p);assert.ok(tour.includes('experience-calendar/12345?lang='+lang));assert.ok(tour.includes('href="https://aboutculturethings.com'+route(p.id,lang)+'"'));assert.ok(tour.includes('cdn.bokun.io/photo.jpg'));assert.match(tour,/class="tour-gallery"/);assert.doesNotMatch(tour,/bad\(\)/);
 }
 assert.ok(renderSitemap([p]).includes(route(p.id,'pt')));assert.doesNotMatch(renderSitemap([p]),/\/experiences\/sintra-coast\//);
 assert.equal((renderHome('en',[]).match(/data-open-tour="/g)||[]).length,0);
});

test('one balanced catalogue grid keeps every destination and product visible',()=>{
 const first=project({...sample,location:{city:'Sintra'}});
 const second=project({...sample,id:12346,location:{city:'Lisboa'}});
 const third=project({...sample,id:12347,location:{city:'sintra'}});
 const fourth=project({...sample,id:12348,location:{city:'Lisboa'}});
 const home=renderHome('pt',[first,second,third,fourth]);
 assert.equal((home.match(/class="tour-grid live-tour-grid"/g)||[]).length,1);
 assert.doesNotMatch(home,/class="destination-group"/);
 assert.equal((home.match(/data-open-tour="/g)||[]).length,4);
 assert.match(home,/Sintra ·/);
 assert.match(home,/Lisboa ·/);
});
test('Fátima lists three destinations, never includes Batalha, and preserves licensed photographs',()=>{
 const product=project({...sample,id:1396533,title:'Fátima, Batalha, Nazaré & Óbidos',excerpt:'Old route includes Batalha',photos:[],location:{city:'Lisbon'},agendaItems:[{title:'Fátima',index:0},{title:'Batalha – Monastery',index:1},{title:'Nazaré',index:2},{title:'Óbidos',index:3}]});
 for(const lang of ['en','pt','es']){
  const home=renderHome(lang,[product]);
  const tour=renderTour(lang,product);
  assert.match(home,/fatima-tour.jpg/);
  assert.match(home,/Francisco Conde Sánchez/);
  assert.ok(home.includes(lang==='en'?'Lisbon ·':'Lisboa ·'));
  assert.doesNotMatch(tour,/class="extra-photos"/);
  for(const name of ['fatima','nazare','obidos'])assert.ok(tour.includes(name+'-tour.jpg'),name);
  assert.doesNotMatch(tour,/Batalha|Batalla|batalha-tour/i);
  assert.doesNotMatch(home,/Batalha|Batalla|batalha-tour/i);
  assert.equal((tour.match(/class="tour-stop"/g)||[]).length,3);
  assert.ok(tour.includes('CC BY-SA 4.0'));
  assert.ok(tour.indexOf('id="booking"')<tour.indexOf('class="wrap experience-details"'));
  assert.match(tour,/https:\/\/aboutculturethings.com\/site\/images\/fatima-tour.jpg/);
  const own=renderTour(lang,project({...sample,id:1396533}));
  assert.doesNotMatch(own,/fatima-tour.jpg|Francisco Conde Sánchez/);
 }
});
test('Sintra cards share one route title and cover, and detail variants link to each other',()=>{
 const shared=project({...sample,id:1333724,photos:[{originalUrl:'https://cdn.bokun.io/shared.jpg'}]});
 const priv=project({...sample,id:1333723,photos:[{originalUrl:'https://cdn.bokun.io/private.jpg'}]});
 for(const [lang,name,sharedType,privateType] of [
  ['en','Sintra, Cabo da Roca &amp; Cascais','Shared','Private'],
  ['pt','Sintra, Cabo da Roca e Cascais','Partilhado','Privado'],
  ['es','Sintra, Cabo da Roca y Cascais','Compartido','Privado']
 ]){
  const home=renderHome(lang,[shared,priv]);
  assert.equal(home.split('<h3>'+name+'</h3>').length-1,2);
  assert.equal(home.split('https://cdn.bokun.io/shared.jpg').length-1,2);
  assert.ok(home.includes('class="tour-type">'+sharedType));
  assert.ok(home.includes('class="tour-type private">'+privateType));
  const tour=renderTour(lang,shared,undefined,[shared,priv]);
  assert.ok(tour.includes('<h1>'+name+'</h1>'));
  assert.ok(tour.includes('class="option" href="'+route(priv.id,lang)+'">'+privateType));
  const privateTour=renderTour(lang,priv,undefined,[shared,priv]);
  assert.ok(privateTour.indexOf('class="option" href="'+route(shared.id,lang)+'">')<privateTour.indexOf('class="option selected"'));
  assert.doesNotMatch(renderTour(lang,shared,undefined,[shared]),/class="tour-options"/);
 }
});

test('one unpublished product does not block the rest of the live catalogue',async()=>{
 const call=async path=>path.includes('experiences/ids')?[12345,45678]:path.includes('active-ids')?{suppliers:[{supplierId:5,activityIds:[12345,45678]}]}:path.includes('/45678/components')?{id:45678,activation:{activated:false}}:path.includes('/45678?')?{...sample,id:45678,published:false}:{...sample};
 assert.deepEqual((await load('en',call)).map(p=>p.id),[12345]);
});

test('current activation resolves a false legacy published flag',async()=>{
 const call=async path=>path.includes('experiences/ids')?[12345]:path.includes('active-ids')?{suppliers:[{supplierId:5,activityIds:[12345]}]}:path.includes('/components?')?{id:12345,activation:{activated:true}}:{...sample,published:false};
 assert.deepEqual((await load('en',call)).map(p=>p.id),[12345]);
});

test('compact cards omit long sales copy and expandable gallery retains all Bókun photos',()=>{
 const p=project({...sample,photos:Array.from({length:6},(_,i)=>({originalUrl:'https://cdn.bokun.io/photo'+i+'.jpg'}))});
 const home=renderHome('en',[p]);assert.match(home,/<h3>Tour name<\/h3>/);assert.doesNotMatch(home,/Short summary/);assert.match(home,/2 hours 30 minutes/);
 const tour=renderTour('en',p);assert.match(tour,/<details class="extra-photos">/);assert.match(tour,/More photos \(3\)/);assert.equal((tour.match(/referrerpolicy="no-referrer"/g)||[]).length,6);assert.match(tour,/href="#booking"/);
});

test('compact tour presentation uses confirmed duration and readable requirements',()=>{
 const p=project({...sample,id:1333723,durationHours:5,durationMinutes:30,excerpt:'A private tour of Sintra.',description:'A long description.\nDuration: 6 to 7 hours',knowBeforeYouGoItems:['PASSPORT_REQUIRED','PUBLIC_TRANSPORTATION_NEARBY','UNKNOWN_INTERNAL_CODE'],cancellationPolicy:{title:'Standard Viator policy'},agendaItems:[{title:'Sintra — long heading',body:'UNESCO World Heritage Menu publisher'}]});
 const tour=renderTour('en',p);
 assert.match(tour,/6 hours/);assert.doesNotMatch(tour,/5 hours 30 minutes|6 to 7 hours|UNKNOWN_INTERNAL_CODE|PASSPORT_REQUIRED|Standard Viator policy|Menu publisher/);
 assert.match(tour,/Passport required/);assert.match(tour,/Public transport nearby/);assert.match(tour,/class="tour-stop"/);assert.match(tour,/UNESCO World Heritage Site/);assert.match(tour,/Open booking calendar/);
 assert.match(renderHome('en',[p]),/6 hours/);assert.match(renderHome('en',[{...p,minutes:420}]),/7 hours/);
 const group=project({...sample,id:1333724,excerpt:'Enjoy private transportation and hotel pickup.',included:'Private transportation\nAir-conditioned vehicle\nHotel pickup and drop-off'});
 const shared=renderTour('en',group);assert.doesNotMatch(shared,/Private transportation|private transportation and hotel pickup/);assert.match(shared,/small-group tour/);assert.match(shared,/Check pickup details when booking/);
 assert.match(renderTour('es',p),/Pasaporte obligatorio/);
});

test('shared tour displays six hours in every language and only corrects the stale 330-minute value',()=>{
 const p=project({...sample,id:1333724,durationHours:5,durationMinutes:30,location:{city:'Cascais'}});
 for(const [lang,label] of [['en','6 hours'],['pt','6 horas'],['es','6 horas']]){
  const home=renderHome(lang,[p]);
  assert.ok(home.includes(label+' · '));
  assert.ok(renderTour(lang,p).includes(label+' · '));
  assert.ok(renderHome(lang,[{...p,minutes:420}]).includes(lang==='en'?'7 hours':'7 horas'));
  assert.ok(renderHome(lang,[{...p,id:12345}]).includes(lang==='en'?'5 hours 30 minutes':'5 horas 30 minutos'));
  assert.doesNotMatch(home,/video-toggle/);
  assert.match(home,/<video[^>]*autoplay muted loop playsinline/);
  assert.match(home,/visitor\.js\?v=3/);
 }
});

test('direct booking improvements retain live product IDs and do not infer price or capacity for new products',()=>{
 const p=project({...sample,id:1333724});
 for(const [lang,label] of [['en','See prices &amp; availability'],['pt','Ver preços e disponibilidade'],['es','Ver precios y disponibilidad']]){
  const home=renderHome(lang,[p]);assert.ok(home.includes(label));assert.match(home,/data-open-tour="1333724"/);
  assert.ok(home.includes('id="guides"'));assert.ok(home.includes('/tailor-made/'));
  const tour=renderTour(lang,p);assert.ok(tour.indexOf('class="button mobile-booking"')<tour.indexOf('class="tour-gallery"'));assert.ok(tour.includes('experience-calendar/1333724?lang='+lang));
  const unknown=renderHome(lang,[project(sample)]).match(/<article class="tour-card">([\s\S]+?)<\/article>/)[1];assert.doesNotMatch(unknown,/6 guests|6 participantes|6 pasajeros|€\d/);
 }
});

test('direct price labels are opt-in, localized, and distinguish per person from per booking',()=>{
 const group=project({...sample,id:1333724}),priv=project({...sample,id:1333723});
 const prices={1333724:{cents:8900,unit:'person',from:false},1333723:{cents:32000,unit:'group',from:true}};
 for(const [lang,person,privateGroup,from] of [['en','per person','per private group','From'],['pt','por pessoa','por grupo privado','Desde'],['es','por persona','por grupo privado','Desde']]){
  const home=renderHome(lang,[group,priv],prices);
  const tour=renderTour(lang,priv,prices);
  assert.ok(home.includes(person));assert.ok(home.includes(privateGroup));assert.ok(home.includes(from));assert.ok(tour.includes(privateGroup));assert.ok(tour.includes(from));
  assert.doesNotMatch(renderHome(lang,[group,priv],{}),/<strong>[^<]*€/);
  assert.doesNotMatch(renderHome(lang,[project(sample)],prices),/<strong>[^<]*€/);
  assert.doesNotMatch(renderHome(lang,[group],{1333724:{cents:-100,unit:'person',from:false}}),/<strong>[^<]*€/);
 }
});
test('inactive Fátima is excluded from listings and sitemap even when a price is staged',async()=>{
 const call=async path=>path.includes('experiences/ids')?[1333724]:path.includes('active-ids')?{suppliers:[{supplierId:5,activityIds:[1333724,1396533]}]}:{...sample,id:1333724};
 const products=await load('en',call);assert.deepEqual(products.map(p=>p.id),[1333724]);
 assert.doesNotMatch(renderHome('en',products,{1396533:{cents:44900,unit:'group',from:true}}),/1396533|449/);
 assert.doesNotMatch(renderSitemap(products),/1396533/);
});

test('approved direct prices display minimum booking totals and private group caps in all locales',()=>{
 const ids=[1333724,1333723,1333725,1396533];
 const products=ids.map(id=>project({...sample,id}));
 for(const lang of ['en','pt','es']){
  const home=renderHome(lang,products);
  for(const [id,amount,minimum] of [[1333724,90,180],[1333723,380],[1333725,32,64],[1396533,600]]){
   const p=products.find(x=>x.id===id);
   const tour=renderTour(lang,p);
   const label=tour.match(/<p class="tour-location"><strong>([^<]+)<\/strong>/)?.[1];
   assert.ok(label,lang+' '+id);
   assert.ok(label.includes(String(amount)));
   assert.ok(home.includes(label));
   if(minimum){assert.ok(label.includes(String(minimum)));assert.match(label,/minimum per booking|mínimo por reserva/);}
   else assert.match(label,/per private group|por grupo privado/);
   if(id===1333725)assert.match(tour,/(?:Up to|Até|Hasta) 15/);
   if(id===1396533)assert.match(tour,/(?:Up to|Até|Hasta) 6/);
  }
 }
});

