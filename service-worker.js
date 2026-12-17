const CACHE_NAME = 'mohyeonsomang-pwa-v20-facilities-menu';
const STANDALONE_CSS = '\n@media (display-mode: standalone){.mobile-app-link,.home-app-cta-wrap,.nav-app-install{display:none!important;}}';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('mohyeonsomang-pwa-')&&key!==CACHE_NAME)await caches.delete(key);}await self.clients.claim();})()));
self.addEventListener('fetch', event => {
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 const fresh=req.mode==='navigate'||/\.(html|css|js|json)$/.test(url.pathname)||url.pathname==='/';
 event.respondWith((async()=>{
  try{
   let response=await fetch(req,{cache:fresh?'no-store':'default'});
   if(response.ok&&url.pathname==='/css/church.css'){response=new Response(await response.text()+STANDALONE_CSS,{headers:{'Content-Type':'text/css; charset=utf-8'}});}
   if(response.ok&&!fresh){try{await (await caches.open(CACHE_NAME)).put(req,response.clone());}catch{}}
   return response;
  }catch(err){
   if(!fresh){const cached=await caches.match(req);if(cached)return cached;}
   return new Response(req.mode==='navigate'?'인터넷 연결을 확인한 후 다시 시도해 주세요.':'Network unavailable',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  }
 })());
});