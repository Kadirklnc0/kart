// NFC Yazıcı: çevrimdışı çalışsın diye panel dosyalarını önbelleğe alır.
var AD = 'nfc-kart-v3';
var DOSYALAR = ['panel.html', 'manifest.webmanifest', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(AD).then(function (c) { return c.addAll(DOSYALAR.concat('bankalar.js')); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== AD; }).map(function (x) { return caches.delete(x); })); })); self.clients.claim(); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !/(panel\.html|manifest\.webmanifest|bankalar\.js|ikon-\d+\.png|logolar\/[\w-]+\.(svg|png))$/.test(u.pathname)) return;
  // Önce ağ (güncel sürüm), ağ yoksa önbellek
  e.respondWith(fetch(e.request).then(function (r) { var k = r.clone(); caches.open(AD).then(function (c) { c.put(e.request, k); }); return r; })
    .catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
