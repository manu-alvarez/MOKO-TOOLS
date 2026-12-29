// Scope-only PWA; never intercept other apps or external tool destinations.
const scope=new URL(self.registration.scope);
const prefix='moko-v2-'+encodeURIComponent(scope.pathname)+'-';
const cacheName=prefix+'20261229';
const assets=['./','./manifest.json','./favicon.svg','./og-image.png','./data/tools.json'].map(p=>new URL(p,scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const u=new URL(event.request.url);if(event.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;event.respondWith(fetch(event.request).then(async response=>{if(response.ok&&response.type==='basic'){const copy=response.clone();try{await caches.open(cacheName).then(cache=>cache.put(event.request,copy))}catch{}}return response;}).catch(async()=>await caches.open(cacheName).then(c=>c.match(event.request))||new Response('Sin conexión',{status:503})));});
