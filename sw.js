const C='broken-checker-v1';
const FILES=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js", "https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();if(r.ok||r.type==='opaque')caches.open(C).then(c=>c.put(e.request,copy));return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
