// Offline support: cache the whole book (text, fonts, icons).
// Pages and book text are fetched fresh when online (so updates arrive), cached copy is used offline.
const CACHE = 'hisnul-muslim-v4';
const FILES = [
  './', 'index.html', 'content.json', 'manifest.webmanifest',
  'fonts/hind-siliguri-bengali-400-normal.woff2', 'fonts/hind-siliguri-bengali-600-normal.woff2',
  'fonts/hind-siliguri-latin-400-normal.woff2', 'fonts/hind-siliguri-latin-600-normal.woff2',
  'fonts/amiri-arabic-400-normal.woff2', 'fonts/amiri-arabic-700-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const fresh = req => fetch(req).then(res => {
  if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return res;
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const url = new URL(req.url);
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/content.json');
  if (isPage) {
    // Network first, fall back to cache when offline
    e.respondWith(fresh(req).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('index.html'))));
  } else {
    // Cache first for fonts and icons
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fresh(req)));
  }
});
