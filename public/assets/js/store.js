/* Estado local del prototipo: carrito, pedidos, perfil del cliente, sellos, ventas y canjes (localStorage).
   Datos de PRUEBA: en la Fase 0 no se envía ni recolecta nada real. */
(function () {
  const K = { cart: 'naty_carrito', orders: 'naty_pedidos', stamps: 'naty_sellos', client: 'naty_cliente_demo',
    profile: 'naty_perfil', sales: 'naty_ventas', redeems: 'naty_canjes' };

  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch (e) { return fallback; }
  }
  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    document.dispatchEvent(new CustomEvent('store:change'));
  }
  const today = () => new Date().toLocaleDateString('sv-SE');   // AAAA-MM-DD en hora local

  const Store = {
    cart: () => read(K.cart, []),
    cartCount: () => Store.cart().reduce((n, i) => n + i.qty, 0),
    cartTotal: () => Store.cart().reduce((t, i) => t + i.qty * i.precio, 0),
    add(p) {
      const cart = Store.cart();
      const item = cart.find(i => i.id === p.id);
      if (item) item.qty += 1;
      else cart.push({ id: p.id, nombre: p.nombre, precio: p.precio, qty: 1 });
      write(K.cart, cart);
    },
    setQty(id, qty) {
      let cart = Store.cart();
      cart = qty <= 0 ? cart.filter(i => i.id !== id) : cart.map(i => i.id === id ? { ...i, qty } : i);
      write(K.cart, cart);
    },
    clearCart: () => write(K.cart, []),

    orders: () => read(K.orders, []),
    addOrder(order) {
      const orders = Store.orders();
      orders.unshift(order);
      write(K.orders, orders.slice(0, 20));
    },

    // Código de cliente DE DEMOSTRACIÓN (aleatorio, solo en este dispositivo)
    clientId() {
      let id = localStorage.getItem(K.client);
      if (!id) {
        const n = crypto.getRandomValues(new Uint32Array(1))[0] % 10000;
        id = 'DEMO-' + String(n).padStart(4, '0');
        localStorage.setItem(K.client, id);
      }
      return id;
    },
    qrPayload: () => 'naty:sello:' + Store.clientId(),

    // Perfil: lo que el cliente captura al registrarse con el QR del puesto
    profile: () => read(K.profile, null),
    register(p) {
      write(K.profile, { nombre: p.nombre, correo: p.correo, cumple: p.cumple || '', consentimiento: new Date().toISOString() });
    },

    stamps: () => read(K.stamps, 0),
    addStamp() { write(K.stamps, Store.stamps() + 1); },
    resetStamps: () => write(K.stamps, 0),

    // Ventas registradas por Naty (para el corte del día)
    sales: () => read(K.sales, []),
    salesToday: () => Store.sales().filter(s => s.fecha === today()),
    addSale(monto, sello) {
      const sales = Store.sales(), pf = Store.profile();
      sales.push({ id: Date.now(), fecha: today(), hora: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
        cliente: pf ? pf.nombre : Store.clientId(), monto, sello });
      write(K.sales, sales);
    },
    clearSales: () => write(K.sales, []),

    redeems: () => read(K.redeems, []),
    redeem(tipo) {
      const r = Store.redeems(); r.push({ fecha: today(), tipo });
      localStorage.setItem(K.redeems, JSON.stringify(r));
      write(K.stamps, 0);
    },

    // ¿Hoy es el cumpleaños del cliente? (compara mes y día)
    birthdayToday() {
      const pf = Store.profile();
      return !!(pf && pf.cumple && pf.cumple.slice(5) === today().slice(5));
    },

    resetDemo() { Object.values(K).forEach(k => localStorage.removeItem(k)); document.dispatchEvent(new CustomEvent('store:change')); },
    today
  };

  window.Store = Store;
})();
