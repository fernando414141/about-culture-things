const path=require('path');
const express=require('express');
require('dotenv').config();
const app=express();
app.disable('x-powered-by');
app.use((req,res,next)=>{
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('X-Frame-Options','DENY');
 res.setHeader('Content-Security-Policy',"frame-ancestors 'none'; base-uri 'self'; object-src 'none'");
 if(req.path === '/thank-you' || req.path.startsWith('/thank-you/')){
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Cache-Control','private, no-store');
 }else res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
 next();
});
for(const {source,destination,statusCode,has} of require('./vercel.json').redirects){
 if(has)continue;
 app.get(source,(req,res)=>res.redirect(statusCode,destination));
}
const {minDate,validDate}=require('./lib/booking');

// Keep local and hosted execution on the same validated handlers.
app.post('/api/stripe-webhook',require('./api/stripe-webhook'));
app.use(express.json({limit:'50kb'}));
app.all('/api/create-checkout-session',require('./api/create-checkout-session'));
app.all('/api/create-test-checkout-session',require('./api/create-test-checkout-session'));
app.all('/api/availability',require('./api/availability'));
app.all('/api/exchange-rate',require('./api/exchange-rate'));
app.all('/api/health',require('./api/health'));
app.get('/api/bookings/:ref',(req,res)=>{req.query.ref=req.params.ref;return require('./api/bookings/[ref]')(req,res)});
app.all('/api/bokun-catalogue',require('./api/bokun-catalogue'));
if(require('./lib/bokun-catalogue').enabled()){
 const cataloguePage=require('./api/bokun-catalogue');
 for(const lang of ['en','pt','es']){
  const prefix=lang==='en'?'':'/'+lang;
  app.get(prefix+'/',(req,res)=>{req.query={view:'home',lang};return cataloguePage(req,res)});
  app.get(prefix+'/experiences/:slug',(req,res)=>{req.query={view:'tour',lang,slug:req.params.slug};return cataloguePage(req,res)});
 }
 app.get('/sitemap.xml',(req,res)=>{req.query={view:'sitemap',lang:'en'};return cataloguePage(req,res)});
}
app.use('/api',(req,res)=>res.status(404).json({error:'Not found.'}));
// Publish only web assets, never backend source or booking records.
for(const dir of ['es','pt','guides','partners','tailor-made','web','site','template','experiences','terms','privacy','cancellation','thank-you','admin','test'])app.use('/'+dir,express.static(path.join(__dirname,dir),{dotfiles:'deny',cacheControl:dir!=='thank-you'}));
for(const file of ['index.html','favicon.png','apple-touch-icon.png','site.webmanifest','robots.txt','sitemap.xml','llms.txt','ai.txt'])app.get('/'+file,(req,res)=>res.sendFile(path.join(__dirname,file)));
app.get('/',(req,res)=>res.sendFile(path.join(__dirname,'index.html')));
app.get('/favicon.ico',(req,res)=>res.sendFile(path.join(__dirname,'favicon.png')));
app.use((error,req,res,next)=>{
 if(res.headersSent)return next(error);
 const status=error.status===413?413:error.status===400?400:500;
 if(status===500)console.error('Request failed:',error.name);
 return res.status(status).json({error:status===413?'Request body too large.':status===400?'Invalid request.':'Request failed.'});
});
if(require.main===module)app.listen(Number(process.env.PORT||3000),()=>console.log('About Culture Things server ready'));
module.exports={app,minDate,validDate};
