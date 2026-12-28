# Bitácora de trabajo — manjar (PWA para negocio emprendedor)

> Documento acumulativo: cada sesión se agrega como entrada nueva, nunca se borra el contenido de
> sesiones anteriores. Solo la sección "Estado general" se actualiza en cada cierre relevante.

## Estado general
- **Preparación del proyecto:** documentación base lista (2026-12-25). Aún no hay código. Repositorio Git inicializado (ramas `main` y `develop`, sin remoto).
- Fase 0 — Prototipo estático: **CONSTRUIDO, EN VALIDACIÓN** (2026-12-25), fusionado en `develop`. Con datos provisionales. Publicación en GitHub Pages por `.github/workflows/pages.yml` (desde `main` y `develop`; remoto `rodrigonungaraysandoval/naty`). **Publicado y verificado el 2026-12-25 en https://rodrigonungaraysandoval.github.io/naty/** (la prueba de navegador pasó también en el sitio real, con HTTPS, subcarpeta y modo sin conexión). El entorno `github-pages` solo permite desplegar desde `develop`: al fusionar a `main`, agregar también `main` en Settings → Environments. **Identidad Manj-AR (2026-12-25):** Naty compartió su logo (`docs/Manj-AR.jpeg`). Se generó `docs/identidad-visual.md` (paleta extraída del logo, tipografía Josefin Sans + Cormorant Garamond italic locales, contraste WCAG AA) y se aplicó al prototipo: logotipo, ícono de la app (la M), colores, fuentes, productos de ejemplo de comida y lema. Pendiente: logo en vector/transparente y confirmar giro. **Hallazgo en celular real (2026-12-25):** en un Android que ya había visitado el prototipo, la tarjeta mostró el QR vacío en la primera carga (HTML nuevo + JS viejo del caché del service worker; se arreglaba a la segunda carga). Reproducido en Playwright y corregido: el SW (v5) sirve el código de la app red primero con caché de respaldo y 4 s de tope; confirmado con la misma prueba. Patrón agregado a `patrones.md`. **QR simulado (2026-12-25):** la tarjeta muestra un QR de muestra (`naty:sello:DEMO-NNNN`, verificado con un decodificador externo) y `escanear.html` simula el escaneo de Naty y suma el sello; sin cámara ni datos reales. La versión real es de la Fase 5. **Lighthouse móvil (2026-12-25, sitio publicado, tras ajustes):** SEO 100 / Accesibilidad 100 / Buenas prácticas 100 en las 4 pantallas; Rendimiento 90 (inicio), 90 (catálogo), 94 (carrito), 99 (tarjeta) — metas del Concepto (Rend. ≥ 85, Acces. ≥ 90) cumplidas. La primera medición dio Rend. 82 en el inicio (CLS 0,25 por encabezado inyectado por JS y aviso de instalación que empujaba el contenido) y Acces. 93/95 (contraste de tarjetas agotadas, orden de encabezados, color de enlaces); corregido. Lighthouse ya no tiene categoría PWA: la instalabilidad se verificó con la prueba de navegador (manifest, íconos, service worker, modo sin conexión), pero **falta probar la instalación en Android/iPhone reales** y que Naty lo valide.
- **Marca v2 y modelo de negocio (2026-12-25, Sesión 3):** giro **comida confirmado**; modelo de negocio incorporado (`docs/03_Modelo_de_Negocio_Manjar.md`); logotipo rediseñado por Naty, **limpiado** (isotipo reconstruido, bruma eliminada) y archivado en `brand/`; prototipo rehecho con la marca v2 (verde `#226724` / naranja `#FD663B`, Fredoka + Nunito), menú real con precios **provisionales**, registro por QR del puesto, sellos reales y corte del día. Sustituye a la identidad v1 descrita arriba. Pruebas: `tests/e2e/prototipo-fase0.js` 48/48 OK en local. **Pendiente:** Lighthouse sobre la v2, probar instalación en celulares reales, validación de Naty y sus respuestas a las preguntas abiertas.
- Fases 1–10: no iniciadas.

### Decisiones abiertas
- Giro, nombre, logo, colores y WhatsApp: **resueltos** (comida, Manj-AR, marca v2, 524731716071).
- Preguntas abiertas de `03_Modelo_de_Negocio_Manjar.md` §9: precios reales, aderezos, pedido anticipado, identificación del cliente al volver, quién registra ventas (rol colaborador), reglas del canje, URL de Instagram/dominio, horarios.
- ¿Módulo de Citas? Propuesto descartarlo (Fase 7) — confirmar con Naty.
- Dominio, hosting (compartido cPanel vs. VPS) y correo transaccional — necesarios antes de la Fase 6.
- Mecanismo de sesión de la API (JWT vs. token opaco) — Fase 2.
- Métricas de éxito del MVP (N clientes, N pedidos, % instalación).

---

## Sesión 1 — Arranque del proyecto y documentación base (2026-12-25)

### Objetivo de la sesión
Incorporar los documentos de inicio, dejar el `CLAUDE.md` adaptado a este proyecto y abrir la
bitácora.

### Cambios realizados
- `CLAUDE.md` reescrito por completo (venía de otro proyecto): objetivo, stack, estructura de
  directorios (`app/`, `public/`, `database/`…), seguridad, convenciones de API (`ok/data/error/meta`),
  endpoints iniciales, migraciones, reglas de trabajo y protocolo de inicio de sesión. Se retiró todo
  lo específico del proyecto anterior (invitaciones, pagos con pasarela, WhatsApp Business, aperturas,
  infraestructura de proveedores).
- `docs/02_Esquema_de_Trabajo_por_Fases.md` revisado contra el Concepto y actualizado: encabezado de
  documento vivo con changelog, prerrequisitos de la Fase 0, corredor de migraciones y PHPStan en la
  Fase 1, páginas legales y consentimiento en la Fase 2, auditoría global en la Fase 9, validación
  manual de Naty en el cierre de fase, backlog y checkpoints globales.
- `docs/01_Concepto_General_del_Proyecto.md`: sin cambios (se mantiene como fuente de alcance).
- `docs/plantilla-inicio-proyecto-ia.md`: queda como documento de **referencia**; su contenido ya
  está incorporado en `CLAUDE.md`.
- Creada esta bitácora.
- Repositorio Git inicializado con ramas `main` y `develop` (commit inicial `9c6af1c`) y un `.gitignore` mínimo (`.env`, `/vendor/`, `/storage/logs/`, `/storage/uploads/`). Sin remoto todavía: se creará a nombre de Naty (necesario para GitHub Pages en la Fase 0).

### Archivos modificados
`CLAUDE.md`, `docs/02_Esquema_de_Trabajo_por_Fases.md`, `docs/estado-trabajo.md` (nuevo), `.gitignore` (nuevo).

### Migraciones ejecutadas
Ninguna.

### Pruebas realizadas
No aplica (solo documentación).

### Errores/hallazgos pendientes
- El Concepto fija el formato `{ok,data,error,meta}` pero no la forma del campo `error`; el
  `CLAUDE.md` propone `{code,message,fields}`, a confirmar en la Fase 1.
- El Concepto deja abierto el mecanismo de sesión (JWT vs. token opaco).
- Restricción de planeación a tener presente: el push en iPhone solo funciona con la PWA instalada
  (iOS ≥ 16.4) y exige HTTPS en dominio real → dominio y hosting deben decidirse antes de la Fase 6.

### Decisiones técnicas (con su porqué)
- Se adopta la estructura `app/` del Concepto (no `src/` del proyecto anterior) porque el Concepto
  y el Esquema ya la usan en todos sus listados de archivos.
- Se adopta el formato de respuesta del Concepto (`ok/data/error/meta`) en lugar del anterior
  (`success/message/data`).
- La bitácora vive en `docs/estado-trabajo.md`, como indica el `CLAUDE.md`.

### Siguiente paso recomendado
Definir con Naty el giro, nombre, 3 funciones prioritarias, paleta y WhatsApp; con eso arrancar
la Fase 0 (prototipo estático) o, en paralelo, la Fase 1 (base técnica).

---

## Sesión 2 — Fase 0: prototipo estático (2026-12-25)

### Objetivo de la sesión
Construir el prototipo estático instalable para validación con Naty, con datos provisionales.

### Cambios realizados
- Rama `feature/fase0-prototipo` desde `develop`.
- Pantallas: inicio, catálogo (búsqueda y filtro por categoría), carrito (confirmación con enlace
  `wa.me`, historial simulado) y tarjeta de lealtad (8 sellos, simulación). Navegación inferior
  mobile-first, botón de instalar (Android/escritorio) y guía manual para iPhone.
- PWA: `manifest.json`, `sw.js` (precache del shell, catálogo con stale-while-revalidate, página
  `offline.html`, rutas **relativas**), íconos 192/512/maskable y `apple-touch-icon`, globo numérico
  (Badging API) con la cantidad del carrito.
- Capa `api.js` con modos `mock`/`real`; carrito, pedidos y sellos en `localStorage` (`store.js`).
- Contenido provisional centralizado en `assets/js/config.js` y `assets/data/productos.json`.

### Archivos modificados
Todo bajo `public/` (nuevo): 5 HTML, `manifest.json`, `sw.js`, `assets/{css,js,data,icons,vendor}`.

### Migraciones ejecutadas
Ninguna.

### Pruebas realizadas
- Automatizadas (Playwright del kit, Chrome, viewport 390 px, servido desde `/public/` para probar rutas
  relativas): 23 comprobaciones OK — catálogo, filtro, búsqueda, carrito, confirmación a WhatsApp,
  historial, tarjeta y recompensa, instalación del service worker, íconos del manifest, sin scroll
  horizontal, **catálogo y página de respaldo sin conexión**, y sin errores de consola/red (en línea y
  sin conexión). El único mensaje de red visto es el esperado al navegar sin conexión a una URL inexistente.
- No ejecutado todavía: Lighthouse, prueba en Android/iPhone reales, publicación en HTTPS.

### Errores/hallazgos pendientes
- El script de prueba está en el directorio temporal; se formalizará en `tests/e2e/` si se mantiene.
- Contenido genérico: el nombre "Mi Negocio", el número de WhatsApp (`5210000000000`) y la paleta son
  provisionales.

### Decisiones técnicas (con su porqué)
- Bootstrap y FontAwesome **locales** en `assets/vendor/` (no CDN): necesarios para el uso sin conexión
  y evitan una dependencia externa.
- Se mantiene el prototipo sin datos reales (términos de GitHub Pages): el carrito y los sellos viven
  solo en el dispositivo.

### Siguiente paso recomendado
1. Revisión de Naty en el prototipo (publicar en GitHub Pages o servirlo localmente en la red).
2. Correr Lighthouse y probar la instalación en Android e iPhone reales.
3. Con su retroalimentación, definir giro, nombre y paleta; ajustar y cerrar la fase.

---

## Sesión 3 — Modelo de negocio y marca v2 (2026-12-25)

### Objetivo de la sesión
Incorporar el modelo de negocio de Naty a la base de conocimiento, limpiar y encarpetar las 5 variantes del logotipo rediseñado y actualizar el prototipo.

### Cambios realizados
- Rama `feature/marca-v2-modelo-negocio`.
- **Marca:** las 5 variantes se movieron de `docs/` a `brand/originales/` (nombres ASCII, sin tocar). Se generaron versiones limpias en `brand/limpios/`: el isotipo tenía el cuadro verde casi transparente (alfa ≈ 15) con manchas de ruido —la "bruma blanca"—; se segmentó por color y se reconstruyó sobre un cuadro redondeado verde sólido (coincidencia 99,95 % con la silueta original). Principal, vertical y monocromáticas: fondo/bruma → transparencia real. Webp para la web en `public/assets/img/brand/`; íconos de la PWA regenerados (192, 512, maskable, apple-touch). Logo v1 archivado en `brand/archivo/`.
- **Identidad:** `docs/identidad-visual.md` reescrito (v2). Fuentes: Fredoka + Nunito locales (se retiran Josefin Sans y Cormorant).
- **Modelo de negocio:** `docs/03_Modelo_de_Negocio_Manjar.md` (nuevo, con 10 preguntas abiertas). 01, 02 y `CLAUDE.md` actualizados (giro, alcance, ajustes de las fases 2–5 y 7, lectura obligatoria del 03).
- **Prototipo:** menú real (3 ensaladas, 3 postres, 2 bebidas *próximamente*; precios provisionales), `registro.html` nuevo (nombre, correo, cumpleaños opcional, consentimiento → sello de bienvenida), tarjeta con regla real (compra ≥ $50 = 1 sello, 8 = recompensa), vista de Naty con captura de monto, canje, aviso de cumpleaños y corte del día. Service worker v8.

### Archivos modificados
`brand/` (nuevo), `docs/` (01, 02, 03 nuevo, identidad-visual), `CLAUDE.md`, `public/**` (CSS, JS, HTML, íconos, fuentes, imágenes, `sw.js`, `manifest.json`), `tests/e2e/prototipo-fase0.js` (nuevo).

### Migraciones ejecutadas
Ninguna.

### Pruebas realizadas
- `tests/e2e/prototipo-fase0.js` en local: 48 comprobaciones, todo OK (menú, bebidas "Próximamente", pedido a WhatsApp de Naty, registro y validaciones, sellos, corte cuadra/sobra/falta, canje, cumpleaños, sin conexión).
- QR decodificado con OpenCV = el mostrado. Logos revisados sobre blanco, crema, naranja, verde y oscuro.
- Lighthouse y prueba en el sitio publicado: ver entrada de cierre siguiente (pendientes al escribir esto).

### Errores/hallazgos pendientes
- Los logos llegaron como PNG (transparencia dañada en dos de ellos): pedir a Naty/diseñador el original vectorial.
- Precios y textos de menú son provisionales. El número de WhatsApp personal del responsable sigue en el historial público de git (se ofreció reescribir el historial; sin respuesta).

### Decisiones técnicas (con su porqué)
- Limpiar por **color y no por alfa**: el alfa del PNG estaba corrompido y no distinguía contenido de ruido.
- Texto de tinta (no blanco) sobre naranja: el blanco sobre `#FD663B` da 3,0:1 (< AA).
- Wordmark sin lema en el encabezado: el lema no se lee a esa altura; la variante clara con lema va en la portada.
- Giro con pedido anticipado, rol colaborador y citas **no se asumen**: quedan como preguntas abiertas.

### Siguiente paso recomendado
1. Publicar en `develop`, correr Lighthouse y la prueba en el sitio real.
2. Naty valida el prototipo y responde las preguntas abiertas (`03_…` §9).
3. Probar instalación en Android e iPhone reales.

### Cierre de la sesión 3 — verificación en el sitio publicado
- Publicado en `develop` (SW v8 y luego v9). Prueba e2e contra https://rodrigonungaraysandoval.github.io/naty/: Todo OK.
- Lighthouse móvil (SEO / Accesib. / Buenas prácticas = 100 en las 6 pantallas). Rendimiento: inicio 100, menú 98, carrito 99, registro 100, escanear 100; **tarjeta 81** (CLS 0,32: la tarjeta se pintaba por JS y empujaba el contenido; no se reproducía en local sin throttling). Corregido reservando el alto de la tarjeta (SW v9) → **90–92**. Metas del Concepto cumplidas.
- Sigue pendiente: fusionar a `main` (agregar `main` al entorno `github-pages`), instalación en celulares reales, validación de Naty.

## Sesión 4 — Renombrado de la carpeta a `manjar` (2026-12-28)

- La carpeta local pasó de `naty` a `manjar` (antes `C:\xampp\htdocs\naty`). Verificado: git, memoria, historial de conversación y VS Code.
- Textos actualizados en `CLAUDE.md` y en el título de esta bitácora.
- **No se renombran** el repositorio de GitHub (`naty`), la dirección de GitHub Pages ni el prefijo `naty:sello:` del QR simulado: cambiar la dirección publicada rompería enlaces y QR existentes.
- `qr-prueba.png` (salida de la prueba e2e, subida por error) sale del control de versiones y queda en `.gitignore`.
