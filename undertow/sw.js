// Undertow service worker: network first so a new deploy shows at once, cache as the offline fallback for solo games.
const CACHE = 'undertow-v7';
const ASSETS = ['./', 'version.txt', 'style.css', 'cast.js', 'lines.js', 'engine.js', 'art.js', 'sound.js', 'tasks.js', 'net.js', 'ui.js', 'vendor/peerjs.min.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(a => new Request(a, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('undertow-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(x => { if (x.ok) { const c = x.clone(); caches.open(CACHE).then(k => k.put(r.mode === 'navigate' ? './' : r, c)); } return x; }).catch(() => caches.match(r.mode === 'navigate' ? './' : r)));
});
