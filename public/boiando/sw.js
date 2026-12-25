// Guarda o jogo no celular para abrir sem internet. Vale só para /boiando/.
const C='boiando-2',CORE=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(x=>'/boiando/'+x);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('boiando-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(r.method!=='GET'||!(font||u.origin===location.origin&&u.pathname.startsWith('/boiando/')))return;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(r,{ignoreSearch:!font});if(font&&old)return old;
  const net=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x});if(!old)return net;net.catch(()=>{});
  return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),3000))])})())});
