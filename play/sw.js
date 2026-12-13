// Emberfall service worker: cache-first so the installed app opens and plays with no connection.
// Bump VERSION whenever the game changes so phones pick up the new build.
const VERSION = 'emberfall-v20261212190313';
const SHELL = ['./', './index.html', './manifest.webmanifest', './install-prompt.js', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;          // never cache payment or other cross-origin calls
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => {
      const net = fetch(e.request).then(r => {
        if (r && r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); }
        return r;
      }).catch(() => hit || caches.match('./index.html'));
      return hit || net;                               // instant from cache, refreshed in the background
    })
  );
});
