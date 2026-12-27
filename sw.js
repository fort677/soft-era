// Opens the app offline: own files come from the network first, pinned libraries and fonts from the cache first.
const C = 'softera-2', OWN = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(OWN))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('softera-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
const keep = (q, r) => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(q, k)); } return r; };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => keep(e.request, r)).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
  else if ((u.host === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/')) || /^fonts\.(googleapis|gstatic)\.com$/.test(u.host)) e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(r => keep(e.request, r))));
});
