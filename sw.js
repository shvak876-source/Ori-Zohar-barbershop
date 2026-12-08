// Offline cache for the app shell
const CACHE = 'oz-v14';
const ASSETS = ['./', 'index.html', 'css/style.css', 'js/config.js', 'js/app.js', 'manifest.webmanifest', 'icons/icon.svg', 'assets/shop.jpg', 'assets/logo.png?v=3', 'assets/logo-o.png', 'assets/logo-z.png', 'assets/logo-rest.png?v=3'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // videos stream with Range requests (206); let the browser handle them directly
  if (e.request.headers.has('range') || /\.mp4($|\?)/.test(e.request.url)) return;
  // network first, cache fallback — so updates show up right away
  e.respondWith(fetch(e.request).then((r) => {
    if (r.status === 200 && new URL(e.request.url).origin === location.origin) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
