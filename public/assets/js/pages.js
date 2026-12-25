/* Lógica de cada pantalla, según <body data-page="...">. */
(function () {
  const cfg = window.APP_CONFIG, { fmt, esc } = window.Util;
  const page = document.body.dataset.page;
  const $ = id => document.getElementById(id);

  function waLink(text) {
    return 'https://wa.me/' + cfg.negocio.whatsapp + '?text=' + encodeURIComponent(text);
  }

  function productCard(p, h = 3) {
    const agotado = p.estado === 'agotado';
    return '<div class="col-6"><div class="card prod-card h-100' + (agotado ? ' agotado' : '') + '">' +
      '<div class="prod-thumb"><i class="fas ' + esc(p.icono) + '" aria-hidden="true"></i></div>' +
      '<div class="card-body d-flex flex-column p-3">' +
      '<h' + h + ' class="h6 mb-1">' + esc(p.nombre) + '</h' + h + '>' +
      '<p class="small text-muted flex-grow-1 mb-2">' + esc(p.descripcion) + '</p>' +
      '<div class="d-flex justify-content-between align-items-center"><strong>' + fmt(p.precio) + '</strong>' +
      (agotado ? '<span class="badge text-bg-secondary">Agotado</span>' :
        '<button class="btn btn-primary btn-sm" data-add="' + p.id + '" type="button" aria-label="Agregar ' + esc(p.nombre) + ' al carrito"><i class="fas fa-plus" aria-hidden="true"></i></button>') +
      '</div></div></div></div>';
  }

  function bindAdd(container, productos) {
    container.addEventListener('click', e => {
      const btn = e.target.closest('[data-add]');
      if (!btn) return;
      const p = productos.find(x => x.id === Number(btn.dataset.add));
      if (p) { window.Store.add(p); btn.classList.replace('btn-primary', 'btn-success'); setTimeout(() => btn.classList.replace('btn-success', 'btn-primary'), 600); }
    });
  }

  const views = {
    async inicio() {
      $('hero-title').textContent = cfg.negocio.nombre;
      $('hero-sub').textContent = cfg.negocio.eslogan;
      $('wa-contacto').href = waLink('Hola, quisiera más información.');
      try {
        const { productos } = await window.Api.catalogo();
        const top = productos.filter(p => p.estado === 'activo').slice(0, 4);
        $('destacados').innerHTML = top.map(productCard).join('');
        bindAdd($('destacados'), productos);
      } catch (e) {
        $('destacados').innerHTML = '<p class="text-muted">No se pudo cargar el catálogo.</p>';
      }
    },

    async catalogo() {
      let data;
      try { data = await window.Api.catalogo(); }
      catch (e) { $('lista').innerHTML = '<p class="text-muted">No se pudo cargar el catálogo.</p>'; return; }
      if (!navigator.onLine) $('estado-offline').classList.remove('d-none');
      const { categorias, productos } = data;
      let cat = 0, q = '';
      const chips = [{ id: 0, nombre: 'Todo' }, ...categorias];
      $('chips').innerHTML = chips.map(c =>
        '<button type="button" class="btn btn-sm me-1 ' + (c.id === 0 ? 'btn-primary' : 'btn-outline-primary') + '" data-cat="' + c.id + '">' + esc(c.nombre) + '</button>').join('');
      function draw() {
        const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        const list = productos.filter(p => (!cat || p.categoria_id === cat) &&
          (!q || norm(p.nombre + ' ' + p.descripcion).includes(norm(q))));
        $('lista').innerHTML = list.map(p => productCard(p, 2)).join('');
        $('vacio').classList.toggle('d-none', list.length > 0);
      }
      $('chips').addEventListener('click', e => {
        const b = e.target.closest('[data-cat]'); if (!b) return;
        cat = Number(b.dataset.cat);
        $('chips').querySelectorAll('button').forEach(x => {
          const on = x === b;
          x.classList.toggle('btn-primary', on); x.classList.toggle('btn-outline-primary', !on);
        });
        draw();
      });
      $('buscar').addEventListener('input', e => { q = e.target.value.trim(); draw(); });
      bindAdd($('lista'), productos);
      draw();
    },

    carrito() {
      function draw() {
        const cart = window.Store.cart();
        $('items').innerHTML = cart.length ? '<ul class="list-group">' + cart.map(i =>
          '<li class="list-group-item d-flex align-items-center gap-2"><div class="flex-grow-1"><div class="fw-semibold">' + esc(i.nombre) +
          '</div><small class="text-muted">' + fmt(i.precio) + '</small></div>' +
          '<div class="btn-group btn-group-sm" role="group" aria-label="Cantidad de ' + esc(i.nombre) + '">' +
          '<button class="btn btn-outline-primary" data-q="' + i.id + '" data-d="-1" type="button" aria-label="Quitar uno"><i class="fas fa-minus" aria-hidden="true"></i></button>' +
          '<span class="btn btn-light disabled">' + i.qty + '</span>' +
          '<button class="btn btn-outline-primary" data-q="' + i.id + '" data-d="1" type="button" aria-label="Agregar uno"><i class="fas fa-plus" aria-hidden="true"></i></button></div></li>').join('') + '</ul>'
          : '<p class="text-muted">Tu carrito está vacío. <a href="catalogo.html">Ver catálogo</a></p>';
        $('resumen').classList.toggle('d-none', !cart.length);
        $('total').textContent = fmt(window.Store.cartTotal());
        const orders = window.Store.orders();
        $('hist-title').classList.toggle('d-none', !orders.length);
        $('historial').innerHTML = orders.map(o =>
          '<li class="list-group-item d-flex justify-content-between"><span>#' + esc(o.folio) + ' · ' + esc(o.fecha) +
          '</span><span><span class="badge text-bg-warning me-2">Pendiente</span>' + fmt(o.total) + '</span></li>').join('');
      }
      $('items').addEventListener('click', e => {
        const b = e.target.closest('[data-q]'); if (!b) return;
        const id = Number(b.dataset.q), item = window.Store.cart().find(i => i.id === id);
        if (item) window.Store.setQty(id, item.qty + Number(b.dataset.d));
      });
      $('confirmar').addEventListener('click', () => {
        const cart = window.Store.cart();
        if (!cart.length) return;
        const nombre = $('nombre').value.trim();
        if (!nombre) { $('nombre').focus(); $('nombre').classList.add('is-invalid'); return; }
        $('nombre').classList.remove('is-invalid');
        const total = window.Store.cartTotal();
        const folio = String(Date.now()).slice(-6);
        const lineas = cart.map(i => '• ' + i.qty + ' × ' + i.nombre + ' — ' + fmt(i.qty * i.precio));
        const nota = $('nota').value.trim();
        const texto = ['Hola, soy ' + nombre + '. Mi pedido #' + folio + ':', ...lineas, 'Total: ' + fmt(total)]
          .concat(nota ? ['Nota: ' + nota] : []).join('\n');
        window.Store.addOrder({ folio, total, fecha: new Date().toLocaleDateString('es-MX') });
        window.Store.clearCart();
        window.open(waLink(texto), '_blank', 'noopener');
      });
      document.addEventListener('store:change', draw);
      draw();
    },

    escanear() {
      const meta = cfg.lealtad.sellosParaRecompensa;
      const box = $('resultado'), btn = $('escanear'), visor = $('visor');
      btn.addEventListener('click', () => {
        btn.disabled = true;
        visor.classList.add('scanning');
        box.className = 'alert alert-info mt-3';
        box.textContent = 'Leyendo código…';
        setTimeout(() => {
          visor.classList.remove('scanning');
          const payload = window.Store.qrPayload();           // lo que contiene el QR
          const id = payload.split(':')[2];
          if (window.Store.stamps() >= meta) {
            box.className = 'alert alert-warning mt-3';
            box.textContent = 'Cliente ' + id + ': la tarjeta ya está completa. Falta canjear la recompensa.';
          } else {
            window.Store.addStamp();
            const n = window.Store.stamps();
            box.className = 'alert alert-success mt-3';
            box.textContent = 'Sello registrado a ' + id + ': ' + n + ' de ' + meta + (n >= meta ? '. ¡Ganó su recompensa!' : '.');
          }
          btn.disabled = false;
        }, 1200);
      });
    },

    tarjeta() {
      const meta = cfg.lealtad.sellosParaRecompensa;
      function draw() {
        const n = window.Store.stamps(), on = Math.min(n, meta);
        $('meta').textContent = 'Junta ' + meta + ' sellos y recibe: ' + cfg.lealtad.recompensa + '.';
        $('sellos').innerHTML = Array.from({ length: meta }, (_, i) =>
          '<div class="stamp' + (i < on ? ' on' : '') + '"><i class="fas ' + (i < on ? 'fa-heart' : 'fa-circle') + '" aria-hidden="true"></i></div>').join('');
        $('sellos').setAttribute('aria-label', on + ' de ' + meta + ' sellos');
        $('mensaje').textContent = n >= meta ? '¡Felicidades! Ya ganaste tu recompensa 🎉' : 'Te faltan ' + (meta - n) + ' sellos.';
        $('sellar').disabled = n >= meta;
      }
      // QR de muestra con el código de cliente de demostración
      const qr = qrcode(0, 'M');
      qr.addData(window.Store.qrPayload());
      qr.make();
      $('qr').innerHTML = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true, alt: 'Código QR de tu tarjeta de lealtad', title: 'Mi código QR' });
      $('cliente-id').textContent = window.Store.clientId();
      $('sellar').addEventListener('click', () => window.Store.addStamp());
      $('reiniciar').addEventListener('click', () => window.Store.resetStamps());
      document.addEventListener('store:change', draw);
      draw();
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-close-toast]').forEach(b => b.addEventListener('click', () => b.closest('.install-toast').classList.add('d-none')));
    if (views[page]) views[page]();
  });
})();
