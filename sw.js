const cacheName = 'birik-shell-v1';
const assets = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('birik-shell-') && key !== cacheName).map(key => caches.delete(key)))));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !assets.some(asset => new URL(asset, self.registration.scope).href === event.request.url)) return;
  event.respondWith(fetch(event.request).then(response => response.ok ? response : caches.match(event.request).then(cached => cached || response)).catch(() => caches.match(event.request)));
});
