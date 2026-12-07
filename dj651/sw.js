/* Six.5.One offline helper.
   - The app page: always try the internet first (so updates show straight away), fall back to the saved copy offline.
   - Icons, manifest and fonts: use the saved copy, fetch and save it the first time. */
const CACHE = 'six51-5f9838e943';
const SHELL = ['./', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('six51-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // The engine's replies (sign-in, pass) and the music are never kept here: the app saves downloads itself.
  if (url.origin === self.location.origin && /\/(api|media)\//.test(url.pathname)) return;

  // Only the app page itself; other pages under this folder (control/, start/) pass straight through.
  if (req.mode === 'navigate' && url.pathname.replace(/index.html$/, '') !== new URL('./', self.location).pathname) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req.url, {cache: 'no-cache', credentials: 'same-origin'})
        .then(res => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./', copy)); }
          return res;
        })
        .catch(() => caches.match('./'))
    );
    return;
  }

  const fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin === self.location.origin || fonts) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }))
    );
  }
});
