const prefix='hamset-app-shell-',cacheName=prefix+'4.7.0';
const url=path=>new URL(path,self.registration.scope).href;
const shell=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(url);
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(shell))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith(prefix)&&id!==cacheName)await caches.delete(id);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);u.search='';u.hash='';
 const key=u.href===url('./')?shell[0]:u.href;
 if(req.method!=='GET'||!shell.includes(key))return;
 event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(key))||fetch(req)));
});
