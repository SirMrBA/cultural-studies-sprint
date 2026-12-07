const CACHE='cultural-studies-sprint-20261207-v5';
const files=['./','./index.html','./style.css','./icon.svg','./market.svg','./curriculum.js','./papers.js','./distinctions.js','./readings.js','./app.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cultural-studies-sprint-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;event.respondWith(caches.open(CACHE).then(async c=>(await c.match(event.request))||fetch(event.request)))});
