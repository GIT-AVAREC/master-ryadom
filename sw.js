// сначала сеть (чтобы обновления приходили сразу), без интернета — из кэша
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('mr2').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
