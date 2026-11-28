// Hausgemacht – Service Worker
// Strategie: zuerst Netz (Updates kommen sofort an), ohne Netz aus dem Cache.
// Eigene Dateien immer beim Server nachfragen (cache: 'no-cache'), damit keine veraltete Version aus dem Browser-Zwischenspeicher kommt.
const CACHE = 'hausgemacht-cache-3';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  // Nur eigene Dateien und Schriften – Anfragen an GitHub (Abgleich) usw. gehen direkt ins Netz
  const u = new URL(req.url);
  if (u.origin !== location.origin && !u.hostname.includes('fonts.g')) return;
  e.respondWith(
    fetch(new URL(req.url).origin === location.origin ? new Request(req, { cache: 'no-cache' }) : req).then(res => {
      if (res.ok && (new URL(req.url).origin === location.origin || req.url.includes('fonts.g'))) {
        const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html')))
  );
});
