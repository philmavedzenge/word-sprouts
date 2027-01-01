// Replaces the old app's service worker at the GitHub Pages address. It deletes only Word Sprouts' own saved copies
// (names starting ws-; other apps on philmavedzenge.github.io share this cache storage), reloads any open Word
// Sprouts page so it shows the move page (which carries progress over), then unregisters itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('ws-')) await caches.delete(k);
  await self.clients.claim();
  for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) await c.navigate(c.url).catch(() => {});
  await self.registration.unregister();
})()));
