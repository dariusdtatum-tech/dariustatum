/* ============================================================================
   DARIUS TATUM — ZERO-DEPENDENCY OFFLINE SERVICE WORKER
   100% On-Device Cache-First Architecture · Zero Analytics or Tracking Beacons
   The Crossing homepage, and the photographs with their eight opening prints
   ============================================================================ */
const CACHE_NAME = 'dariustatum-v82';
const CORE_ASSETS = [
  './',
  './index.html',
  './crossing.css',
  './photographs/',
  './assets/crossing/malta-phone-760.webp',
  './assets/crossing/urge-walk-home.webp',
  './assets/crossing/urge-walk-breathe.webp',
  './assets/crossing/saltpost-card.webp',
  './assets/crossing/ferry.webp',
  './assets/crossing/tidejar-island.webp',
  './privacy.html',
  './style.css',
  './prints/iphone-preview.jpg',
  './photos/4255e8d35fa539cfaa8e88a8.jpg-preview.jpg',
  './photos/98b12df4be179e96d751bc0f.jpg-preview.jpg',
  './photos/11af72692bcd24523f58b2a5.jpg-preview.jpg',
  './prints/rescue-preview.jpg',
  './photos/223edb3c4aa441af127e4820.jpg-preview.jpg',
  './photos/a5aaf97d5b2a461f2470d8c3.jpg-preview.jpg',
  './photos/635eff91c56f2a6c93bc7d84.jpg-preview.jpg',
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
