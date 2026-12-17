'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../web/analytics.js'),'utf8');
function run(analytics,marketing,path='/',withBokun=false){
 const store=new Map([['act-analytics-consent-v1',analytics],['act-marketing-consent-v1',marketing]]);
 const scripts=[]; const element=()=>({append(){},appendChild(){},setAttribute(){},addEventListener(){},remove(){}});
 const document={getElementById(){return null},querySelector(){return null},createElement:element,createTextNode(){return {}},addEventListener(){},head:{appendChild(t){scripts.push(t.src)}},body:element()};
 const tracking=[]; const listeners={}; const reloads=[]; const window={addEventListener(type,fn){listeners[type]=fn}}; if(withBokun) window.BokunWidgets={setTrackingEnabled(value){tracking.push(value)}}; const context={window,document,localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},sessionStorage:{getItem(){return null},setItem(){}},location:{pathname:path,search:'',reload(){reloads.push(true)}},navigator:{language:'en'},URLSearchParams};
 vm.runInNewContext(source,context);return {window,scripts,tracking,store,listeners,reloads};
}
test('marketing stays off without explicit marketing consent',()=>{for(const marketing of [null,'rejected']){const r=run('accepted',marketing);assert.equal(r.window.fbq,undefined);assert.equal(r.scripts.some(s=>s.includes('facebook.net')),false);}});
test('Meta can be enabled independently of analytics',()=>{const r=run('rejected','accepted');assert.equal(r.scripts.length,1);assert.match(r.scripts[0],/connect\.facebook\.net/);const q=r.window.fbq.queue.map(a=>Array.from(a));assert.equal(q.filter(a=>a[0]==='init'&&a[1]==='1108476268680684').length,1);assert.equal(q.filter(a=>a[0]==='track'&&a[1]==='PageView').length,1);assert.equal(q.some(a=>a[1]==='Purchase'),false);});
test('Meta is excluded from private payment confirmation pages',()=>{const r=run('rejected','accepted','/thank-you/');assert.equal(r.window.fbq,undefined);});

test('localized marketing pages respect opt-in',()=>{for(const p of ['/es/','/pt/experiences/private-sintra/']){assert.ok(run('rejected','accepted',p).window.fbq);assert.equal(run('accepted','rejected',p).window.fbq,undefined);}});

test('Bókun tracking requires both consent choices and responds to withdrawal',()=>{
 for(const a of ['accepted','rejected',null]) for(const m of ['accepted','rejected',null]){
  const r=run(a,m,'/',true);
  assert.deepEqual(r.tracking,[a==='accepted'&&m==='accepted']);
 }
 const r=run('accepted','accepted','/',true);
 r.store.set('act-marketing-consent-v1','rejected');
 r.listeners.storage({key:'act-marketing-consent-v1'});
 assert.deepEqual(r.tracking,[true,false]);
 assert.equal(r.reloads.length,1);
});
