# manjar — PWA para el negocio de Naty: Manj-AR

> `manjar` es el nombre de la carpeta; el repositorio de GitHub sigue llamándose `naty`. El negocio de Naty se llama **Manj-AR** (lema: *Comida con
> pasión, comida con corazón*); giro **comida** (ensaladas, postres, bebidas) para universitarios, vendida en el
> pasillo emprendedor de la DCEA GTO. Modelo de negocio en `docs/03_Modelo_de_Negocio_Manjar.md`. El dominio aún
> no está definido (`[DEFINIR]`).

## Objetivo

Progressive Web App (PWA) propia, con código y datos 100 % controlados por Naty, dueña del negocio,
para atender, fidelizar y comunicarse con sus clientes sin depender de plataformas de terceros.
Crece por módulos: catálogo de productos/servicios, pedidos, citas (si aplica al giro), tarjeta de
lealtad, notificaciones push y panel de administración. Usuaria principal: Naty (administradora; perfil no
técnico, usa el panel desde el celular). Clientes finales: uso predominante en celular
(Android e iPhone).

## Stack tecnológico

### Backend
- PHP 8.2+, Apache (XAMPP en desarrollo / Apache en Linux en producción)
- API RESTful con respuestas JSON exclusivamente
- MySQL/MariaDB con PDO y consultas preparadas
- Composer: `minishlink/web-push` (Web Push VAPID), `vlucas/phpdotenv` (`.env`), PHPUnit

### Frontend web (PWA)
- HTML5, Bootstrap 5, JavaScript ES6+, FontAwesome 6+
- Alpine.js / HTMX solo si aportan valor
- `manifest.json` + service worker (`sw.js`) con **rutas relativas** (el prototipo vive en una
  subcarpeta de GitHub Pages)

### Móvil
- Flutter/Dart (Android) — **solo en v2.0**, reutilizando la misma API

### Control de versiones
- Git: `main` (estable), `develop` (integración), `feature/<modulo>`; etiqueta por fase
  (`v0.1-fase1`…). Commits pequeños (`feat(catalogo): repositorio de productos`).

## Arquitectura del proyecto

```
manjar/
├── public/            # Punto de entrada (único directorio expuesto)
│   ├── index.php      # Front controller
│   ├── .htaccess      # Rewrite + cabeceras de seguridad
│   ├── manifest.json, sw.js, offline.html
│   └── assets/        # css/, js/ (api.js, store.js…), icons/, data/ (datos mock Fase 0)
├── app/
│   ├── Core/          # Config, Database, Router, Request, Response, Validator, Logger, ErrorHandler
│   ├── Controllers/   # Api/ y Web/
│   ├── Services/      # Reglas de negocio (reutilizables por API y web)
│   ├── Repositories/  # Único lugar con SQL (PDO)
│   ├── Models/        # Entidades/DTO
│   ├── Middleware/    # Cors, RateLimit, Auth, Role
│   └── Views/         # HTML + Bootstrap (solo Web)
├── database/          # schema.sql, migrations/, seeds/
├── scripts/           # migrate.php, backup.sh…
├── storage/           # logs/, uploads/ (fuera de git)
├── tests/
├── docs/              # Documentos vivos (ver "Documentación base")
├── brand/             # Marca: originales/ (entrega de Naty), limpios/ (transparencia real), archivo/ (logo v1)
├── mobile_app/        # Flutter (v2.0)
├── .env.example, composer.json
```

La estructura es la propuesta de `docs/01_Concepto_General_del_Proyecto.md` §4.4 y puede ajustarse;
si cambia, se corrige aquí y en ese documento.

### Principios arquitectónicos
- Capas: Controller → Service → Repository → MySQL. El controlador no contiene SQL; el repositorio
  no contiene reglas de negocio; el servicio es reutilizable por API y web.
- La **API es el centro del sistema**: la PWA hoy y Flutter mañana consumen lo mismo.
- Front Controller con routing por `public/index.php`; nunca exponer `.php` en URLs.
- El front usa una capa `api.js` con dos modos: `mock` (JSON local, Fase 0) y `real` (API PHP).
- Código modular, testeable; SOLID cuando aporte claridad. PSR-12.

## Seguridad obligatoria

### Autenticación y autorización
- `password_hash()` / `password_verify()` con `PASSWORD_DEFAULT`.
- Roles: `admin`, `cliente` (extensible a `colaborador`). Autorizar siempre en el **servicio**, no
  solo ocultando opciones en la UI; en cada endpoint que reciba un id, validar pertenencia
  (cliente solo ve lo suyo).
- Mecanismo de sesión de la API (JWT sencillo vs. token opaco en BD, cookies seguras para el
  panel): **decisión pendiente** — se toma en la Fase 2 y se documenta aquí. Mientras tanto, ver
  las secciones de sesión/refresh de `patrones.md`.
- Límite de intentos de login/registro/recuperación (por cuenta e IP).
- Login y registro nunca revelan si un correo/teléfono existe.
- Recuperación de contraseña por correo con enlace de un solo uso.

### Protección de datos
- PDO con consultas preparadas (`ATTR_EMULATE_PREPARES = false`, modo excepciones).
- Validar y sanitizar toda entrada; escapar toda salida (XSS).
- Los **precios y totales se recalculan siempre en servidor**; nunca confiar en el cliente.
- Sin credenciales en el repositorio: todo en `.env` (fuera del directorio público). No pegar
  claves ni datos reales de clientes en el chat. No registrar tokens, contraseñas ni datos
  sensibles en logs.
- Mínimo de datos personales posible.
- `display_errors` apagado en producción; errores siempre en JSON.

### Protección web
- Cabeceras de seguridad (`X-Content-Type-Options`, `X-Frame-Options`, CSP, HSTS en producción).
- CORS restrictivo en producción (solo origins configurados).
- CSRF en el panel web si usa cookies de sesión; si la API usa solo `Authorization: Bearer`,
  documentar la decisión (ver patrón correspondiente en `patrones.md`).
- Todo sobre HTTPS (requisito de PWA y de push).

### Archivos subidos (imágenes de catálogo/logo)
- Validar el tipo real inspeccionando el contenido (`finfo`), no la extensión ni el `Content-Type`.
- Reencodear/reescalar imágenes; nombres aleatorios; límites de tamaño y cantidad; sin ejecución de
  scripts en `storage/uploads`.

### Notificaciones push
- Suscripción solo con **consentimiento explícito**; limpiar suscripciones caducadas.
- iOS: push y badge solo con la PWA instalada en pantalla de inicio (iOS ≥ 16.4); no hay sync en
  segundo plano → cola local con reintento al reabrir.

### Pagos (v2.0)
- Nunca procesar ni guardar datos de tarjeta; usar tokenización de la pasarela. Verificar la firma
  de los webhooks antes de procesarlos; el webhook es la fuente de verdad del estado del pago.

### Cumplimiento legal (México)
- Aviso de privacidad (LFPDPPP) y mecanismo de consentimiento, como páginas propias del sitio.
- **Consentimiento verificable**: checkbox obligatorio, validado en servidor y persistido con fecha
  y hora (ver `patrones.md`). Aplica al registro y a las notificaciones.
- Si el cliente sube contenido propio, los términos deben declarar que es responsable de sus
  derechos.

### Respaldos y continuidad
- Respaldo automático de BD y `storage/uploads`, con **restauración probada**; idealmente cifrado y
  con copia fuera del servidor.
- `composer audit` como parte habitual del flujo, no solo al desplegar.

## Revisión de seguridad periódica

Cada vez que se retome el proyecto tras **15 días o más sin actividad** (según la fecha de la
última entrada de `docs/estado-trabajo.md`), antes de proponer otro trabajo:

1. Calcular los días transcurridos.
2. Repasar esta sección de seguridad contra el estado real del código (qué está implementado, qué
   sigue pendiente, qué quedó desactualizado).
3. Evaluar amenazas o buenas prácticas nuevas relevantes para este stack (PHP, Composer, Web Push,
   Flutter).
4. Presentar hallazgos y una propuesta priorizada; no aplicar cambios de seguridad sin
   confirmación.
5. Registrar el resultado como entrada normal en `docs/estado-trabajo.md` (aunque sea "sin cambios
   necesarios") y actualizar esta sección si se adopta algo.

## Convenciones de API

### Respuesta estándar (éxito y error)
```json
{ "ok": true,  "data": {}, "error": null, "meta": {} }
{ "ok": false, "data": null, "error": { "code": "validation_error", "message": "Descripción.", "fields": {} }, "meta": {} }
```
- Prefijo `/api/v1/`; recursos en plural y minúsculas (`/api/v1/productos`); autenticación con
  `Authorization: Bearer <token>`.
- Códigos HTTP correctos: 200, 201, 204, 400, 401, 403, 404, 422, 500.
- Manejo centralizado de errores: siempre JSON uniforme, nunca HTML ni stack traces.
- Detalle y ejemplos en `docs/api.md` (se crea en la Fase 1).
- El formato del campo `error` (objeto con `code`/`message`/`fields`) es una propuesta de este
  archivo — el concepto solo fija `ok/data/error/meta`; se confirma al implementar la Fase 1.

### Endpoints (referencia inicial, se ajusta por fase)
- Sistema: `GET /api/v1/health`
- Auth (Fase 2): `POST /auth/register`, `/auth/login`, `/auth/logout`, `/auth/forgot-password`;
  `GET /me`
- Catálogo (Fase 3): `GET /categorias`, `GET /productos` (público, búsqueda y filtro);
  `POST|PUT|DELETE /productos…` (admin)
- Pedidos (Fase 4): `POST /pedidos`, `GET /pedidos` (propios), `GET /pedidos/{id}`,
  `PATCH /pedidos/{id}/estado` (admin)
- Lealtad (Fase 5): `GET /lealtad/mi-tarjeta`, `POST /lealtad/sellos` (admin)
- Push (Fase 6): `POST /push/suscripciones`, `DELETE /push/suscripciones/{id}`,
  `POST /promociones` (admin)
- Citas (Fase 7, si aplica): `GET /citas/disponibilidad`, `POST /citas`, `PATCH /citas/{id}`
- Panel (Fase 8): `GET /dashboard`, `GET|PUT /configuracion`

### Middleware
`cors` (todas las rutas API), `rate_limit`, `auth` (requiere sesión), `role:admin`, `csrf` (solo
formularios web con cookie de sesión).

## Base de datos

- Tablas en plural, `snake_case` (`usuarios`, `productos`, `pedido_items`); PK `id` AUTO_INCREMENT;
  `created_at`/`updated_at`; `deleted_at` cuando aplique; llaves foráneas con restricciones.
- Entidades iniciales: `usuarios`, `roles`, `tokens`, `categorias`, `productos`, `pedidos`,
  `pedido_items`, `citas`, `horarios`, `lealtad_cuentas`, `lealtad_movimientos`,
  `push_suscripciones`, `notificaciones`, `configuracion`.

### Migraciones
- Nombres descriptivos y numerados (`002_usuarios_tokens.sql`); no modificar una migración ya
  aplicada sin justificación técnica.
- Reversibles: la reversión se documenta en un comentario `-- Reversión: ...` dentro del archivo.
- **Siempre por el corredor oficial** (`scripts/migrate.php` con tabla `migrations`); si algo se
  aplica por fuera, registrar la fila en el momento. Tras migrar, **verificar el esquema real**
  (columnas, tablas), nunca confiar solo en el "Aplicada".
- Las migraciones de datos deben ser idempotentes.
- `schema.sql` se mantiene como reflejo del esquema vigente.

## Frontend web

- FontAwesome 6+ con clases semánticas; sin íconos decorativos sin significado.
- Bootstrap 5 nativo; personalizar con variables, no con estilos inline. Mobile-first.
- Metas: carga inicial < 3 s en 4G; Lighthouse PWA instalable, Rendimiento ≥ 85, Accesibilidad ≥ 90.
- Rutas y caché del service worker **relativas**. Si se agrega un módulo nuevo, actualizar el
  caché de `sw.js` y la versión del caché en la misma tarea.
- Cualquier cambio en la estructura de datos cacheada exige subir la versión del caché del SW.
- Pruebas del prototipo: `node tests/e2e/prototipo-fase0.js [URL_BASE]` (Playwright del kit; por defecto sirve la
  raíz del repo con `python -m http.server 8765`). Correrla tras cambios en `public/`.
- El código de la app (HTML, JS, CSS, manifest) se sirve **red primero** con caché de respaldo; solo
  librerías e íconos van caché primero. Evita mezclar HTML nuevo con JS viejo tras un despliegue
  (hallazgo real en la Fase 0, 2026-12-25).

## Herramientas y patrones compartidos (dev-toolkit)

- **Patrones reutilizables**: la única copia está en `D:\Desarrollo\dev-toolkit\docs\patrones.md`
  (no se duplica aquí). Antes de trabajar en despliegue, seguridad y control de acceso, correo,
  pruebas/auditorías, caché y frontend, datos de prueba o publicación, leer la sección que
  corresponda (hay una de **Web Push propio con VAPID** y una de **consentimiento verificable**).
  Un patrón nuevo validado aquí que sirva en otros proyectos se agrega allá, con redacción
  genérica, y se hace commit en el kit.
- **PHPStan y Playwright se usan desde el kit, nunca se instalan en este proyecto**:
  - PHPStan: `phpstan analyse` desde la raíz, con un `phpstan.neon` que incluya
    `D:/Desarrollo/dev-toolkit/phpstan/base.neon` (a crear en la Fase 1).
  - Playwright: con un `e2e.config.js` (`e2e-crawl e2e.config.js`) o
    `require(<DEV_TOOLKIT>/playwright/helpers)`; ejemplos en `D:\Desarrollo\dev-toolkit\plantillas\`.
  - Qué suite de `tests/e2e/` correr según el cambio: se define cuando existan (solo las que tocan
    lo modificado; `composer test` y PHPStan siempre que se toque PHP).

## Comandos de validación

```bash
php -l archivo.php        # Sintaxis PHP
composer validate         # Validar composer.json
composer test             # PHPUnit
composer audit            # Vulnerabilidades de dependencias
phpstan analyse           # Análisis estático (config del kit)
```
- API: probar endpoints con REST Client/Postman o scripts; verificar estructura JSON y códigos HTTP.
- PWA: DevTools → Application (manifest, service worker, caché) y Lighthouse.
- Flutter (v2.0): `flutter analyze`, `flutter test`, `flutter build apk --release`.

## Reglas de trabajo

1. **Inspeccionar antes de modificar**: revisar estructura y archivos relacionados.
2. **Explicar el plan** antes de cambios importantes.
3. **Cambios pequeños**, verificables e incrementales; un archivo o una capa por vez.
4. **Migraciones/esquemas**: no modificar los existentes sin justificación técnica.
5. **No borrar** archivos ni datos sin confirmación. Nunca `TRUNCATE` ni borrado masivo para
   "limpiar" antes de una validación (también borra lo que Naty haya creado); borrar solo las
   filas de prueba propias, con condición explícita.
6. **Revisar el diff** después de cada tarea.
7. **Pruebas**: crear o actualizar tests al agregar lógica; correr la suite tras cada bloque
   relevante, no solo al final de la fase.
8. **PHP 8.2+**, PSR-12; respetar el estilo existente salvo razón técnica.
9. **Preguntar en vez de asumir** cuando falte información; ante una ambigüedad real, presentar
   opciones con recomendación y **registrar la decisión y su porqué** en `estado-trabajo.md`.
10. **Pedir confirmación** antes de tocar migraciones, autenticación, permisos, datos reales o
    configuración sensible.
11. **Hallazgos no relacionados** con la tarea (bug, deuda, riesgo de seguridad): documentarlos y
    decidir con el responsable si se corrigen ya o se agendan; nunca ignorarlos ni corregirlos en
    silencio.
12. **Restricciones de tiempo de proveedores externos** (verificaciones, esperas mínimas,
    desbloqueos de puertos, aprobaciones de tiendas/plantillas): avisarlas **de inmediato** al
    descubrirlas — afectan la planeación de negocio, no solo la técnica.
13. Contenido duplicado a propósito en más de un lugar (p. ej. pantalla web y su equivalente en
    Flutter): dejar nota de mantenimiento para sincronizar ambos lados.

## Flujo de trabajo

Analizar → Proponer → Implementar → Validar → Seguridad → Rendimiento → Documentar → Resumir
(archivos modificados y cambios clave).

Orden de construcción de cada módulo (detalle en `docs/02_Esquema_de_Trabajo_por_Fases.md` §2):
BD → Modelo → Repositorio → Servicio → Controlador API → Controlador Web → Vista → Integración
PWA (`sw.js`, cola offline) → App Flutter (solo v2.0) → Pruebas y cierre.

## Infraestructura externa

**Aún no definida.** Dominio/DNS, hosting con PHP + MySQL (compartido Apache/cPanel o VPS Linux),
correo transaccional, y WhatsApp (en el MVP solo enlaces `wa.me`) se eligen antes de la Fase 6
(el push real exige HTTPS en un dominio real) y a más tardar antes de la Fase 9. Requisito de
negocio: dominio, hosting, repositorio y cuentas **a nombre de Naty**.
Al elegir proveedores, documentar aquí qué proveedor cubre cada función y las particularidades de
configuración que cuesten tiempo (ver `patrones.md`, secciones de despliegue/servidores y correo; y
el `CLAUDE.md` del proyecto anterior `eresinvitado` si se reutiliza el mismo stack). Avisar
cualquier restricción de tiempo del proveedor en cuanto se descubra (regla 12).

## Inicio de cada sesión

Al comenzar cada sesión (hilo) de trabajo:

1. Confirma que estás en la raíz del repositorio.
2. Revisa el estado de Git sin modificar archivos (si el repositorio ya está inicializado).
3. **Lee siempre, completos:** `docs/01_Concepto_General_del_Proyecto.md` (objetivos y alcance),
   `docs/02_Esquema_de_Trabajo_por_Fases.md` (fase actual y siguientes) y
   `docs/03_Modelo_de_Negocio_Manjar.md` (cómo funciona realmente el negocio y qué sigue sin responder).
4. Lee las secciones **más recientes** de `docs/estado-trabajo.md` (sección "Estado general" y las
   últimas sesiones), no todo el historial.
5. Revisa los commits/cambios recientes. Si han pasado 15 días o más desde la última entrada de
   `estado-trabajo.md`, ejecuta primero la "Revisión de seguridad periódica".
6. Identifica discrepancias entre la documentación y el código (incluido este archivo).
7. Presenta un informe breve: estado actual, cambios pendientes, documentación relevante,
   inconsistencias, riesgos técnicos, y una propuesta de trabajo para la sesión.
8. **Espera autorización explícita** antes de editar archivos o ejecutar operaciones sensibles
   (migraciones, borrados, despliegues).

## Metodología de fases

- Cada fase se construye **de punta a punta** (datos → lógica → API → interfaz → PWA → pruebas),
  no como capas sueltas a medio terminar.
- Los checkpoints son **capacidades de negocio verificables** ("Naty ya puede crear un
  producto desde su celular"), no "ya escribí este archivo". Se marcan solo cuando se cumplen.
- Una fase se cierra solo cuando, además de pasar las pruebas automatizadas, **Naty/responsable
  la valida manualmente** contra el sistema real (celular real). Si un checkpoint no se puede
  probar en su forma literal, se documenta la limitación y se decide con el responsable si el
  cierre queda parcial o se pospone.
- Una fase con dependencias fuertes de datos puede dividirse en etapas secuenciales.
- Los documentos 01 y 02 son **vivos**: cuando construir una fase enseñe algo distinto de lo
  planeado, se corrigen y la corrección queda registrada en su changelog (no se reescribe la
  historia).
- `docs/estado-trabajo.md` es **append-only**: una entrada nueva por sesión relevante, nunca se
  borra ni reescribe lo anterior (solo la sección "Estado general" se actualiza). Se actualiza al
  cierre de fase o bloque de trabajo relevante, no tras cada edición menor.
- **Antes de cerrar una fase**, revisar la superficie visible al usuario final (página de inicio,
  pantalla de bienvenida/instalación) para que refleje lo realmente construido: ni "próximamente"
  de algo que ya existe, ni insinuar algo que aún no. Dejar constancia en la entrada de la fase.
- **Antes del primer despliegue real a producción** (Fase 9) y antes de hitos grandes posteriores,
  correr la **auditoría global exhaustiva** descrita en
  `docs/plantilla-inicio-proyecto-ia.md` §10; las revisiones puntuales por diff no la sustituyen.
- Toda interfaz nueva sigue la identidad visual del proyecto (`docs/identidad-visual.md`: logo, paleta,
  tipografía y reglas de contraste) — consultarla antes de introducir un color, fuente o estilo nuevo.

## Documentación base

- `docs/01_Concepto_General_del_Proyecto.md` — visión, alcance, funciones, arquitectura propuesta,
  riesgos y objetivos del MVP. **Documento vivo, de lectura obligatoria al iniciar cada sesión**;
  cambia solo ante cambios reales de alcance. Los campos `[DEFINIR]` se completan al conocer el
  giro.
- `docs/02_Esquema_de_Trabajo_por_Fases.md` — roadmap vivo por fases, con archivos, checkpoints,
  backlog y changelog. **De lectura obligatoria al iniciar cada sesión**; fuente de verdad de en
  qué fase estamos. Siempre actualizado.
- `docs/estado-trabajo.md` — bitácora append-only de sesiones (qué se hizo, archivos, migraciones,
  pruebas, decisiones y su porqué, siguiente paso) con una sección "Estado general" al inicio.
- `docs/03_Modelo_de_Negocio_Manjar.md` — modelo de negocio de Naty (menú, experiencia de compra, lealtad, control
  de ventas, preguntas abiertas y su texto original). **Lectura obligatoria al iniciar cada sesión**; se actualiza
  cuando Naty responda las preguntas o cambie el modelo.
- `docs/plantilla-inicio-proyecto-ia.md` — **solo referencia** de la metodología de trabajo ya
  incorporada en este archivo; no hace falta leerla en cada sesión (salvo la §10, auditoría global
  previa a producción).
- `docs/identidad-visual.md` — identidad gráfica de Manj-AR v2 (logo rediseñado, paleta verde/naranja, Fredoka +
  Nunito, componentes). Documento operativo: se actualiza bajo pedido. Archivos de marca en `brand/` (ver
  `brand/README.md`); el logo v1 está archivado en `brand/archivo/`.
- A crear cuando haga falta: `docs/api.md` (Fase 1), `docs/guia_instalacion_iphone.md` (Fase 6), `docs/manual_usuaria.md` (Fase 8),
  `docs/despliegue.md` (Fase 9). Son documentos operativos: viven en su propio ciclo, no ligados al
  cierre de fase.
