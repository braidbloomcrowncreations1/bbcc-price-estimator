const CACHE_NAME = 'bbcc-estimator-v1';
const URLS = ['.', 'index.html', 'manifest.json', 'icons/icon.svg'];

self.addEventListener('install', e => {
e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(URLS)));
});

self.addEventListener('fetch', e => {
e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});