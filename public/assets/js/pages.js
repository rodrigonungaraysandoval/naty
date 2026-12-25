/* Lógica de cada pantalla, según <body data-page="...">. */
(function () {
  const cfg = window.APP_CONFIG, { fmt, esc } = window.Util, S = window.Store;
  const page = document.body.dataset.page;
  const $ = id => document.getElementById(id);
  const L = cfg.lealtad;

  function waLink(text) {
    return 'https://wa.me/' + cfg.negocio.whatsapp + '?text=' + encodeURIComponent(text);
  }

  function productCard(p, h = 3) {
    const agotado = p.estado === 'agotado', pronto = p.estado === 'proximamente';
    let accion;
    if (agotado) accion = '<span class="badge text-bg-secondary">Agotado</span>';
    else if (pronto) accion = '<span class="badge badge-soon">Próximamente</span>';
    else accion = '<button class="btn btn-primary btn-sm" data-add="' + p.id + '" type="button" aria-label="Agregar ' + esc(p.nombre) + ' al pedido"><i class="fas fa-plus" aria-hidden="true"></i></button>';
    return '<div class="col-6"><div class="card prod-card h-100' + (agotado ? ' agotado' : '') + (pronto ? ' proximamente' : '') + '">' +
      '<div class="prod-thumb c' + (p.categoria_id % 5) + '"><i class="fas ' + esc(p.icono) + '" aria-hidden="true"></i></div>' +
      '<div class="card-body d-flex flex-column p-3">' +
      '<h' + h + ' class="h6 mb-1">' + esc(p.nombre) + '</h' + h + '>' +
      '<p class="small text-muted flex-grow-1 mb-2">' + esc(p.descripcion) + '</p>' +
      '<div class="d-flex justify-content-between align-items-center"><strong>' + fmt(p.precio) + (p.precio_provisional ? '*' : '') + '</strong>' + accion +
      '</div></div></div></div>';
  }

  function bindAdd(container, productos) {
    container.addEventListener('click', e => {
      const btn = e.target.closest('[data-add]');
      if (!btn) return;
      const p = productos.find(x => x.id === Number(btn.dataset.add));
      if (p) { S.add(p); btn.classList.replace('btn-primary', 'btn-success'); setTimeout(() => btn.classList.replace('btn-success', 'btn-primary'), 600); }
    });
  }

  const reglaTexto = 'Regístrate y te regalamos 1 sello; por cada compra de ' + fmt(L.compraMinima) + ' o más, otro sello. Con ' +
    L.sellosParaRecompensa + ' sellos: ' + L.recompensa + '.';

  const views = {
    async inicio() {
      $('wa-contacto').href = waLink('Hola, quisiera más información de Manj-AR.');
      $('regla-lealtad').textContent = reglaTexto;
      $('lugar').textContent = cfg.negocio.lugar;
      const ig = $('instagram');
      if (cfg.negocio.instagram) { ig.innerHTML = '<a href="' + esc(cfg.negocio.instagram) + '" target="_blank" rel="noopener">Síguenos en Instagram</a>'; }
      else ig.textContent = 'Muy pronto abriremos nuestro Instagram, con QR en el puesto para ver el menú, los procesos y las promociones.';
      try {
        const { productos } = await window.Api.catalogo();
        const top = productos.filter(p => p.estado === 'activo').slice(0, 4);
        $('destacados').innerHTML = top.map(p => productCard(p)).join('');
        bindAdd($('destacados'), productos);
      } catch (e) {
        $('destacados').innerHTML = '<p class="text-muted">No se pudo cargar el menú.</p>';
      }
    },

    async catalogo() {
      let data;
      try { data = await window.Api.catalogo(); }
      catch (e) { $('lista').innerHTML = '<p class="text-muted">No se pudo cargar el menú.</p>'; return; }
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
        const cart = S.cart();
        $('items').innerHTML = cart.length ? '<ul class="list-group">' + cart.map(i =>
          '<li class="list-group-item d-flex align-items-center gap-2"><div class="flex-grow-1"><div class="fw-bold">' + esc(i.nombre) +
          '</div><small class="text-muted">' + fmt(i.precio) + '</small></div>' +
          '<div class="btn-group btn-group-sm" role="group" aria-label="Cantidad de ' + esc(i.nombre) + '">' +
          '<button class="btn btn-outline-primary" data-q="' + i.id + '" data-d="-1" type="button" aria-label="Quitar uno"><i class="fas fa-minus" aria-hidden="true"></i></button>' +
          '<span class="btn btn-light disabled">' + i.qty + '</span>' +
          '<button class="btn btn-outline-primary" data-q="' + i.id + '" data-d="1" type="button" aria-label="Agregar uno"><i class="fas fa-plus" aria-hidden="true"></i></button></div></li>').join('') + '</ul>'
          : '<p class="text-muted">Tu pedido está vacío. <a href="catalogo.html">Ver el menú</a></p>';
        $('resumen').classList.toggle('d-none', !cart.length);
        const total = S.cartTotal();
        $('total').textContent = fmt(total);
        $('sello-aviso').textContent = total >= L.compraMinima
          ? (S.profile() ? 'Esta compra suma 1 sello en tu tarjeta.' : 'Esta compra suma 1 sello si te registras con el QR del puesto.')
          : 'Con ' + fmt(L.compraMinima) + ' o más ganas 1 sello (te faltan ' + fmt(L.compraMinima - total) + ').';
        const orders = S.orders();
        $('hist-title').classList.toggle('d-none', !orders.length);
        $('historial').innerHTML = orders.map(o =>
          '<li class="list-group-item d-flex justify-content-between"><span>#' + esc(o.folio) + ' · ' + esc(o.fecha) +
          '</span><span><span class="badge text-bg-warning me-2">Pendiente</span>' + fmt(o.total) + '</span></li>').join('');
      }
      $('items').addEventListener('click', e => {
        const b = e.target.closest('[data-q]'); if (!b) return;
        const id = Number(b.dataset.q), item = S.cart().find(i => i.id === id);
        if (item) S.setQty(id, item.qty + Number(b.dataset.d));
      });
      const pf = S.profile(); if (pf) $('nombre').value = pf.nombre;
      $('confirmar').addEventListener('click', () => {
        const cart = S.cart();
        if (!cart.length) return;
        const nombre = $('nombre').value.trim();
        if (!nombre) { $('nombre').focus(); $('nombre').classList.add('is-invalid'); return; }
        $('nombre').classList.remove('is-invalid');
        const total = S.cartTotal();
        const folio = String(Date.now()).slice(-6);
        const lineas = cart.map(i => '• ' + i.qty + ' × ' + i.nombre + ' — ' + fmt(i.qty * i.precio));
        const nota = $('nota').value.trim();
        const texto = ['Hola, soy ' + nombre + '. Mi pedido #' + folio + ':', ...lineas, 'Total: ' + fmt(total)]
          .concat(nota ? ['Nota: ' + nota] : []).join('\n');
        S.addOrder({ folio, total, fecha: new Date().toLocaleDateString('es-MX') });
        S.clearCart();
        window.open(waLink(texto), '_blank', 'noopener');
      });
      document.addEventListener('store:change', draw);
      draw();
    },

    registro() {
      const form = $('form-registro'), msg = $('registro-msg');
      if (S.profile()) { msg.className = 'alert alert-info'; msg.textContent = 'Ya tienes tu tarjeta en este dispositivo. Puedes verla o registrarte de nuevo para actualizar tus datos.'; }
      form.addEventListener('submit', e => {
        e.preventDefault();
        const nombre = $('nombre').value.trim(), correo = $('correo').value.trim(), cumple = $('cumple').value;
        const errores = [];
        if (nombre.length < 2) errores.push('Escribe tu nombre.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) errores.push('Escribe un correo válido.');
        if (!$('acepto').checked) errores.push('Necesitamos que aceptes el aviso de privacidad.');
        if (errores.length) { msg.className = 'alert alert-danger'; msg.innerHTML = errores.map(esc).join('<br>'); return; }
        const primera = !S.profile();
        S.register({ nombre, correo, cumple });
        if (primera) for (let i = 0; i < L.sellosDeBienvenida; i++) S.addStamp();
        location.href = 'tarjeta.html?bienvenida=' + (primera ? '1' : '0');
      });
    },

    tarjeta() {
      const meta = L.sellosParaRecompensa, pf = S.profile();
      $('registro-cta').classList.toggle('d-none', !!pf);
      $('tarjeta-datos').classList.toggle('d-none', !pf);
      $('saludo').textContent = pf ? 'Hola, ' + pf.nombre.split(' ')[0] : 'Mi tarjeta de lealtad';
      $('regla').textContent = reglaTexto;
      if (new URLSearchParams(location.search).get('bienvenida') === '1') {
        $('bienvenida').classList.remove('d-none');
        $('bienvenida').textContent = '¡Bienvenido/a! Ya tienes tu primer sello de regalo.';
      }
      if (pf && pf.cumple) {
        const [, m, d] = pf.cumple.split('-');
        $('cumple-info').textContent = 'Tu cumpleaños: ' + Number(d) + '/' + Number(m) + '. Ese día pasa al puesto y recibe un detalle de nuestra parte.';
      }
      function draw() {
        const n = S.stamps(), on = Math.min(n, meta);
        $('sellos').innerHTML = Array.from({ length: meta }, (_, i) => {
          const last = i === meta - 1, lit = i < on;
          return '<div class="stamp' + (last ? ' gift' : '') + (lit ? ' on' : '') + '"><i class="fas ' + (last ? 'fa-gift' : 'fa-leaf') + '" aria-hidden="true"></i></div>';
        }).join('');
        $('sellos').setAttribute('aria-label', on + ' de ' + meta + ' sellos');
        $('mensaje').textContent = n >= meta ? '¡Felicidades! Ganaste tu recompensa: ' + L.recompensa + '.' : 'Llevas ' + n + ' de ' + meta + ' sellos.';
      }
      if (pf) {
        const qr = qrcode(0, 'M');
        qr.addData(S.qrPayload());
        qr.make();
        $('qr').innerHTML = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true, alt: 'Código QR de tu tarjeta de lealtad', title: 'Mi código QR' });
        $('cliente-id').textContent = S.clientId();
      }
      $('reiniciar').addEventListener('click', () => { S.resetDemo(); location.href = 'tarjeta.html'; });
      document.addEventListener('store:change', draw);
      draw();
    },

    escanear() {
      const meta = L.sellosParaRecompensa;
      const box = $('resultado'), visor = $('visor');
      let cliente = null;
      const say = (cls, txt) => { box.className = 'alert alert-' + cls + ' mt-3'; box.textContent = txt; };

      function drawCorte() {
        const ventas = S.salesToday(), total = ventas.reduce((t, v) => t + v.monto, 0);
        $('corte-n').textContent = ventas.length;
        $('corte-total').textContent = fmt(total);
        $('corte-lista').innerHTML = ventas.map(v => '<li><span>' + esc(v.hora) + ' · ' + esc(v.cliente) + (v.sello ? ' <i class="fas fa-leaf text-success" aria-label="con sello"></i>' : '') +
          '</span><strong>' + fmt(v.monto) + '</strong></li>').join('');
        const ef = $('efectivo').value;
        if (ef === '') { $('corte-resultado').className = 'd-none'; return; }
        const diff = Number(ef) - total, r = $('corte-resultado');
        if (Math.abs(diff) < 0.005) { r.className = 'alert alert-success mt-2 mb-0'; r.textContent = 'Cuadra: la caja coincide con lo registrado.'; }
        else if (diff > 0) { r.className = 'alert alert-warning mt-2 mb-0'; r.textContent = 'Sobran ' + fmt(diff) + ' en caja respecto a lo registrado. ¿Falta registrar alguna compra?'; }
        else { r.className = 'alert alert-danger mt-2 mb-0'; r.textContent = 'Faltan ' + fmt(-diff) + ' en caja respecto a lo registrado.'; }
      }
      function drawCliente() {
        if (!cliente) return;
        const n = S.stamps();
        $('cliente-info').innerHTML = '<strong>' + esc(cliente.nombre) + '</strong> · ' + esc(S.clientId()) + '<br>Sellos: ' + Math.min(n, meta) + ' de ' + meta;
        $('cumple-aviso').classList.toggle('d-none', !S.birthdayToday());
        const gana = n >= meta;
        $('canje-panel').classList.toggle('d-none', !gana);
        $('compra-panel').classList.toggle('d-none', gana);
      }

      $('escanear').addEventListener('click', () => {
        const btn = $('escanear'); btn.disabled = true; visor.classList.add('scanning');
        say('info', 'Leyendo código…');
        setTimeout(() => {
          visor.classList.remove('scanning'); btn.disabled = false;
          cliente = S.profile();
          if (!cliente) { $('cliente-panel').classList.add('d-none'); say('warning', 'No hay ningún cliente registrado en este dispositivo. Regístrate primero en la pantalla de registro.'); return; }
          box.className = 'd-none';
          $('cliente-panel').classList.remove('d-none');
          drawCliente();
        }, 1200);
      });

      $('registrar').addEventListener('click', () => {
        const monto = Number($('monto').value);
        if (!(monto > 0)) { $('monto').classList.add('is-invalid'); $('monto').focus(); return; }
        $('monto').classList.remove('is-invalid');
        const sello = monto >= L.compraMinima;
        S.addSale(monto, sello);
        if (sello) S.addStamp();
        $('monto').value = '';
        say(sello ? 'success' : 'info', sello
          ? 'Compra de ' + fmt(monto) + ' registrada. Sello agregado: ' + Math.min(S.stamps(), meta) + ' de ' + meta + '.'
          : 'Compra de ' + fmt(monto) + ' registrada. No suma sello (mínimo ' + fmt(L.compraMinima) + ').');
        drawCliente(); drawCorte();
      });

      function canjear(tipo, texto) { S.redeem(tipo); say('success', 'Recompensa canjeada (' + texto + '). La tarjeta vuelve a empezar.'); drawCliente(); }
      $('canje-producto').addEventListener('click', () => canjear('producto', 'producto gratis'));
      $('canje-descuento').addEventListener('click', () => canjear('descuento50', '50 % en la siguiente compra'));
      $('efectivo').addEventListener('input', drawCorte);
      $('borrar-ventas').addEventListener('click', () => { S.clearSales(); drawCorte(); });
      document.addEventListener('store:change', drawCorte);
      drawCorte();
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-close-toast]').forEach(b => b.addEventListener('click', () => b.closest('.install-toast').classList.add('d-none')));
    if (views[page]) views[page]();
  });
})();
