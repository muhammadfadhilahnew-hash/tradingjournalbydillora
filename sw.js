const V="dillora-v25",A=["./","index.html","dillora-ui.css","dillora-extra.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
if(u.hostname==="cdn.jsdelivr.net"&&u.pathname.includes("supabase-js")){e.respondWith(caches.match(r).then(h=>{const f=fetch(r).then(n=>{if(n&&(n.ok||n.type==="opaque")){const c=n.clone();caches.open(V).then(x=>x.put(r,c))}return n}).catch(()=>h);return h||f}));return}
if(u.origin!==location.origin||u.pathname.includes("assetlinks"))return;
e.respondWith(fetch(r,{cache:"no-cache"}).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(r,c))}return n}).catch(()=>caches.match(r).then(h=>h||caches.match("index.html"))))});
