const C='rajii-v5';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.mode==='navigate'||(req.method==='GET'&&(req.headers.get('accept')||'').includes('text/html'))){
  e.respondWith(fetch(req).then(r=>{try{const cp=r.clone();caches.open(C).then(c=>c.put('./index.html',cp))}catch(x){}return r}).catch(()=>caches.match('./index.html').then(r=>r||caches.match('./'))));
  return;
 }
 e.respondWith(caches.match(req).then(r=>r||fetch(req)));
});
