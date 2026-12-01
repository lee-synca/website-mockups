/* The demo has moved to the real app. This replaces the old offline helper: it clears what it saved and removes itself,
   so phones that installed the demo load the redirect page (and from there the real app). */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('six51-')).map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({type: 'window'}))
    .then(cs => cs.forEach(c => c.navigate(c.url).catch(() => {}))));
});
