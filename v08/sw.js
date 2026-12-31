const prefix='sanying-08-',current=prefix+'4366c39bd0a4'
const assets=["index.html","beacon.js","mark.svg","qr.png","art/heroes.webp","art/items.webp","art/map.webp","art/pass.webp","art/story.webp","art/lubu.webp","art/legends.webp","art/foes.webp","art/moments.webp","art/turns.webp","art/duels.webp","art/army.webp"].map(f=>new URL(f,self.registration.scope).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(current)
  await cache.addAll(assets)
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==current)await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const u=new URL(event.request.url)
  u.search=''
  if(u.href===self.registration.scope)u.pathname+='index.html'
  if(!assets.includes(u.href))return
  event.respondWith((async()=>{
    const cached=await (await caches.open(current)).match(u.href)
    return cached||fetch(event.request)
  })())
})