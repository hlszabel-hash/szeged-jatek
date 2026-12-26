// minden kiadásnál új szám: a telefon induláskor észreveszi, letölti, és a régit törli
const V='szeged-202612261041',F=['./','manifest.webmanifest','ikon-180.png','ikon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(f=>fetch(f+'?v='+V,{cache:'reload'}).then(r=>{if(!r.ok)throw Error(r.status);return c.put(f,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('szeged-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const fo=e.request.mode==='navigate'&&(u.pathname.endsWith('/')||u.pathname.endsWith('/index.html'));if(!fo&&!/\.(webmanifest|png)$/.test(u.pathname))return;e.respondWith(caches.open(V).then(c=>c.match(fo?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
