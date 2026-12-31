// Guarda o app no aparelho para abrir sem internet. Ao mudar arquivos, suba a versão.
const V='treino-v21',FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "img/a1.jpg", "img/a2.jpg", "img/a3.jpg", "img/a4.jpg", "img/a4.gif", "img/a5.jpg", "img/a5.webp", "img/a6.jpg", "img/a6.webp", "img/a7.jpg", "img/a7.webp", "img/a8.jpg", "img/a8.webp", "img/a9.jpg", "img/b1.jpg", "img/b10.jpg", "img/b10.webp", "img/b2.jpg", "img/b2.webp", "img/b3.jpg", "img/b3.webp", "img/b4.jpg", "img/b5.jpg", "img/b6.jpg", "img/b7.jpg", "img/b8.jpg", "img/b9.jpg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('treino-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(hit=>hit||fetch(e.request).catch(err=>{if(e.request.mode==='navigate')return caches.match('./');throw err})));
});
