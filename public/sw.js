// Offline support. On first visit this saves the page, its scripts and styles,
// the trail map and the fonts, so the app opens with no signal afterwards.
// Bump CACHE to force every phone to re-download everything.
const CACHE = 'glade-day-v1';
const CORE = ['/', '/map.jpg', '/favicon.svg', '/icon-512.png', '/manifest.webmanifest'];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

// Save everything the page links to: built assets and the web fonts.
async function savePageFiles(cache, html) {
  const urls = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  await cache.addAll(urls.filter((u) => u.startsWith('/assets/')));
  for (const css of urls.filter((u) => u.startsWith('https://fonts.googleapis.com/css'))) {
    try {
      const res = await fetch(css);
      if (!res.ok) continue;
      await cache.put(css, res.clone());
      const fontUrls = [...(await res.text()).matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]);
      await Promise.all(fontUrls.map((u) => cache.add(u).catch(() => {})));
    } catch {
      // Fonts are optional: the page falls back to system fonts.
    }
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(CORE);
      const page = await cache.match('/');
      await savePageFiles(cache, await page.text());
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)));
      await self.clients.claim();
    })(),
  );
});

// Fetch the latest page in the background and save it for next time.
async function refreshPage(cache) {
  const res = await fetch('/', { cache: 'no-store' });
  if (!res.ok) return;
  const html = await res.clone().text();
  const before = await cache.match('/');
  const changed = before && (await before.text()) !== html;
  await savePageFiles(cache, html);
  await cache.put('/', res);
  // Tell open pages to reload onto the new version.
  if (changed) for (const client of await self.clients.matchAll()) client.postMessage('updated');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !FONT_HOSTS.includes(url.hostname)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);

      // The page itself: answer from the saved copy at once (no waiting on weak
      // signal), and pick up any newer version for the next open.
      if (req.mode === 'navigate') {
        const saved = await cache.match('/');
        if (saved) {
          event.waitUntil(refreshPage(cache).catch(() => {}));
          return saved;
        }
        return fetch(req);
      }

      // Everything else: saved copy first, network as a fallback.
      // ignoreVary: match on the URL alone, whatever headers the browser sent.
      const saved = await cache.match(req, { ignoreVary: true });
      if (saved) return saved;
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    })(),
  );
});
