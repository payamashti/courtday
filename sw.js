const CACHE='courtday-v1.0.2';
const FILES=['./','./index.html','./app.js?v=1.0.2','./core.js?v=1.0.2','./style.css?v=1.0.2','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./data/rankings.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('courtday-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||u.pathname.endsWith('/version.json'))return;e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok&&(!u.search||u.searchParams.has('v'))){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))))});
