const CACHE='mandaadi-v2';
const ASSETS=[
  './',
  './index.html',
  './manifest.webmanifest',
  './src/style.css',
  './src/app.js',
  './src/data.js',
  './src/icons.js',
  './public/assets/logo.png',
  './public/assets/hero-banner.jpg',
  './public/assets/icon-192.png',
  './public/assets/icon-512.png',
  './public/assets/products/electrical.jpg',
  './public/assets/products/engine.jpg',
  './public/assets/products/fishing.jpg',
  './public/assets/products/gearbox.jpg',
  './public/assets/products/navigation.jpg',
  './public/assets/products/propeller.jpg',
  './public/assets/products/pump.jpg',
  './public/assets/products/spares.jpg',
  './public/assets/products/steering.jpg'
];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  const isCode=url.origin===location.origin&&(/\.(html|js|css)$/.test(url.pathname)||url.pathname.endsWith('/'));
  if(isCode){
    e.respondWith(
      fetch(e.request).then(res=>{
        if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
        return res;
      }).catch(()=>caches.match(e.request).then(c=>c||caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(cached=>cached||fetch(e.request).then(res=>{
      if(res.ok&&url.origin===location.origin){
        const copy=res.clone();
        caches.open(CACHE).then(c=>c.put(e.request,copy));
      }
      return res;
    }).catch(()=>caches.match('./index.html')))
  );
});

