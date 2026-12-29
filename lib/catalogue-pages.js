'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {legacy,languages,prefix,route}=require('./bokun-catalogue');
const domain='https://aboutculturethings.com';
const {directPriceLabel}=require('./direct-prices');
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

const ui={
 en:{book:'Check availability',calendar:'Booking calendar',fallback:'Open booking calendar',stop:'Stop',cancel:'Check cancellation conditions before paying.',more:'More photos',shared:'Guided small-group tour of Sintra, Cabo da Roca and Cascais.',pickup:'Check pickup details when booking.',transport:'Transport',walking:'Guided walk through historic Sintra with a queijada and a travesseiro tasting.'},
 pt:{book:'Ver disponibilidade',calendar:'Calendário de reservas',fallback:'Abrir calendário de reservas',stop:'Paragem',cancel:'Consulte as condições de cancelamento antes de pagar.',more:'Mais fotografias',shared:'Passeio guiado em pequeno grupo por Sintra, Cabo da Roca e Cascais.',pickup:'Consulte os detalhes da recolha ao reservar.',transport:'Transporte',walking:'Passeio guiado pelo centro histórico de Sintra com prova de uma queijada e um travesseiro.'},
 es:{book:'Ver disponibilidad',calendar:'Calendario de reservas',fallback:'Abrir calendario de reservas',stop:'Parada',cancel:'Consulta las condiciones de cancelación antes de pagar.',more:'Más fotos',shared:'Tour guiado en grupo reducido por Sintra, Cabo da Roca y Cascais.',pickup:'Consulta los detalles de recogida al reservar.',transport:'Transporte',walking:'Paseo guiado por el centro histórico de Sintra con degustación de una queijada y un travesseiro.'}
};
const codeLabels={
 STROLLER_OR_PRAM_ACCESSIBLE:['Stroller accessible','Acessível a carrinhos de bebé','Accesible con cochecito'],
 ANIMALS_OR_PETS_ALLOWED:['Pets allowed','Animais de estimação permitidos','Se admiten mascotas'],
 PUBLIC_TRANSPORTATION_NEARBY:['Public transport nearby','Transportes públicos nas proximidades','Transporte público cercano'],
 PASSPORT_REQUIRED:['Passport required','Passaporte obrigatório','Pasaporte obligatorio']
};
const privateWords=/private transportation|transporte privado|transportaci[oó]n privada/i;
const pickupWords=/hotel pickup|pickup and drop.off|recolha.*hotel|recogida.*hotel/i;
function displayMinutes(p){return [1333723,1333724].includes(p.id)&&p.minutes===330?360:p.minutes;}
function displayTitle(p,lang){
 if([1333723,1333724,1396533].includes(p.id))return cardTitles[lang][p.id]+' — '+tourType(p,lang);
 return p.id===1333725&&lang==='pt'&&p.title==='Recorrido a pie con Queijadas y Travesseiros'?'Passeio a pé com Queijadas e Travesseiros':p.title;
}
function displayCity(p,lang){if([1333723,1333724].includes(p.id))return '';return /^(lisbon|lisboa)$/i.test(p.city||'')?(lang==='en'?'Lisbon':'Lisboa'):p.city;}
function lines(value){return String(value||'').split(/\n+/).map(v=>v.trim().replace(/^[-•]\s+/,'')).filter(Boolean);}
function unique(items){const seen=new Set();return items.filter(v=>{const key=v.toLocaleLowerCase().replace(/[.!]$/,'');if(seen.has(key))return false;seen.add(key);return true;});}
function list(items){return items.length?'<ul class="fact-list">'+items.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>':'';}
function cleanText(s){return String(s||'').replace(/UNESCO World Heritage Menu publisher/gi,'UNESCO World Heritage Site').replace(/editora do Menu Património Mundial da UNESCO/gi,'Património Mundial da UNESCO').replace(/el editor de menús del Patrimonio Mundial de la UNESCO/gi,'Patrimonio Mundial de la UNESCO').replace(/\bTraverseiros\b/g,'Travesseiros').replace(/Europe's westernmost point/gi,"mainland Europe's westernmost point");}
function summary(p,lang){
 const l=ui[lang],text=cleanText(p.excerpt||p.description);
 if(p.id===1396533)return {
  en:'Discover Fátima, Óbidos and Nazaré on a private day trip from Lisbon with a local guide and a vehicle reserved for your group.',
  pt:'Descubra Fátima, Óbidos e Nazaré numa excursão privada a partir de Lisboa, com guia local e um veículo reservado para o seu grupo.',
  es:'Descubre Fátima, Óbidos y Nazaré en una excursión privada desde Lisboa con guía local y un vehículo reservado para tu grupo.'
 }[lang];
 if(p.id===1333724&&(privateWords.test(text)||pickupWords.test(text)))return l.shared;
 if(p.id===1333725&&lang==='pt'&&/^Disfrute de un recorrido a pie/i.test(text))return l.walking;
 const first=lines(text)[0]||'';
 return ((first.match(/[^.!?]+(?:[.!?]+|$)/g)||[first])[0]||'').trim();
}
function stopTitle(item,lang,index){
 const supplied=cleanText(item.title).split(/\s+[—–]\s+|:\s+/)[0].trim();
 if(supplied)return supplied;
 const name=cleanText(item.body).slice(0,100).match(/\b(Cabo da Roca|Cascais|Sintra)\b/i);
 return name?name[0]:ui[lang].stop+' '+(index+1);
}
function accordion(title,body){return body?'<details class="tour-detail"><summary>'+esc(title)+'</summary><div class="detail-body">'+body+'</div></details>':'';}
function includedItems(p,lang){
 let values=lines(cleanText(p.included));
 if(p.id===1333724)values=values.map(x=>privateWords.test(x)?ui[lang].transport:pickupWords.test(x)?ui[lang].pickup:x);
 return unique(values);
}
function beforeItems(p,lang){
 const i=languages.indexOf(lang),raw=lines(p.requirements).concat(lines(p.attention),p.before.flatMap(lines));
 return unique(raw.map(x=>codeLabels[x]?.[i]||(/^[A-Z][A-Z_]{3,}$/.test(x)?'':x)).filter(Boolean));
}
const salesCopy={
 en:{book:'See prices & availability',types:{1333724:'Shared · Up to 6 guests',1333723:'Private · Up to 6 guests',1333725:'Walking · Up to 15 guests',1396533:'Private · Up to 6 guests'}},
 pt:{book:'Ver preços e disponibilidade',types:{1333724:'Partilhado · Até 6 participantes',1333723:'Privado · Até 6 participantes',1333725:'A pé · Até 15 participantes',1396533:'Privado · Até 6 participantes'}},
 es:{book:'Ver precios y disponibilidad',types:{1333724:'Compartido · Hasta 6 pasajeros',1333723:'Privado · Hasta 6 pasajeros',1333725:'A pie · Hasta 15 participantes',1396533:'Privado · Hasta 6 pasajeros'}}
};
function salesMeta(p,lang){return salesCopy[lang].types[p.id]||'';}
function tourType(p,lang){return salesMeta(p,lang).split(' · ')[0]||'';}
function capacity(p,lang){return salesMeta(p,lang).split(' · ')[1]||'';}
function typeTag(p,lang){const type=tourType(p,lang);return type?'<span class="tour-type'+([1333723,1396533].includes(p.id)?' private':'')+'">'+esc(type)+'</span>':'';}
// Public names present both Sintra tours as variants of the same route.
const cardTitles={
 en:{1333724:'Sintra, Cabo da Roca & Cascais',1333723:'Sintra, Cabo da Roca & Cascais',1333725:'Sintra walking & pastry tour',1396533:'Fátima, Óbidos & Nazaré'},
 pt:{1333724:'Sintra, Cabo da Roca e Cascais',1333723:'Sintra, Cabo da Roca e Cascais',1333725:'Passeio a pé e doces de Sintra',1396533:'Fátima, Óbidos e Nazaré'},
 es:{1333724:'Sintra, Cabo da Roca y Cascais',1333723:'Sintra, Cabo da Roca y Cascais',1333725:'Paseo a pie y dulces de Sintra',1396533:'Fátima, Óbidos y Nazaré'}
};
// Locally hosted, commercially reusable photographs for the Fátima route, only
// when Bókun does not yet have its own photos. See site/images/ATTRIBUTION.md.
const routePhotos=[
 {url:'/site/images/fatima-tour.jpg',width:960,height:640,alt:'Fátima',author:'Francisco Conde Sánchez',source:'https://commons.wikimedia.org/wiki/File:Santuario_de_F%C3%A1tima._Portugal.jpg'},
 {url:'/site/images/nazare-tour.jpg',width:960,height:638,alt:'Nazaré',author:'JRodSilva',source:'https://commons.wikimedia.org/wiki/File:Nazar%C3%A9_the_beach_(view_from_O_Sitio).jpg'},
 {url:'/site/images/obidos-tour.jpg',width:960,height:640,alt:'Óbidos',author:'JoannafMartins',source:'https://commons.wikimedia.org/wiki/File:Vista_geral_do_Castelo_de_%C3%93bidos.jpg'}
];
function photosFor(p){return p.photos.length?p.photos:p.id===1396533?routePhotos:[];}
function routeCredits(lang,photos){
 const credits=photos.filter(p=>p.author);
 if(!credits.length)return '';
 const label={en:'Photo credits',pt:'Créditos das fotografias',es:'Créditos fotográficos'}[lang];
 const adapted={en:'Resized preview; cropped for display',pt:'Pré-visualização redimensionada; recorte na apresentação',es:'Vista previa redimensionada; recorte en pantalla'}[lang];
 return '<details class="credits"><summary>'+label+'</summary><ul>'+credits.map(p=>'<li>'+esc(p.alt)+': <a href="'+esc(p.source)+'">'+esc(p.author)+'</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · '+adapted+'</li>').join('')+'</ul></details>';
}
function setCredits(html,credits){return html.replace(/<details class="credits">[\s\S]*?<\/details>/g,'').replace(/(<\/div>\s*<\/footer>)/,(_,end)=>credits+end);}
function renderHome(lang,products,prices){
 const t=copy[lang], booking=salesCopy[lang].book;let html=staticPage(lang);
 const sharedCover=products.find(p=>p.id===1333724)?.photos[0]||products.find(p=>p.id===1333723)?.photos[0];
 const cards=products.map(p=>{
  const price=directPriceLabel(p.id,lang,prices);
  const details=[displayCity(p,lang),duration(displayMinutes(p),lang),capacity(p,lang)].filter(Boolean).map(esc).join(' · ');
  const photos=photosFor(p);
  const cover=[1333723,1333724].includes(p.id)&&sharedCover?sharedCover:photos[0];
  const title=cardTitles[lang][p.id]||displayTitle(p,lang);
  return '<li><article class="tour-card"><a class="card-visual" href="'+route(p.id,lang)+'" tabindex="-1" aria-hidden="true">'+(cover?image(cover):'<span class="card-placeholder"></span>')+'</a><div class="card-body">'+typeTag(p,lang)+'<h3>'+esc(title)+'</h3>'+(details?'<p class="card-meta">'+details+'</p>':'')+(price?'<p class="card-price"><strong>'+esc(price)+'</strong></p>':'')+'<a class="button" href="'+route(p.id,lang)+'" data-open-tour="'+p.id+'" aria-label="'+esc(booking+' · '+displayTitle(p,lang))+'">'+esc(booking)+'</a></div></article></li>';
 }).join('');
 const content=!products.length?'<p>'+t.empty+'</p>':'<ul class="tour-grid live-tour-grid" role="list">'+cards+'</ul>';
 html=html.replace(/<ul class="tour-grid"[\s\S]*?<\/ul>/,()=>content);
 const fallbackCover=products.find(p=>p.id===1396533&&!p.photos.length)?routePhotos.slice(0,1):[];
 return withMedia(setCredits(html,routeCredits(lang,fallbackCover))).replace(/visitor\.css\?v=\d+/g,'visitor.css?v=11').replace(/analytics\.js\?v=\d+/g,'analytics.js?v=10');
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
function renderTour(lang,p,prices,products=[]){
 const t=copy[lang],slug=legacy[p.id]||'sintra-coast',oldId=Number(Object.keys(legacy).find(id=>legacy[id]===slug));
 let html=staticPage(lang,slug);
 const oldRoute=route(oldId,lang),newRoute=route(p.id,lang);
 const name=displayTitle(p,lang),title=name+' | About Culture Things',description=summary(p,lang),l=ui[lang];
 const more=l.more;
 const photos=photosFor(p);
 const visiblePhotos=3;
 const gallery=photos.length?'<div class="tour-gallery" aria-label="'+t.photos+'">'+photos.slice(0,visiblePhotos).map((v,i)=>image(v,i===0)).join('')+'</div>'+(photos.length>visiblePhotos?'<details class="extra-photos"><summary>'+more+' ('+(photos.length-visiblePhotos)+')</summary><div class="tour-gallery">'+photos.slice(visiblePhotos).map(v=>image(v)).join('')+'</div></details>':''):'';
 const routeItems=p.id===1396533?p.itinerary.filter(item=>!/\b(?:Batalha|Batalla)\b/i.test(item.title)):p.itinerary;
 const stops=routeItems.map((item,i)=>({name:stopTitle(item,lang,i),body:cleanText(item.body)}));
 const itinerary=stops.length?'<section class="itinerary-overview"><h2>'+t.itinerary+'</h2><ol class="stop-list">'+stops.map(x=>'<li><details class="tour-stop"><summary>'+esc(x.name)+'</summary>'+paras(x.body)+'</details></li>').join('')+'</ol></section>':'';
 const inc=includedItems(p,lang),exc=unique(lines(cleanText(p.excluded)));
 const facts=itinerary+
  ((inc.length||exc.length)?'<div class="inclusion-grid">'+(inc.length?'<section><h2>'+t.included+'</h2>'+list(inc)+'</section>':'')+(exc.length?'<section><h2>'+t.excluded+'</h2>'+list(exc)+'</section>':'')+'</div>':'')+
  accordion(t.before,list(beforeItems(p,lang)))+
  accordion(t.cancel,(p.cancellation&&!/^standard viator policy$/i.test(p.cancellation.trim())?paras(cleanText(p.cancellation)):'')+'<p>'+esc(l.cancel)+'</p>');
 const bookingLabel=esc(salesCopy[lang].book);
 const price=directPriceLabel(p.id,lang,prices);
 const other=products.find(x=>[1333723,1333724].includes(p.id)&&[1333723,1333724].includes(x.id)&&x.id!==p.id);
 const optionLabel={en:'Tour options',pt:'Modalidades do passeio',es:'Modalidades del tour'}[lang];
 const hasRouteTitle=[1333723,1333724,1396533].includes(p.id);
 const choices=other?[p,other].sort((a,b)=>b.id-a.id):[];
 const options=other?'<nav class="tour-options" aria-label="'+optionLabel+'">'+choices.map(x=>x.id===p.id?'<span class="option selected" aria-current="page">'+esc(tourType(x,lang))+'</span>':'<a class="option" href="'+route(x.id,lang)+'">'+esc(tourType(x,lang))+'</a>').join('')+'</nav>':'';
 const heading=hasRouteTitle?cardTitles[lang][p.id]:name;
 const tag=hasRouteTitle&&!other?typeTag(p,lang):'';
 const meta=[displayCity(p,lang),duration(displayMinutes(p),lang),hasRouteTitle?capacity(p,lang):salesMeta(p,lang)].filter(Boolean).map(esc).join(' · ');
 html=html.replace(/<div class="wrap experience-copy">[\s\S]*?(?=<section id="booking")/,()=>'<div class="wrap experience-copy">'+tag+'<h1>'+esc(heading)+'</h1>'+options+(meta?'<p class="tour-location">'+meta+'</p>':'')+(price?'<p class="tour-location"><strong>'+esc(price)+'</strong></p>':'')+'<a class="button mobile-booking" href="#booking">'+bookingLabel+'</a>'+paras(description)+gallery+'</div>\n    ');
 // Keep the reservation immediately after the compact overview on small screens,
 // with the itinerary below it. Desktop uses a two-column booking layout.
 html=html.replace(/(<section id="booking"[\s\S]*?<\/section>)/,(_,booking)=>booking+'<div class="wrap experience-details"><div class="tour-facts">'+facts+'</div></div>');
 html=html.replace(/<title>[^<]*<\/title>/,()=>'<title>'+esc(title)+'</title>').replace(/(<meta name="description" content=")[^"]*/g,(_,a)=>a+esc(description)).replace(/(<meta property="og:title" content=")[^"]*/g,(_,a)=>a+esc(title)).replace(/(<meta property="og:description" content=")[^"]*/g,(_,a)=>a+esc(description));
 if(photos[0])html=html.replace(/(<meta property="og:image" content=")[^"]*/g,(_,a)=>a+esc(photos[0].url.startsWith('/')?domain+photos[0].url:photos[0].url));
 else html=html.replace(/<meta property="og:image"[^>]*>/g,'');
 for(const l of languages)html=html.split(route(oldId,l)).join(route(p.id,l));
 html=html.replace(/data-tour="\d+"/,'data-tour="'+p.id+'"').replace(/experience-calendar\/\d+\?lang=/,'experience-calendar/'+p.id+'?lang=');
 html=html.replace(/(data-title=")[^"]*"/,(_,a)=>a+esc(l.calendar+' · '+name)+'"');
 html=html.replace(/(<a\b[^>]*data-external-booking[^>]*>)[\s\S]*?<\/a>/,(_,a)=>a+esc(l.fallback)+'</a>');
 html=setCredits(html,routeCredits(lang,photos));
 html=html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,()=>'<script type="application/ld+json">'+safeJson({'@context':'https://schema.org','@type':'TouristTrip',name,description,url:domain+newRoute,image:photos.map(x=>x.url.startsWith('/')?domain+x.url:x.url),provider:{'@type':'Organization','@id':domain+'/#organization',name:'About Culture Things'},itinerary:{'@type':'ItemList',itemListElement:stops.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.name,description:x.body}))}})+'</script>');
 return withMedia(html).replace(/visitor\.css\?v=\d+/g,'visitor.css?v=11').replace(/analytics\.js\?v=\d+/g,'analytics.js?v=10');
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

