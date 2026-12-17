const KEY='star-sea-dec25-v2';
const ROOT=new URL('./',self.location.href).href;
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const response=await fetch(ROOT,{cache:'reload'});
  if(!response.ok||response.redirected||!(await response.clone().text()).includes('id="sea"'))throw Error('Not a valid letter');
  const cache=await caches.open(KEY);
  await cache.put(ROOT,response);
  await self.skipWaiting();
 })())
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request, url=new URL(req.url);
 if(req.mode!=='navigate'||req.method!=='GET'||url.origin!==self.location.origin||![ROOT,ROOT+'index.html'].includes(url.origin+url.pathname))return;
 event.respondWith((async()=>{
  try{
   const res=await fetch(req);
   if(res.ok||res.status<500)return res;
   return (await caches.match(ROOT,{cacheName:KEY}))||res;
  }catch(err){
   const old=await caches.match(ROOT,{cacheName:KEY});
   if(old)return old;
   throw err;
  }
 })())
});
