/* Service worker del prototipo. Todas las rutas son RELATIVAS al scope (subcarpeta de GitHub Pages).
   Al cambiar cualquier archivo precacheado, subir VERSION para invalidar el caché. */
const VERSION = 'v3';
const SHELL = 'shell-' + VERSION;
const DATA = 'data-' + VERSION;

const SHELL_FILES = [
  './', 'index.html', 'catalogo.html', 'carrito.html', 'tarjeta.html', 'escanear.html', 'offline.html',
  'manifest.json',
  'assets/css/app.css',
  'assets/js/config.js', 'assets/js/store.js', 'assets/js/api.js', 'assets/js/app.js', 'assets/js/pages.js',
  'assets/vendor/bootstrap/bootstrap.min.css', 'assets/vendor/bootstrap/bootstrap.bundle.min.js',
  'assets/vendor/qrcode/qrcode.js',
  'assets/vendor/fontawesome/css/all.min.css',
  'assets/vendor/fontawesome/webfonts/fa-solid-900.woff2',
  'assets/vendor/fontawesome/webfonts/fa-brands-400.woff2',
  'assets/vendor/fontawesome/webfonts/fa-regular-400.woff2',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/apple-touch-icon.png'
];
const DATA_FILES = ['assets/data/productos.json'];

self.addEventListener('install', e => {
  e.waitUntil(Promise.all([
    caches.open(SHELL).then(c => c.addAll(SHELL_FILES)),
    caches.open(DATA).then(c => c.addAll(DATA_FILES))
  ]).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== DATA).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Catálogo: stale-while-revalidate (sirve lo guardado y actualiza en segundo plano)
  if (url.pathname.includes('/assets/data/') || url.pathname.includes('/api/')) {
    e.respondWith(caches.open(DATA).then(async cache => {
      const cached = await cache.match(req);
      const network = fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => cached);
      return cached || network;
    }));
    return;
  }

  // Páginas: red primero; si falla, caché y por último la página offline
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('offline.html')))
    );
    return;
  }

  // Resto de estáticos: caché primero
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
