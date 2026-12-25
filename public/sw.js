/* Service worker del prototipo. Todas las rutas son RELATIVAS al scope (subcarpeta de GitHub Pages).
   Al cambiar cualquier archivo precacheado, subir VERSION para invalidar el caché. */
const VERSION = 'v8';
const SHELL = 'shell-' + VERSION;
const DATA = 'data-' + VERSION;

const SHELL_FILES = [
  './', 'index.html', 'catalogo.html', 'carrito.html', 'tarjeta.html', 'escanear.html', 'registro.html', 'offline.html',
  'manifest.json',
  'assets/css/app.css',
  'assets/js/config.js', 'assets/js/store.js', 'assets/js/api.js', 'assets/js/app.js', 'assets/js/pages.js',
  'assets/vendor/bootstrap/bootstrap.min.css', 'assets/vendor/bootstrap/bootstrap.bundle.min.js',
  'assets/vendor/qrcode/qrcode.js',
  'assets/vendor/fontawesome/css/all.min.css',
  'assets/vendor/fontawesome/webfonts/fa-solid-900.woff2',
  'assets/vendor/fontawesome/webfonts/fa-brands-400.woff2',
  'assets/vendor/fontawesome/webfonts/fa-regular-400.woff2',
  'assets/img/brand/manjar-wordmark.webp', 'assets/img/brand/manjar-claro.webp',
  'assets/fonts/fredoka-600.woff2', 'assets/fonts/nunito-400.woff2', 'assets/fonts/nunito-700.woff2',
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

  // Código de la app (páginas, JS, CSS, manifest): RED PRIMERO con caché de respaldo.
  // Si el JS saliera del caché mientras el HTML llega fresco, tras un despliegue la primera
  // carga mezclaría versiones (HTML nuevo + JS viejo) y la pantalla quedaría rota.
  const isVendorOrIcon = url.pathname.includes('/assets/vendor/') || url.pathname.includes('/assets/icons/') || url.pathname.includes('/assets/fonts/');
  if (!isVendorOrIcon) {
    e.respondWith(networkFirst(req));
    return;
  }

  // Librerías e íconos (no cambian entre despliegues): caché primero
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});

async function networkFirst(req) {
  const cache = await caches.open(SHELL);
  try {
    // Con red lenta no esperar para siempre: a los 4 s se sirve lo guardado
    const res = await Promise.race([
      fetch(req, { cache: 'no-cache' }),   // revalida siempre (GitHub Pages cachea 10 min)
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))
    ]);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch (err) {
    const cached = await caches.match(req, { ignoreSearch: req.mode === 'navigate' });
    if (cached) return cached;
    if (req.mode === 'navigate') return caches.match('offline.html');
    throw err;
  }
}
