// Service worker: caches every file so the app works with no internet.
const CACHE = 'tog-v0.3.0';
const FILES = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/icons.js', './js/app.js',
  './js/data/sections.js', './js/data/nav.js', './js/data/lsa.js', './js/data/ffa.js',
  './js/data/gmdss.js', './js/data/drills.js', './js/data/duties.js', './js/data/paperwork.js', './js/data/extra.js', './js/data/fills.js', './js/data/more.js', './js/data/maint.js', './js/tools.js',
  './fonts/jakarta-latin.woff2', './fonts/jakarta-latin-ext.woff2', './fonts/kalam-latin.woff2',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Cache first (offline), refresh the cache in the background when online.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
