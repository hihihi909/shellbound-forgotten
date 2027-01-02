const CACHE="shellbound-forgotten-2.5.8",FILES=["./","./KENNEY-LICENSE.txt","./LICENSE.txt","./PHASER-LICENSE.txt","./game-258.js","./shell-settings-254.js","./shell-powers-255.js","./icon-1024.png","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./tilemap-backgrounds_packed.png","./tilemap-characters-257.png","./tilemap_packed.png"];
const ROOT=new URL('./',self.location.href);
// Installed engine, controls and sprites are safe to serve locally first. A new
// release uses a new cache and versioned engine filename; never cache ping or API.
const STATIC=new Set(FILES.filter(path=>/\.(?:js|png|webmanifest|txt)$/.test(path)).map(path=>new URL(path,ROOT).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='ACTIVATE')self.skipWaiting()});
async function navigation(request, cache) {
  const saved=await cache.match(request)||await cache.match('./');
  if(!saved)return fetch(request).catch(()=>Response.error());
  if(self.navigator?.onLine===false)return saved;
  // When the complete game is installed, weak data service must not stall the menu.
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),2500);
  try{const live=await fetch(request,{signal:controller.signal});return live.ok?live:saved;}
  catch{return saved;}
  finally{clearTimeout(timeout);}
}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname)||u.pathname.endsWith('version.json')||u.pathname.startsWith('/api/')||u.pathname.startsWith(ROOT.pathname+'api/'))return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(STATIC.has(u.href))return await cache.match(e.request)||fetch(e.request).catch(()=>Response.error());
    if(e.request.mode==='navigate')return navigation(e.request,cache);
    try{return await fetch(e.request);}catch{return await cache.match(e.request)||Response.error();}
  })());
});
