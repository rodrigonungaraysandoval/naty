/* Prueba de navegador del prototipo (Fase 0) con Playwright del dev-toolkit.
   Uso:  node tests/e2e/prototipo-fase0.js [URL_BASE]
   URL_BASE por defecto: http://127.0.0.1:8765/public/  (servir la raíz del repo: python -m http.server 8765)
   Ejemplo contra el sitio publicado: node tests/e2e/prototipo-fase0.js https://rodrigonungaraysandoval.github.io/naty/ */
const h = require((process.env.DEV_TOOLKIT || 'D:/Desarrollo/dev-toolkit') + '/playwright/helpers');
const B = process.argv[2] || 'http://127.0.0.1:8765/public/';
let fails = 0;
const ok = (c, m) => { if (!c) fails++; console.log((c ? 'OK   ' : 'FAIL ') + m); };

(async () => {
  const browser = await h.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'allow' });
  const page = await ctx.newPage();
  const problems = []; h.collectProblems(page, (k, d) => problems.push(k + ' ' + d));
  const count = sel => page.locator(sel).count();
  const txt = sel => page.textContent(sel);

  // ---- Inicio, marca y PWA
  await page.goto(B + 'index.html');
  await page.waitForSelector('#destacados .prod-card');
  ok((await count('.hero img[alt="Manj-AR"]')) === 1, 'inicio: logotipo en la portada');
  ok((await count('#app-header img[alt="Manj-AR"]')) === 1, 'inicio: logotipo en el encabezado');
  ok((await count('#destacados .prod-card')) === 4, 'inicio: 4 productos destacados (solo activos)');
  ok(/Pasillo emprendedor/.test(await txt('#lugar')), 'inicio: lugar del puesto');
  ok(/Muy pronto/.test(await txt('#instagram')), 'inicio: Instagram "muy pronto" mientras no exista la URL');
  ok(/524731716071/.test(await page.getAttribute('#wa-contacto', 'href')), 'inicio: WhatsApp de Naty');
  const mf = await (await page.request.get(B + 'manifest.json')).json();
  ok(mf.name === 'Manj-AR', 'manifest: nombre Manj-AR');
  for (const i of mf.icons) ok((await page.request.get(B + i.src)).ok(), 'ícono ' + i.src);
  await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForTimeout(800);
  ok(await page.evaluate(async () => (await caches.keys()).length >= 2), 'service worker instaló cachés');

  // ---- Menú
  await page.goto(B + 'catalogo.html'); await page.waitForSelector('#lista .prod-card');
  ok((await count('#lista .prod-card')) === 8, 'menú: 8 productos');
  await page.click('[data-cat="3"]');
  ok((await count('#lista .prod-card')) === 2 && (await count('#lista [data-add]')) === 0 && (await count('#lista .badge-soon')) === 2, 'bebidas: 2, "Próximamente" y sin botón de agregar');
  await page.click('[data-cat="1"]');
  ok((await count('#lista .prod-card')) === 3, 'ensaladas: 3');
  await page.click('[data-cat="0"]'); await page.fill('#buscar', 'celofán');
  ok((await count('#lista .prod-card')) === 1, 'búsqueda "celofán" (sin importar acentos) = galletas');
  await page.fill('#buscar', 'zzz'); ok(await page.isVisible('#vacio'), 'búsqueda sin resultados');
  await page.fill('#buscar', ''); await page.click('[data-cat="1"]'); await page.click('#lista [data-add]');
  ok((await txt('#cart-badge')) === '1', 'agregar ensalada: globo del carrito = 1');
  ok(!(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)), 'menú sin scroll horizontal');

  // ---- Pedido
  await page.goto(B + 'carrito.html');
  ok(/te registras/.test(await txt('#sello-aviso')) || /suma 1 sello/.test(await txt('#sello-aviso')), 'pedido: aviso de sello (≥ $50)');
  await page.click('#confirmar'); ok((await count('#nombre.is-invalid')) === 1, 'pedido: exige nombre');
  await page.fill('#nombre', 'Prueba');
  const [pop] = await Promise.all([ctx.waitForEvent('page'), page.click('#confirmar')]);
  ok(/wa\.me\/524731716071\?text=/.test(pop.url()) || pop.url().includes('whatsapp'), 'pedido: abre WhatsApp de Naty'); await pop.close();

  // ---- Registro (validaciones y alta)
  await page.goto(B + 'registro.html');
  await page.click('button[type=submit]');
  ok(/nombre/i.test(await txt('#registro-msg')) && /correo/i.test(await txt('#registro-msg')) && /privacidad/.test(await txt('#registro-msg')), 'registro: valida nombre, correo y consentimiento');
  await page.fill('#nombre', 'Ana Prueba'); await page.fill('#correo', 'no-es-correo'); await page.check('#acepto'); await page.click('button[type=submit]');
  ok(/correo válido/.test(await txt('#registro-msg')), 'registro: rechaza un correo inválido');
  const hoy = new Date().toLocaleDateString('sv-SE');
  await page.fill('#correo', 'ana@example.com'); await page.fill('#cumple', '2000' + hoy.slice(4));
  await page.click('button[type=submit]'); await page.waitForURL(/tarjeta\.html/);

  // ---- Tarjeta
  await page.waitForSelector('#qr svg');
  ok(/primer sello/.test(await txt('#bienvenida')), 'tarjeta: bienvenida');
  ok((await count('.stamp.on')) === 1, 'tarjeta: 1 sello de bienvenida');
  ok((await count('.stamp')) === 8 && (await count('.stamp.gift')) === 1, 'tarjeta: 8 casillas, la última es el regalo');
  ok(/Hola, Ana/.test(await txt('#saludo')), 'tarjeta: saludo con el nombre');
  const id = await txt('#cliente-id'); ok(/^DEMO-\d{4}$/.test(id), 'tarjeta: código de cliente ' + id);
  await page.evaluate(() => { document.querySelector('.bottom-nav').style.display = 'none'; });   // la barra fija tapa el QR en la captura
  await page.locator('#qr').screenshot({ path: (process.env.SP || '.') + '/qr-prueba.png' });
  await page.evaluate(() => { document.querySelector('.bottom-nav').style.display = ''; });
  ok(/cumpleaños/.test(await txt('#cumple-info')), 'tarjeta: muestra el cumpleaños');
  ok(!(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)), 'tarjeta sin scroll horizontal');

  // ---- Vista de Naty: compras, sellos, canje y corte del día
  await page.click('a[href="escanear.html"]'); await page.waitForSelector('#escanear');
  await page.click('#escanear'); await page.waitForSelector('#cliente-panel:not(.d-none)', { timeout: 4000 });
  ok(/Ana Prueba/.test(await txt('#cliente-info')) && /1 de 8/.test(await txt('#cliente-info')), 'escaneo: identifica al cliente con 1/8');
  ok(await page.isVisible('#cumple-aviso'), 'escaneo: aviso de cumpleaños (hoy)');
  await page.fill('#monto', '30'); await page.click('#registrar');
  ok(/No suma sello/.test(await txt('#resultado')) && /1 de 8/.test(await txt('#cliente-info')), 'compra de $30: no suma sello');
  await page.fill('#monto', '60'); await page.click('#registrar');
  ok(/2 de 8/.test(await txt('#cliente-info')), 'compra de $60: suma sello (2/8)');
  await page.click('#registrar'); ok((await count('#monto.is-invalid')) === 1, 'compra sin monto: se rechaza');
  ok((await txt('#corte-n')) === '2' && /90\.00/.test(await txt('#corte-total')), 'corte: 2 compras, $90.00');
  await page.fill('#efectivo', '90'); ok(/Cuadra/.test(await txt('#corte-resultado')), 'corte: caja cuadra');
  await page.fill('#efectivo', '100'); ok(/Sobran/.test(await txt('#corte-resultado')), 'corte: sobrante');
  await page.fill('#efectivo', '80'); ok(/Faltan/.test(await txt('#corte-resultado')), 'corte: faltante');
  for (let i = 0; i < 6; i++) { await page.fill('#monto', '50'); await page.click('#registrar'); }
  ok(await page.isVisible('#canje-panel') && !(await page.isVisible('#compra-panel')), '8 sellos: ofrece canje y oculta el registro de compra');
  await page.click('#canje-descuento');
  ok(/canjeada/.test(await txt('#resultado')) && /0 de 8/.test(await txt('#cliente-info')), 'canje: tarjeta reinicia en 0');
  await page.goto(B + 'tarjeta.html'); ok((await count('.stamp.on')) === 0, 'tarjeta: sin sellos tras el canje');

  // ---- Sin conexión
  const online = problems.slice(); ok(online.length === 0, 'EN LÍNEA sin errores de consola/red' + (online.length ? ': ' + online.join(' | ') : ''));
  await ctx.setOffline(true); problems.length = 0;
  await page.goto(B + 'catalogo.html'); await page.waitForSelector('#lista .prod-card');
  ok((await count('#lista .prod-card')) === 8, 'SIN CONEXIÓN: el menú se ve');
  await page.goto(B + 'tarjeta.html'); await page.waitForSelector('#sellos .stamp');
  ok(true, 'SIN CONEXIÓN: la tarjeta se ve');
  ok(problems.length === 0, 'SIN CONEXIÓN sin errores' + (problems.length ? ': ' + problems.join(' | ') : ''));
  await ctx.setOffline(false);
  await browser.close();
  console.log(fails ? `\n${fails} comprobación(es) fallaron` : '\nTodo OK'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
