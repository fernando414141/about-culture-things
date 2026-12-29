'use strict';
const {configured,enabled,catalogue,legacy,languages,validId}=require('../lib/bokun-catalogue');
const {staticPage,renderHome,renderTour,renderSitemap,errorPage}=require('../lib/catalogue-pages');
function report(e){
 console.warn('Bokun catalogue diagnostic',JSON.stringify({code:e.code||'unexpected_error',status:e.status,operation:e.operation,ownedShape:e.ownedShape,sellableShape:e.sellableShape,name:e.name}));
}
module.exports=async function handler(req,res){
 const q=req.query||{},lang=languages.includes(q.lang)?q.lang:'en',view=q.view;
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET'&&req.method!=='HEAD')return res.status(405).json({error:'Method not allowed'});
 if(!['home','tour','sitemap'].includes(view)){
  if(!configured())return res.status(503).json({error:'Catalogue not configured'});
  try{return res.status(200).json({products:await catalogue(lang)});}catch(e){report(e);return res.status(502).json({error:'Catalogue unavailable'});}
 }
 const slug=typeof q.slug==='string'?q.slug:'';
 const existing=Object.keys(legacy).find(id=>legacy[id]===slug);
 const numeric=/^tour-(\d+)$/.exec(slug);
 const id=existing?Number(existing):numeric?Number(numeric[1]):0;
 res.setHeader('Content-Type',view==='sitemap'?'application/xml; charset=utf-8':'text/html; charset=utf-8');
 if(view==='tour'&&!validId(id))return res.status(404).send(errorPage(lang,'404'));
 if(!enabled()){
  if(view==='home')return res.status(200).send(staticPage(lang));
  if(view==='tour'&&existing)return res.status(200).send(staticPage(lang,slug));
  if(view==='sitemap')return res.status(200).send(require('node:fs').readFileSync(require('node:path').join(__dirname,'..','sitemap.xml'),'utf8'));
  return res.status(404).send(errorPage(lang,'404'));
 }
 try{
  const products=await catalogue(view==='sitemap'?'en':lang);
  res.setHeader('Cache-Control','public, s-maxage=60, stale-while-revalidate=60');
  if(view==='home')return res.status(200).send(renderHome(lang,products));
  if(view==='sitemap')return res.status(200).send(renderSitemap(products));
  const product=products.find(x=>x.id===id);
  if(!product)return res.status(404).send(errorPage(lang,'404'));
  if(numeric&&existing===undefined&&legacy[id])return res.redirect(301,require('../lib/bokun-catalogue').route(id,lang));
  return res.status(200).send(renderTour(lang,product,undefined,products));
 }catch(e){
  report(e);
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Retry-After','60');
  return res.status(503).send(view==='sitemap'?'Catalogue temporarily unavailable':errorPage(lang,'503'));
 }
};
