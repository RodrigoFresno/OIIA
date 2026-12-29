// Gato OIIA Cabuloso — cache v1; áudio (data URI) fora do cache
const CACHE='oiia-v1';
const CORE=["./", "index.html", "assets/three.min.js", "assets1.js", "assets1b.js", "assets2.js", "assets3.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(/\.(m4a|mp3|ogg|wav)$/i.test(url.pathname))return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
