const {test,after}=require('node:test');
const assert=require('node:assert/strict');
process.env.STRIPE_SECRET_KEY='';
process.env.LEGACY_CHECKOUT_ENABLED='false';
const {app}=require('../server');
const server=app.listen(0,'127.0.0.1');
after(()=>server.close());
async function get(path,options){if(!server.listening)await new Promise(r=>server.once('listening',r));return fetch(`http://127.0.0.1:${server.address().port}${path}`,options)}
test('health reports uptime without exposing legacy booking or payment settings',async()=>{
 const health=await get('/api/health');
 assert.equal(health.status,200);
 assert.equal(health.headers.get('cache-control'),'no-store');
 assert.deepEqual(await health.json(),{ok:true});
 assert.equal((await get('/api/tours')).status,404);
});
test('pages and optimized images load',async()=>{for(const path of ['/','/experiences/sintra-coast/','/experiences/private-sintra/','/experiences/sintra-walk/','/terms/','/privacy/','/cancellation/','/site/images/sintra-pastries-480.webp'])assert.equal((await get(path)).status,200,path)});
test('backend files and customer data are never served as static assets',async()=>{for(const path of ['/server.js','/.env','/lib/booking.js','/data/bookings.json','/package.json'])assert.equal((await get(path)).status,404,path)});
test('legacy Stripe checkout cannot create new bookings when Bókun is active',async()=>{const r=await get('/api/create-checkout-session',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});assert.equal(r.status,410);assert.equal((await r.json()).code,'LEGACY_CHECKOUT_DISABLED')});
test('sandbox-only endpoint rejects non-test keys',async()=>assert.equal((await get('/api/create-test-checkout-session',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})).status,403));

test('historical availability requires authorization for reads and changes', async () => {
  process.env.ADMIN_AVAILABILITY_TOKEN = 'local-test-key';
  try {
    for (const method of ['GET', 'POST']) {
      assert.equal((await get('/api/availability', {method})).status, 401);
    }
    const headers = {'x-admin-password': 'local-test-key', 'content-type': 'application/json'};
    assert.equal((await get('/api/availability', {headers})).status, 200);
    const invalid = await get('/api/availability', {method: 'POST', headers, body: JSON.stringify({action: 'block', dates: ['2027-02-31']})});
    assert.equal(invalid.status, 400);
  } finally {
    delete process.env.ADMIN_AVAILABILITY_TOKEN;
  }
});

test('legacy tour redirects cover bare, directory and index URLs', async () => {
  for (const suffix of ['', '/', '/index.html']) {
    const response = await get('/experiences/essential-sintra' + suffix, {redirect: 'manual'});
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('location'), '/experiences/sintra-coast/');
  }
});
