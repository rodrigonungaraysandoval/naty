/* Código común: encabezado, navegación inferior, service worker, instalación y utilidades. */
(function () {
  const cfg = window.APP_CONFIG;
  const page = document.body.dataset.page || '';

  const fmt = n => new Intl.NumberFormat('es-MX', { style: 'currency', currency: cfg.moneda }).format(n);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  window.Util = { fmt, esc };

  // ---- Encabezado y navegación inferior (mismo marcado en todas las pantallas)
  function renderShell() {
    const header = document.getElementById('app-header');
    if (header) {
      header.innerHTML = '<a href="index.html" aria-label="' + esc(cfg.negocio.nombre) + ', inicio">' +
        '<img src="assets/img/manjar-wordmark.webp" width="900" height="401" alt="' + esc(cfg.negocio.nombre) + '"></a>';
    }
    const nav = document.createElement('nav');
    nav.className = 'bottom-nav';
    nav.setAttribute('aria-label', 'Navegación principal');
    const items = [
      ['index.html', 'inicio', 'fa-house', 'Inicio'],
      ['catalogo.html', 'catalogo', 'fa-bag-shopping', 'Catálogo'],
      ['carrito.html', 'carrito', 'fa-cart-shopping', 'Carrito'],
      ['tarjeta.html', 'tarjeta', 'fa-id-card', 'Mi tarjeta']
    ];
    nav.innerHTML = items.map(([href, key, icon, label]) =>
      '<a href="' + href + '"' + (key === page ? ' class="active" aria-current="page"' : '') + '>' +
      '<i class="fas ' + icon + '" aria-hidden="true"></i>' + label +
      (key === 'carrito' ? '<span class="badge rounded-pill bg-danger d-none" id="cart-badge"></span>' : '') +
      '</a>').join('');
    document.body.appendChild(nav);
  }

  function updateBadge() {
    const n = window.Store.cartCount();
    const b = document.getElementById('cart-badge');
    if (b) { b.textContent = n; b.classList.toggle('d-none', n === 0); }
    // Globo numérico en el ícono (donde el navegador lo soporte)
    if ('setAppBadge' in navigator) {
      (n > 0 ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(() => {});
    }
  }

  // ---- Service worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  // ---- Instalación
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    document.querySelectorAll('[data-install]').forEach(el => el.classList.remove('d-none'));
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    document.querySelectorAll('[data-install]').forEach(el => el.classList.add('d-none'));
  });
  window.installApp = async function () {
    if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; }
  };
  // iPhone no dispara beforeinstallprompt: mostrar la guía manual si no está instalada
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  window.showIOSHint = isIOS && !standalone;

  document.addEventListener('DOMContentLoaded', () => {
    renderShell();
    updateBadge();
    document.querySelectorAll('[data-install-click]').forEach(b => b.addEventListener('click', window.installApp));
    document.querySelectorAll('[data-ios-hint]').forEach(el => el.classList.toggle('d-none', !window.showIOSHint));
  });
  document.addEventListener('store:change', updateBadge);
})();
