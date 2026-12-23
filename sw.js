// Offline cache. Bump VERSION whenever you add a week or change files.
const VERSION = 'affirm-v7';
// App + posters are cached on install. Audio is cached the first time it plays.
const FILES = ["./", "./index.html", "./data.js", "./weeks_02_20.js", "./weeks_21_32.js", "./weeks_33_52.js", "./manifest.webmanifest", "./icons/icon.svg", "./posters/week-01.webp", "./posters/week-02.webp", "./posters/week-03.webp", "./posters/week-04.webp", "./posters/week-05.webp", "./posters/week-06.webp", "./posters/week-07.webp", "./posters/week-08.webp", "./posters/week-09.webp", "./posters/week-10.webp", "./posters/week-11.webp", "./posters/week-12.webp", "./posters/week-13.webp", "./posters/week-14.webp", "./posters/week-15.webp", "./posters/week-16.webp", "./posters/week-17.webp", "./posters/week-18.webp", "./posters/week-19.webp", "./posters/week-20.webp", "./posters/week-21.webp", "./posters/week-22.webp", "./posters/week-23.webp", "./posters/week-24.webp", "./posters/week-25.webp", "./posters/week-26.webp", "./posters/week-27.webp", "./posters/week-28.webp", "./posters/week-29.webp", "./posters/week-30.webp", "./posters/week-31.webp", "./posters/week-32.webp", "./posters/week-33.webp", "./posters/week-34.webp", "./posters/week-35.webp", "./posters/week-36.webp", "./posters/week-37.webp", "./posters/week-38.webp", "./posters/week-39.webp", "./posters/week-40.webp", "./posters/week-41.webp", "./posters/week-42.webp", "./posters/week-43.webp", "./posters/week-44.webp", "./posters/week-45.webp", "./posters/week-46.webp", "./posters/week-47.webp", "./posters/week-48.webp", "./posters/week-49.webp", "./posters/week-50.webp", "./posters/week-51.webp", "./posters/week-52.webp"];

self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);

  // Audio: players ask for byte ranges (206), which cannot be cached. Fetch the whole file once, keep it, serve it.
  if (url.pathname.includes('/audio/')) {
    e.respondWith(caches.match(url.href).then(hit => hit || fetch(url.href).then(res => {
      if (res.status === 200) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(url.href, copy)); }
      return res;
    })));
    return;
  }

  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    if (res.status === 200) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }   // also caches fonts
    return res;
  }).catch(() => caches.match('./index.html'))));
});
