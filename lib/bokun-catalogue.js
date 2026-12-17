'use strict';
const {createHmac}=require('node:crypto');
const origin='https://api.bokun.io';
const legacy={1333724:'sintra-coast',1333723:'private-sintra',1333725:'sintra-walk'};
const languages=['en','pt','es'];
const prefix=lang=>lang==='en'?'':'/'+lang;
const route=(id,lang)=>prefix(lang)+'/experiences/'+(legacy[id]||'tour-'+id)+'/';
const validId=id=>Number.isSafeInteger(id)&&id>0;
const configured=()=>Boolean(process.env.BOKUN_ACCESS_KEY&&process.env.BOKUN_SECRET_KEY);
const enabled=()=>configured()&&process.env.BOKUN_SYNC_ENABLED==='true';
function signedHeaders(path,key,secret,now=new Date()){
 const date=now.toISOString().slice(0,19).replace('T',' ');
 const signature=createHmac('sha1',secret).update(date+key+'GET'+path).digest('base64');
 return {'X-Bokun-Date':date,'X-Bokun-AccessKey':key,'X-Bokun-Signature':signature,Accept:'application/json'};
}
async function request(path){
 if(!configured())throw Error('Bokun credentials missing');
 let res;try{res=await fetch(origin+path,{headers:signedHeaders(path,process.env.BOKUN_ACCESS_KEY,process.env.BOKUN_SECRET_KEY),signal:AbortSignal.timeout(7000),redirect:'error'});}catch(cause){const e=new Error('Bokun connection failed');e.code='network_error';e.operation=path.split('?')[0];throw e;}
 if(!res.ok){const e=new Error('Bokun HTTP '+res.status);e.code='upstream_http';e.status=res.status;e.operation=path.split('?')[0];throw e;}
 try{return await res.json();}catch{const e=new Error('Bokun invalid JSON');e.code='invalid_json';e.operation=path.split('?')[0];throw e;}
}
function plain(value){
 if(typeof value!=='string')return '';
 return value.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'').replace(/<(?:br\s*\/?|\/(?:p|li|div|h[1-6]))>/gi,'\n').replace(/<[^>]*>/g,'').replace(/&(?:nbsp|amp|quot|apos|lt|gt|#\d+|#x[\da-f]+);/gi,x=>{
  const named={'&nbsp;':' ','&amp;':'&','&quot;':'"','&apos;':"'",'&lt;':'<','&gt;':'>'};
  if(named[x.toLowerCase()]!==undefined)return named[x.toLowerCase()];
  const n=x[2].toLowerCase()==='x'?parseInt(x.slice(3,-1),16):parseInt(x.slice(2,-1),10);
  return n>0&&n<=0x10ffff?String.fromCodePoint(n):'';
 }).replace(/\r/g,'').replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n\n').trim();
}
function photo(p){
 if(!p||typeof p!=='object')return null;
 const candidate=p.originalUrl||(Array.isArray(p.derived)?p.derived.find(x=>x.name==='large')?.url:null);
 try{const u=new URL(candidate);if(u.protocol!=='https:'||u.username||u.password)return null;
 return {url:u.href,alt:plain(p.alternateText||p.description),width:Number.isInteger(p.width)&&p.width>0?p.width:960,height:Number.isInteger(p.height)&&p.height>0?p.height:640};
 }catch{return null;}
}
function project(a){
 if(!validId(a?.id)||!plain(a.title)||a.published===false){const e=new Error('Invalid active product');e.code=!validId(a?.id)?'invalid_product_id':!plain(a.title)?'missing_product_title':'unpublished_product';throw e;}
 const photos=[a.keyPhoto,...(Array.isArray(a.photos)?a.photos:[])].map(photo).filter(Boolean).filter((p,i,arr)=>arr.findIndex(x=>x.url===p.url)===i);
 const minutes=['durationMinutes','durationHours','durationDays','durationWeeks'].reduce((sum,k,i)=>sum+(Number.isFinite(a[k])&&a[k]>=0?a[k]*[1,60,1440,10080][i]:0),0);
 const city=plain(a.location?.city)||plain(a.locationCode?.city)||plain(a.locationCode?.name);
 return {id:a.id,city,title:plain(a.title),description:plain(a.description||a.excerpt),excerpt:plain(a.excerpt),photos,minutes,
 itinerary:(Array.isArray(a.agendaItems)?a.agendaItems:[]).slice().sort((x,y)=>(x.index||0)-(y.index||0)).map(x=>({title:plain(x.title),body:plain(x.body||x.excerpt)})).filter(x=>x.title||x.body),
 included:plain(a.included),excluded:plain(a.excluded),requirements:plain(a.requirements),attention:plain(a.attention),
 before:(Array.isArray(a.knowBeforeYouGoItems)?a.knowBeforeYouGoItems:[]).map(plain).filter(Boolean),
 cancellation:plain(a.cancellationPolicy?.description||a.cancellationPolicy?.title),updated:typeof a.lastPublished==='string'?a.lastPublished:null};
}
async function load(lang,call=request){
 if(!languages.includes(lang))throw Error('Invalid language');
 const [owned,sellable]=await Promise.all([call('/restapi/v2.0/experiences/ids?activated=true'),call('/activity.json/active-ids')]);
 if(!Array.isArray(owned)||!owned.every(validId)||!Array.isArray(sellable?.suppliers)||!sellable.suppliers.every(s=>Array.isArray(s.activityIds)&&s.activityIds.every(validId))){const e=new Error('Unexpected catalogue response');e.code='unexpected_catalogue_shape';e.ownedShape=Array.isArray(owned)?'array':typeof owned;e.sellableShape=Array.isArray(sellable)?'array':typeof sellable;throw e;}
 const available=new Set(sellable.suppliers.flatMap(x=>x.activityIds));
 const ids=[...new Set(owned)].filter(id=>available.has(id));
 const products=[];
 // Batch calls; never expose or request bookings or customer data.
 for(let i=0;i<ids.length;i+=8){
  const chunk=ids.slice(i,i+8);
  const items=await Promise.all(chunk.map(id=>call('/activity.json/'+id+'?currency=EUR&lang='+lang.toUpperCase())));
  products.push(...await Promise.all(items.map(async (item,j)=>{
   const id=chunk[j];
   if(Number(item?.id)!==id){const e=new Error('Mismatched product');e.code='mismatched_product_id';throw e;}
   // The legacy published flag can conflict with activated/sellable ID lists.
   // Resolve any conflict via the authoritative Experience ACTIVATION component.
   if(item.published===false){
    const detail=await call('/restapi/v2.0/experience/'+id+'/components?componentType=ACTIVATION');
    if(Number(detail?.id)!==id||typeof detail?.activation?.activated!=='boolean'){const e=new Error('Invalid activation response');e.code='activation_shape';throw e;}
    if(!detail.activation.activated)return null;
   }
   return project({...item,id,published:true});
  })));
 }
 const preferred=Object.keys(legacy).map(Number);
 return products.filter(Boolean).sort((a,b)=>(preferred.includes(a.id)?preferred.indexOf(a.id):999)-(preferred.includes(b.id)?preferred.indexOf(b.id):999)||a.id-b.id);
}
const cache=new Map();
async function catalogue(lang){
 const old=cache.get(lang);
 if(old&&Date.now()<old.until)return old.promise;
 const promise=load(lang);
 cache.set(lang,{promise,until:Date.now()+60000});
 try{return await promise;}catch(e){if(cache.get(lang)?.promise===promise)cache.delete(lang);throw e;}
}
module.exports={signedHeaders,project,load,catalogue,configured,enabled,legacy,languages,prefix,route,plain,validId};
