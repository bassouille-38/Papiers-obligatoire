/* Garde l'application sur le téléphone pour pouvoir l'ouvrir sans réseau. */
const N='dossiers-github-2',F=['./','index.html','pont.js','app.js','consuel.json','modeles.json','acces.json','manifest.json','icone.png','jspdf.umd.min.js','jszip.min.js','barlow-latin-400-normal.woff2','barlow-latin-600-normal.woff2','barlow-latin-700-normal.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.php'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(N).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
