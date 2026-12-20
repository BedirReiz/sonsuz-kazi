// Çevrimdışı çalışma: bütün dosyalar ilk açılışta önbelleğe alınır. Yeni sürümde V değerini artır.
const V = 'sonsuz-kazi-v1';
const FILES = ['./', 'index.html', 'style.css', 'manifest.webmanifest', ...['data', 'world', 'game', 'save', 'art', 'render', 'audio', 'ui', 'main'].map(f => `js/${f}.js`), ...['latin-500', 'latin-700', 'latin-ext-500', 'latin-ext-700'].map(f => `fonts/b-${f}.woff2`), 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.webp', 'icons/icon-mask.webp'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sonsuz-kazi-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return; e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
