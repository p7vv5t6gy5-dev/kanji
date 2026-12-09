// Saves the whole app on the phone so it works with no signal.
const V='kanji-v1';
const FILES=['./','index.html','data.json','klee-r.woff2','manifest.webmanifest','icon-180.png','icon-512.png','audio-index.json','audio-r.mp3','audio-w.mp3','audio-s.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{
    if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(V).then(cc=>cc.put(e.request,c))}
    return r;
  })));
});
