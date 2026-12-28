/* Serves saved copies when there is no internet. Books and Lane's Lexicon are saved by the button on the home page (offline.js). */
const CORE='aq-core',BOOKS='aq-books';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||/\/(pack\/|off\.json)/.test(u.pathname))return;
 const home=new URL('./',self.registration.scope).href;
 if(r.mode==='navigate')return e.respondWith((async()=>{
  const c=await caches.open(CORE),old=await c.match(home);
  const net=fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(c.put(home,y))}return x});
  if(!old)return net;
  // a weak signal should not leave a blank page
  const slow=new Promise(k=>setTimeout(()=>k(old),4000));
  try{const x=await Promise.race([net,slow]);return x.ok||x===old?x:old}catch(_){return old}finally{net.catch(()=>{})}
 })());
 if(/\/(lib|lane)\//.test(u.pathname))return e.respondWith(caches.open(BOOKS).then(c=>c.match(r)).then(x=>x||fetch(r)));
 e.respondWith(caches.open(CORE).then(async c=>{const x=await c.match(r);if(x)return x;const y=await fetch(r);if(y.ok&&y.status===200)e.waitUntil(c.put(r,y.clone()));return y}));
});
