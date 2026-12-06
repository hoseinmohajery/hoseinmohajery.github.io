const C='island-test-v1';const FILES=['./','index.html','manifest.webmanifest','clip.mp4','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;
 if(r.headers.get('range')){e.respondWith(caches.match(r.url).then(async m=>{if(!m)return fetch(r);const b=await m.arrayBuffer();const [s,en]=r.headers.get('range').replace('bytes=','').split('-');const st=+s,end=en?+en:b.byteLength-1;return new Response(b.slice(st,end+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Range':`bytes ${st}-${end}/${b.byteLength}`,'Content-Length':end-st+1,'Accept-Ranges':'bytes'}})}));return;}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
