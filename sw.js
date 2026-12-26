// Menyimpan game supaya bisa dimainkan tanpa internet.
// Halaman selalu dicoba dari internet dulu, jadi versi baru langsung terpakai.
const NAMA='rusuh-bareng-1';
const ISI=['./','manifest.webmanifest','lilita-one.woff2','nunito-600.woff2','nunito-800.woff2','ikon-180.png','ikon-192.png','ikon-512.png','favicon-48.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAMA).then(c=>c.addAll(ISI)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('rusuh-bareng-')&&n!==NAMA).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const simpan=r=>{if(r.ok){const k=r.clone();caches.open(NAMA).then(c=>c.put(e.request,k))}return r};
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(simpan).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(simpan)));
});
