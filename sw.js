// Offline cache. Bump VERSION whenever you add a week or change files.
const VERSION = 'affirm-v4';
const FILES = ['./', './index.html', './data.js', './manifest.webmanifest', './icons/icon.svg', './posters/week-01.png', './audio/week-01/en-00.mp3','./audio/week-01/en-01.mp3','./audio/week-01/en-02.mp3','./audio/week-01/en-03.mp3','./audio/week-01/en-04.mp3','./audio/week-01/en-05.mp3','./audio/week-01/en-06.mp3','./audio/week-01/en-07.mp3','./audio/week-01/en-08.mp3','./audio/week-01/en-09.mp3','./audio/week-01/en-10.mp3','./audio/week-01/ta-00.mp3','./audio/week-01/ta-01.mp3','./audio/week-01/ta-02.mp3','./audio/week-01/ta-03.mp3','./audio/week-01/ta-04.mp3','./audio/week-01/ta-05.mp3','./audio/week-01/ta-06.mp3','./audio/week-01/ta-07.mp3','./audio/week-01/ta-08.mp3','./audio/week-01/ta-09.mp3','./audio/week-01/ta-10.mp3'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res;   // also caches fonts
  }).catch(() => caches.match('./index.html'))));
});
