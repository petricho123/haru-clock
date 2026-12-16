const id=self.registration.scope+'haru-v1'
self.oninstall=e=>e.waitUntil(caches.open(id).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./192.png','./512.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).then(async r=>{if(r.ok&&e.request.mode==='navigate')await (await caches.open(id)).put('./',r.clone());return r}).catch(async()=> (await caches.open(id)).match(e.request.mode==='navigate'?'./':e.request)))}
