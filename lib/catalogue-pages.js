'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {legacy,languages,prefix,route}=require('./bokun-catalogue');
const domain='https://aboutculturethings.com';
const copy={
 en:{view:'View tour',empty:'No tours are currently available.',itinerary:'Itinerary',included:'Included',excluded:'Not included',before:'Before you go',cancel:'Cancellation',photos:'Tour photographs',duration:'Duration',unavailable:'This tour is no longer available.',back:'View tours',error:'Tours are temporarily unavailable. Please try again shortly.'},
 pt:{view:'Ver passeio',empty:'De momento não há passeios disponíveis.',itinerary:'Itinerário',included:'Incluído',excluded:'Não incluído',before:'Antes de partir',cancel:'Cancelamento',photos:'Fotografias do passeio',duration:'Duração',unavailable:'Este passeio já não está disponível.',back:'Ver passeios',error:'Os passeios estão temporariamente indisponíveis. Tente novamente em breve.'},
 es:{view:'Ver tour',empty:'Actualmente no hay tours disponibles.',itinerary:'Itinerario',included:'Incluido',excluded:'No incluido',before:'Antes de salir',cancel:'Cancelación',photos:'Fotografías del tour',duration:'Duración',unavailable:'Este tour ya no está disponible.',back:'Ver tours',error:'Los tours no están disponibles temporalmente. Inténtalo de nuevo en breve.'}
};
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paras=s=>s?'<p>'+esc(s).replace(/\n+/g,'</p><p>')+'</p>':'';
const safeJson=o=>JSON.stringify(o).replace(/</g,'\\u003c');
const staticPage=(lang,slug)=>read((lang==='en'?'':lang+'/')+(slug?'experiences/'+slug+'/':'')+'index.html');
function withMedia(html){
 // Only authenticated product photos, requested directly by the browser without a referrer.
 return html.replace(/img-src 'self' data:/,"img-src 'self' data: https:");
}
function image(p,first=false){
 return '<img src="'+esc(p.url)+'" alt="'+esc(p.alt)+'" width="'+p.width+'" height="'+p.height+'" '+(first?'fetchpriority="high"':'loading="lazy"')+' decoding="async" referrerpolicy="no-referrer">';
}
function renderHome(lang,products){
 const t=copy[lang];let html=staticPage(lang);
 const cardsFor=(items,nested)=>items.map(p=>{
  const heading=nested?'h4':'h3';
  const details=[p.city,duration(p.minutes,lang)].filter(Boolean).map(esc).join(' · ');
  return '<li><article class="tour-card">'+(p.photos[0]?image(p.photos[0]):'')+'<'+heading+'>'+esc(p.title)+'</'+heading+'>'+(details?'<p class="card-meta">'+details+'</p>':'')+'<a class="button" href="'+route(p.id,lang)+'" data-open-tour="'+p.id+'" aria-label="'+esc(t.view+' · '+p.title)+'">'+t.view+'</a></article></li>';
 }).join('');
 const groups=new Map();
 for(const product of products){
  const city=(product.city||'').trim();
  const key=city.normalize('NFC').toLocaleLowerCase(lang);
  if(!groups.has(key))groups.set(key,{city,items:[]});
  groups.get(key).items.push(product);
 }
 const grid=(items,nested=false)=>'<ul class="tour-grid live-tour-grid" role="list">'+cardsFor(items,nested)+'</ul>';
 const other={en:'Other destinations',pt:'Outros destinos',es:'Otros destinos'}[lang];
 const content=!products.length?'<p>'+t.empty+'</p>':products.length<=3||groups.size<=1?grid(products):
  [...groups.values()].sort((a,b)=>a.city?b.city?a.city.localeCompare(b.city,lang):-1:1).map(group=>'<section class="destination-group"><h3 class="destination-title">'+esc(group.city||other)+'</h3>'+grid(group.items,true)+'</section>').join('');
 html=html.replace(/<ul class="tour-grid"[\s\S]*?<\/ul>/,()=>content);
 // No attribution for images no longer displayed; hero source still covered by Pexels terms.
 return withMedia(html.replace(/<details class="credits">[\s\S]*?<\/details>/g,'')).replace(/visitor\.css\?v=\d+/g,'visitor.css?v=4');
}
function duration(minutes,lang){
 if(!minutes)return '';
 const parts=[];let rem=minutes;
 for(const [unit,value] of [['week',10080],['day',1440],['hour',60],['minute',1]]){
  const count=Math.floor(rem/value);rem%=value;
  if(count)parts.push(new Intl.NumberFormat(lang,{style:'unit',unit,unitDisplay:'long'}).format(count));
 }
 return parts.join(' ');
}
function renderTour(lang,p){
 const t=copy[lang],slug=legacy[p.id]||'sintra-coast',oldId=Number(Object.keys(legacy).find(id=>legacy[id]===slug));
 let html=staticPage(lang,slug);
 const oldRoute=route(oldId,lang),newRoute=route(p.id,lang);
 const title=p.title+' | About Culture Things',description=p.excerpt||p.description.slice(0,155);
 const more={en:'All photos',pt:'Todas as fotografias',es:'Todas las fotos'}[lang];
 const gallery=p.photos.length?'<div class="tour-gallery" aria-label="'+t.photos+'">'+p.photos.slice(0,3).map((v,i)=>image(v,i===0)).join('')+'</div>'+(p.photos.length>3?'<details class="extra-photos"><summary>'+more+' ('+p.photos.length+')</summary><div class="tour-gallery">'+p.photos.slice(3).map(v=>image(v)).join('')+'</div></details>':''):'';
 const facts=[
 p.itinerary.length?'<h2>'+t.itinerary+'</h2><ol>'+p.itinerary.map(x=>'<li><strong>'+esc(x.title)+'</strong>'+paras(x.body)+'</li>').join('')+'</ol>':'',
 ...[[t.included,p.included],[t.excluded,p.excluded],[t.before,[p.requirements,p.attention,...p.before].filter(Boolean).join('\n')],[t.cancel,p.cancellation]].map(([label,body])=>body?'<h2>'+label+'</h2>'+paras(body):'')
 ].join('');
 const bookingLabel={en:'Check availability',pt:'Ver disponibilidade',es:'Ver disponibilidad'}[lang];
 const meta=[p.city,duration(p.minutes,lang)].filter(Boolean).map(esc).join(' · ');
 html=html.replace(/<div class="wrap experience-copy">[\s\S]*?(?=<section id="booking")/,()=>'<div class="wrap experience-copy"><h1>'+esc(p.title)+'</h1>'+(meta?'<p class="tour-location">'+meta+'</p>':'')+gallery+'<a class="button mobile-booking" href="#booking">'+bookingLabel+'</a>'+paras(p.description)+'<div class="tour-facts">'+facts+'</div></div>\n    ');
 html=html.replace(/<title>[^<]*<\/title>/,()=>'<title>'+esc(title)+'</title>').replace(/(<meta name="description" content=")[^"]*/g,(_,a)=>a+esc(description)).replace(/(<meta property="og:title" content=")[^"]*/g,(_,a)=>a+esc(title)).replace(/(<meta property="og:description" content=")[^"]*/g,(_,a)=>a+esc(description));
 if(p.photos[0])html=html.replace(/(<meta property="og:image" content=")[^"]*/g,(_,a)=>a+esc(p.photos[0].url));
 else html=html.replace(/<meta property="og:image"[^>]*>/g,'');
 for(const l of languages)html=html.split(route(oldId,l)).join(route(p.id,l));
 html=html.replace(/data-tour="\d+"/,'data-tour="'+p.id+'"').replace(/experience-calendar\/\d+\?lang=/,'experience-calendar/'+p.id+'?lang=');
 html=html.replace(/(data-title=")[^"]*"/,(_,a)=>a+esc(t.view+' · '+p.title)+'"');
 html=html.replace(/<details class="credits">[\s\S]*?<\/details>/g,'');
 html=html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,()=>'<script type="application/ld+json">'+safeJson({'@context':'https://schema.org','@type':'TouristTrip',name:p.title,description:p.description,url:domain+newRoute,image:p.photos.map(x=>x.url),provider:{'@type':'Organization','@id':domain+'/#organization',name:'About Culture Things'},itinerary:{'@type':'ItemList',itemListElement:p.itinerary.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.title,description:x.body}))}})+'</script>');
 return withMedia(html).replace(/visitor\.css\?v=\d+/g,'visitor.css?v=4');
}
function renderSitemap(products){
 const source=read('sitemap.xml').replace(/<url><loc>[^<]*\/experiences\/[^<]*<\/loc>[\s\S]*?<\/url>/g,'');
 const entries=products.flatMap(p=>languages.map(lang=>'<url><loc>'+domain+route(p.id,lang)+'</loc></url>')).join('\n');
 return source.replace('</urlset>',entries+'\n</urlset>');
}
function errorPage(lang,type){
 const t=copy[lang],message=type==='404'?t.unavailable:t.error;
 return '<!doctype html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>'+esc(message)+'</title><link rel="stylesheet" href="/web/visitor.css?v=3"></head><body><main class="wrap travel-guide"><h1>'+esc(message)+'</h1><p><a class="button" href="'+prefix(lang)+'/#tours">'+t.back+'</a></p></main></body></html>';
}
module.exports={staticPage,renderHome,renderTour,renderSitemap,errorPage};
