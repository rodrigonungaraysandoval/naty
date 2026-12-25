# Bitácora de trabajo — naty (PWA para negocio emprendedor)

> Documento acumulativo: cada sesión se agrega como entrada nueva, nunca se borra el contenido de
> sesiones anteriores. Solo la sección "Estado general" se actualiza en cada cierre relevante.

## Estado general
- **Preparación del proyecto:** documentación base lista (2026-12-25). Aún no hay código. Repositorio Git inicializado (ramas `main` y `develop`, sin remoto).
- Fase 0 — Prototipo estático: **CONSTRUIDO, EN VALIDACIÓN** (2026-12-25), fusionado en `develop`. Con datos provisionales. Publicación en GitHub Pages por `.github/workflows/pages.yml` (desde `main` y `develop`; remoto `rodrigonungaraysandoval/naty`). **Publicado y verificado el 2026-12-25 en https://rodrigonungaraysandoval.github.io/naty/** (la prueba de navegador pasó también en el sitio real, con HTTPS, subcarpeta y modo sin conexión). El entorno `github-pages` solo permite desplegar desde `develop`: al fusionar a `main`, agregar también `main` en Settings → Environments. **Identidad Manj-AR (2026-12-25):** Naty compartió su logo (`docs/Manj-AR.jpeg`). Se generó `docs/identidad-visual.md` (paleta extraída del logo, tipografía Josefin Sans + Cormorant Garamond italic locales, contraste WCAG AA) y se aplicó al prototipo: logotipo, ícono de la app (la M), colores, fuentes, productos de ejemplo de comida y lema. Pendiente: logo en vector/transparente y confirmar giro. **Hallazgo en celular real (2026-12-25):** en un Android que ya había visitado el prototipo, la tarjeta mostró el QR vacío en la primera carga (HTML nuevo + JS viejo del caché del service worker; se arreglaba a la segunda carga). Reproducido en Playwright y corregido: el SW (v5) sirve el código de la app red primero con caché de respaldo y 4 s de tope; confirmado con la misma prueba. Patrón agregado a `patrones.md`. **QR simulado (2026-12-25):** la tarjeta muestra un QR de muestra (`naty:sello:DEMO-NNNN`, verificado con un decodificador externo) y `escanear.html` simula el escaneo de Naty y suma el sello; sin cámara ni datos reales. La versión real es de la Fase 5. **Lighthouse móvil (2026-12-25, sitio publicado, tras ajustes):** SEO 100 / Accesibilidad 100 / Buenas prácticas 100 en las 4 pantallas; Rendimiento 90 (inicio), 90 (catálogo), 94 (carrito), 99 (tarjeta) — metas del Concepto (Rend. ≥ 85, Acces. ≥ 90) cumplidas. La primera medición dio Rend. 82 en el inicio (CLS 0,25 por encabezado inyectado por JS y aviso de instalación que empujaba el contenido) y Acces. 93/95 (contraste de tarjetas agotadas, orden de encabezados, color de enlaces); corregido. Lighthouse ya no tiene categoría PWA: la instalabilidad se verificó con la prueba de navegador (manifest, íconos, service worker, modo sin conexión), pero **falta probar la instalación en Android/iPhone reales** y que Naty lo valide.
- Fases 1–10: no iniciadas.

### Decisiones abiertas
- Giro del negocio, nombre comercial, logo y colores.
- 3 funciones prioritarias y canal de contacto (WhatsApp) de Naty.
- ¿Módulo de Citas aplica al giro? (Fase 7)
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
