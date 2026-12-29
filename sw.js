// Network first, so a new version shows up right away. The cache is only for a field with no signal.
var FILES = ['./', 'fonts/Geist.woff2', 'manifest.webmanifest', 'favicon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open('athlete').then(function (c) { return c.addAll(FILES); })); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var copy = r.clone(); e.waitUntil(caches.open('athlete').then(function (c) { return c.put(e.request, copy); })); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
