/* Keeps a copy of the page, its code and album covers on this device, so it opens right away and without a connection.
   A good connection always wins: the copy is only used when the network is slow or gone. */
const PAGE='page-1',ART='art-1',HOME=new URL('./',self.registration.scope).href,MOST=400;
const ARTFUL=/(^|\.)(scdn\.co|spotifycdn\.com|images\.unsplash\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/;
async function keep(res){
  const text=await res.clone().text();if(!text.includes('<script')) return;
  const c=await caches.open(PAGE),want=[...text.matchAll(/(?:src|href)="([\w.-]+\.(?:js|png|json)(?:\?v=\d+)?)"/g)].map(m=>new URL(m[1],HOME).href);
  await Promise.all(want.map(async u=>{if(!await c.match(u)){const r=await fetch(u);if(!r.ok)throw Error(u);await c.put(u,r)}}));
  await c.put(HOME,new Response(text,{headers:{'Content-Type':'text/html; charset=utf-8'}}));
  for(const k of await c.keys())if(k.url!==HOME&&!want.includes(k.url))await c.delete(k);
}
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(fetch(HOME,{cache:'no-cache'}).then(keep).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==PAGE&&k!==ART)await caches.delete(k);await self.clients.claim()})()));
async function open_(e){
  const net=fetch(HOME,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(r.status);e.waitUntil(keep(r.clone()).catch(()=>{}));return r});
  net.catch(()=>{});
  const old=await caches.match(HOME,{cacheName:PAGE});if(!old) return net;
  return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(ok,1800,old))]);
}
async function code(req){return await caches.match(req.url,{cacheName:PAGE})||fetch(req)}
let puts=0;
async function art(e){
  const c=await caches.open(ART),had=await c.match(e.request.url);if(had) return had;
  let r;try{r=await fetch(e.request.url,{mode:'cors',credentials:'omit'})}catch{return fetch(e.request)}
  if(r.ok){const copy=r.clone();e.waitUntil(c.put(e.request.url,copy).then(async()=>{if(++puts%40===1){const k=await c.keys();for(const x of k.slice(0,Math.max(0,k.length-MOST)))await c.delete(x)}}).catch(()=>{}))}
  return r;
}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET') return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    if(r.mode==='navigate'){if(!u.search&&(u.href===HOME||u.href===HOME+'index.html'))e.respondWith(open_(e));return}
    if(/\.(js|png|json)$/.test(u.pathname)&&u.href.startsWith(HOME)&&!u.pathname.includes('/checks/'))e.respondWith(code(r));
    return;
  }
  if(ARTFUL.test(u.hostname)&&/^(image|style|font|)$/.test(r.destination))e.respondWith(art(e));
});
