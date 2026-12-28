// ネットワーク優先。古いHTMLをキャッシュしない。
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('オフラインです。接続してからもう一度開いてください。',{headers:{'Content-Type':'text/plain;charset=UTF-8'}})))});
