const CACHE='brujula-v27';
const APP_SHELL=[
  './','./index.html','./styles.css?v=27','./app.js?v=27','./extras.js?v=27','./privacidad.html',
  './manifest.webmanifest','./assets/icons/icon-192.png','./assets/icons/icon-512.png',
  './assets/icons/icon-512-maskable.png','./assets/1_heridas.png','./assets/2_atragantamiento.png',
  './assets/3_vendajes.png','./assets/refugio.jpeg','./assets/nudos.jpeg',
  './assets/plantas-venenosas.jpeg','./assets/potabilizar-agua.jpeg','./assets/fogata.jpeg',
  './assets/portada-vintage.png'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(APP_SHELL);
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('brujula-')&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).then(response=>{
      if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy))}
      return response;
    }).catch(async()=>await caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}
    return response;
  })));
});
