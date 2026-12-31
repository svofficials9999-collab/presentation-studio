/* SV PRIME STUDIO service worker - Created by D. Srinivas */
var CACHE = 'svps-v4';
var SHELL = ['./', './index.html', './manifest.webmanifest', './logo.png', './fonts/fraunces-latin.woff2', './fonts/dmsans-latin.woff2', './fonts/notoseriftelugu-telugu.woff2', './fonts/telugu-telugu.woff2'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || req.url.indexOf('http') !== 0) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(new Request(req.url, { cache: 'reload', credentials: 'same-origin' })).then(function (r) {
      var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put('./index.html', cp); }); return r;
    }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (r) {
      var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, cp); }); return r;
    });
  }));
});
