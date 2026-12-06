const CACHE_NAME = 'blogger-multi-pwa-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Blogger dynamic endpoints aur external APIs ko bypass karein taaki fresh data mile
  if (
    url.pathname.startsWith('/feeds/') ||
    url.pathname.startsWith('/b/') ||
    event.request.cache === 'only-if-cached' && event.request.mode !== 'same-origin'
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
