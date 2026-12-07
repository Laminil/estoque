// Service worker mínimo: guarda só a casca (logo, ícones) para o app abrir rápido.
// Os dados vêm sempre do Apps Script, ao vivo.
const CACHE = 'estoque-laminil-v1';
const CASCA = ['./', 'index.html', 'manifest.webmanifest', 'icones/logo.svg', 'icones/icone-192.png', 'icones/icone-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CASCA))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;            // Apps Script: sempre da rede
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
