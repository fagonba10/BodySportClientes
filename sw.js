// Guarda la app en el dispositivo para que abra rápido. Los datos siempre vienen de la hoja.
const CACHE = 'bodysport-v10';
const ARCHIVOS = ['./', './index.html', './tarjeta.html', './config.js', './manifest.webmanifest', './logo-192.png', './logo-512.png', './logo-180.png', './logo-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // la hoja de Google, siempre en directo
  e.respondWith(
    fetch(e.request).then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
