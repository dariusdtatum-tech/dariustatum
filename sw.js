/* ============================================================================
   DARIUS TATUM — ZERO-DEPENDENCY OFFLINE SERVICE WORKER
   100% On-Device Cache-First Architecture · Zero Analytics or Tracking Beacons
   Elsewhere, including the eight opening prints
   ============================================================================ */
const CACHE_NAME = 'dariustatum-v80';
const CORE_ASSETS = [
  './',
  './index.html',
  './privacy.html',
  './style.css',
  './photos/34ce0bcea6e049c09189c347.jpg-preview.jpg',
  './photos/92ed65c0554add6a11b8e5d1.jpg-preview.jpg',
  './photos/fdb75ee83e7c7ecaf0830b15.jpg-preview.jpg',
  './photos/936adc19708e52aec00efbcd.jpg-preview.jpg',
  './photos/fb73f495daff760f40a5a4e7.jpg-preview.jpg',
  './photos/b241de7ab5595b43beafc1ff.jpg-preview.jpg',
  './photos/11af72692bcd24523f58b2a5.jpg-preview.jpg',
  './photos/c86a0800d89ddd74c1988423.jpg-preview.jpg',
  './favicon.ico?v=3',
  './icons/favicon-16.png',
  './icons/favicon-32.png',
  './icons/favicon-48.png',
  './favicon.svg?v=3',
  './apple-touch-icon.png?v=3',
  './icons/pinned.svg',
  './manifest.webmanifest?v=3',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-192-maskable.png',
  './icons/icon-512-maskable.png',
  './favicon.ico',
  './apple-touch-icon.png',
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
        CORE_ASSETS.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => null))
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((k) => k.startsWith('dariustatum-') && k !== CACHE_NAME).map((k) => caches.delete(k))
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
