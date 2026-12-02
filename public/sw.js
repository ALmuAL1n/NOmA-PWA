/* NOMA PWA service worker.
 * Caches the application shell and same-origin static build assets only.
 * It intentionally does not cache API responses, accounts, or uploaded course files.
 */
const CACHE_NAME = 'noma-pwa-shell-v1';
const APP_SHELL_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/icon-180.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const urls = APP_SHELL_FILES.map((path) => new URL(path, self.registration.scope).toString());
    await cache.addAll(urls);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name.startsWith('noma-pwa-') && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          const shellUrl = new URL('./index.html', self.registration.scope).toString();
          await cache.put(shellUrl, response.clone());
        }
        return response;
      } catch {
        const shellUrl = new URL('./index.html', self.registration.scope).toString();
        const cachedShell = await caches.match(shellUrl);
        if (cachedShell) return cachedShell;
        return caches.match(new URL('./', self.registration.scope).toString());
      }
    })());
    return;
  }

  const isStaticAsset = ['script', 'style', 'image', 'font', 'worker'].includes(request.destination)
    || /\/assets\/|\.(?:js|css|png|jpe?g|svg|webp|ico|woff2?)$/i.test(requestUrl.pathname);

  if (!isStaticAsset) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request);
    if (cachedResponse) return cachedResponse;

    const response = await fetch(request);
    if (response && response.ok) await cache.put(request, response.clone());
    return response;
  })());
});
