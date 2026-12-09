// Saves the app on the phone so it works with no signal.
// The page itself is fetched fresh when online, so updates show up; everything else is served from the phone.
const SHELL='kanji-shell-v4',DATA='kanji-data-v3';
const SHELL_FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
const DATA_FILES=['data.json','noto-jp.woff2','audio-index.json','audio-r.mp3','audio-w.mp3','audio-s.mp3'];
async function fill(name,files){const c=await caches.open(name);for(const f of files){const old=await caches.match(f,{ignoreSearch:true});if(old&&name===DATA){await c.put(f,old.clone());continue}const r=await fetch(f,{cache:'no-cache'});if(r.ok)await c.put(f,r)}}
self.addEventListener('install',e=>{e.waitUntil(fill(SHELL,SHELL_FILES).then(()=>fill(DATA,DATA_FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!==DATA).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(r=>{const c=r.clone();caches.open(SHELL).then(cc=>cc.put('index.html',c));return r}).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req)));
});
