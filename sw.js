/* ============================================================================
   DARIUS TATUM — ZERO-DEPENDENCY OFFLINE SERVICE WORKER
   100% On-Device Cache-First Architecture · Zero Analytics or Tracking Beacons
   Bumped to v77 for a quote on every print (evicts v76 cache)
   ============================================================================ */
const CACHE_NAME = 'dariustatum-v78';
const CORE_ASSETS = [
  './',
  './index.html',
  './privacy.html',
  './style.css',
  './prints.css',
  './favicon.svg',
  './manifest.webmanifest',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
  './assets/fonts/geist-latin-wght.woff2',
  './assets/fonts/geist-mono-latin-400.woff2',
  './assets/fonts/cormorant-garamond-latin-600-normal.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        CORE_ASSETS.map((url) => cache.add(url).catch(() => null))
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.headers.has('range')) return;
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return networkResponse;
      }).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('Offline — Darius Tatum', {
          status: 200,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' }
        });
      });
    })
  );
});
