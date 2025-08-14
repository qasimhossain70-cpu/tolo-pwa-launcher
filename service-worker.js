const CACHE = 'tolo-cache-v1';
const PRECACHE_URLS = ['/'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  event.respondWith(
    caches.match(request).then(cached => {
      return cached || fetch(request).then(resp => {
        const copy = resp.clone();
        caches.open(CACHE).then(cache => cache.put(request, copy));
        return resp;
      }).catch(() => caches.match('/'));
    })
  );
});