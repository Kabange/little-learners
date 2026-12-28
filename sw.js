const CACHE_NAME = 'little-learners-v11';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './manifest.webmanifest',
  './math.js',
  './math-bank.js',
  './data.js',
  './reading.js',
  './concepts.js',
  './grades3to6.js',
  './science-disciplines.js',
  './age12-algebra.js',
  './parent-portal.js',
  './geography.js',
  './geo-visuals.js',
  './history.js',
  './languages-studio.js',
  './curriculum-1200.js',
  './payments.js',
  './licensing.js',
  './voice-studio.js',
  './guides-catalog.js',
  './flip-cards.js',
  './i18n.js',
  './avatar.js',
  './app.js',
  './assets/leo.jpg',
  './assets/maya.jpg',
  './assets/emma.jpg',
  './assets/chloe.jpg',
  './assets/sofia.jpg',
  './assets/hannah.jpg',
  './assets/amara.jpg',
  './assets/zoe.jpg',
  './assets/nia.jpg',
  './assets/kayla.jpg',
  './assets/tiana.jpg',
  './assets/ethan.jpg',
  './assets/owen.jpg',
  './assets/icons/icon-180.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
