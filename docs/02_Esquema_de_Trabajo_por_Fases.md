# Esquema de Trabajo de Codificación por Fases — Desarrollo Modular

> **Documento vivo.** Las fases ya construidas reflejarán exactamente cómo quedaron; las futuras son
> la mejor proyección disponible **hoy** (25-dic-2026) y se ajustarán a medida que se aprenda algo
> nuevo construyendo lo anterior. Los checkpoints globales (§7) se marcan solo cuando de verdad se
> cumplen. Complementa a `01_Concepto_General_del_Proyecto.md`.
> Convención de nombres: clases en PascalCase, archivos PHP con el nombre de la clase, tablas en snake_case plural.
>
> **Historial de ajustes al propio roadmap:**
> - **2026-12-25 (modelo de negocio + marca v2):** Naty entregó el modelo de negocio (`03_Modelo_de_Negocio_Manjar.md`) y rediseñó el logotipo (5 variantes, limpiadas en `brand/`). Giro **comida confirmado**. El prototipo se rehízo con la marca v2, el menú real (ensaladas, postres, bebidas *próximamente*; precios provisionales), el registro por QR del puesto, la regla de lealtad real (registro = 1 sello; compra ≥ $50 = 1 sello; 8 sellos = producto o 50 %) y una vista de Naty con **corte del día**. Ajustes a fases futuras: **Fase 2** agrega aviso de privacidad pensado para universitarios (posibles menores) y registro con solo nombre + correo (+ cumpleaños opcional); **Fase 3** admite estado *próximamente* y aderezos; **Fase 4** se redefine como **registro de ventas y corte de caja** (el pedido anticipado queda *por confirmar* con Naty); **Fase 5** usa la regla real y el canje producto/50 %, más aviso de cumpleaños; **Fase 7 (Citas) se propone descartar**; el rol `colaborador` se evalúa si alguien más registra ventas.
> - **2026-12-25 (noche, identidad):** Naty compartió el logo de **Manj-AR**; se genera `identidad-visual.md` (paleta extraída del logo, tipografía, reglas de contraste) y el prototipo de la Fase 0 se actualiza con la marca, textos y productos de ejemplo de comida. Cierra parte de los prerrequisitos de la Fase 0 (nombre, logo, colores); siguen pendientes el giro confirmado, las 3 funciones prioritarias y el logo en vector/transparente.
> - **2026-12-25 (noche):** se agrega a la Fase 0 un QR de muestra en la tarjeta y la pantalla demo `escanear.html`, para que Naty vea el flujo de sellos con QR que se construye de verdad en la Fase 5 (códigos de cliente reales, escaneo con cámara y validación en servidor).
> - **2026-12-25 (tarde):** la Fase 0 se construye con datos provisionales (negocio genérico, paleta rosa provisional) en vez de esperar las definiciones de Naty; así valida estructura, instalación y offline, y el contenido se cambia después en un solo punto. Bootstrap y FontAwesome se sirven locales (no por CDN) por el requisito offline.
> - **2026-12-25:** revisión inicial contra el Concepto v0.1. Cambios: (1) la Fase 0 pasa a tener
>   prerrequisitos de negocio (giro, nombre, 3 funciones prioritarias) porque sin ellos el prototipo
>   no se puede validar con Naty; (2) el cierre de fase exige validación manual de Naty,
>   no solo pruebas en verde (§5); (3) la Fase 1 agrega el corredor de migraciones
>   (`scripts/migrate.php` + tabla `migrations`) y la configuración de PHPStan del kit; (4) la
>   Fase 2 agrega páginas legales y el consentimiento verificable con fecha (el registro los
>   necesita); (5) la Fase 8 agrega la revisión de la superficie pública antes de cerrar; (6) la
>   Fase 9 agrega la auditoría global exhaustiva como requisito previo a producción; (7) se
>   agregan el backlog sin fase (§6) y los checkpoints globales (§7); (8) la elección de
>   dominio/hosting se programa antes de la Fase 6, porque el push real exige HTTPS en dominio real.

---

## 1. Enfoque general de desarrollo

Se trabaja por **capas verticales con validación en ciclos cortos**:

1. Primero se construye la **base técnica común** (núcleo, BD, router, respuestas JSON, seguridad base, PWA base).
2. Después se desarrolla **cada módulo completo, de punta a punta**, antes de pasar al siguiente.
3. Cada módulo termina **funcionando y probado**, de modo que el avance real se ve en cada ciclo y no solo al final.

Ventajas: avance visible, errores detectados pronto, módulos independientes y facilidad de pausar o reordenar prioridades.

### 1.1 Reglas de trabajo con Claude en VS Code
- Dar a Claude siempre estos dos documentos como contexto del proyecto (por ejemplo en un archivo `CLAUDE.md` o `/docs`).
- Pedir **un archivo o una capa por vez**, con la lista exacta de archivos a crear.
- Pedir que cada entrega incluya el código y cómo probarlo.
- Revisar el código generado, ejecutar las pruebas y hacer commit antes de pasar a la siguiente capa.
- Nunca pegar claves, contraseñas ni datos reales de clientes en el chat; usar `.env`.

### 1.2 Flujo de Git
- Rama `main` (estable), `develop` (integración) y `feature/<modulo>` por módulo.
- Commits pequeños y descriptivos (`feat(catalogo): repositorio de productos`).
- Etiqueta (`tag`) al cerrar cada fase: `v0.1-fase1`, `v0.2-fase2`...
- `.gitignore`: `.env`, `/vendor`, `/storage/logs`, `/storage/uploads`.

---

## 2. Regla de trabajo por módulo

Orden obligatorio de construcción de cada módulo:

| Paso | Capa | Qué se hace | Se verifica con |
|---|---|---|---|
| 1 | **Base de datos** | Tablas, índices y claves foráneas en `database/migrations` y `schema.sql` | Importar en MariaDB sin errores |
| 2 | **Modelo/DTO** | Entidad con propiedades y validaciones simples | Revisión de código |
| 3 | **Repositorio** | CRUD con PDO y consultas preparadas; sin lógica de negocio | Prueba unitaria/integración |
| 4 | **Servicio** | Reglas de negocio, validaciones, orquestación | Pruebas unitarias |
| 5 | **Controlador API** | Endpoints REST `/api/v1/...`, solo JSON, códigos HTTP correctos | Probar con Postman/REST Client |
| 6 | **Controlador Web** | Rutas del panel/páginas; usa servicios | Navegación manual |
| 7 | **Vista** | HTML + Bootstrap 5 + JS; mobile-first | Revisión en celular real |
| 8 | **Integración PWA** | Caché del módulo en `sw.js`, cola offline si aplica | DevTools → Application |
| 9 | **App Flutter** *(solo si aplica, v2.0)* | Pantalla + servicio HTTP | Prueba en Android |
| 10 | **Pruebas y cierre** | Casos felices y de error; checklist; commit y tag | Checkpoint de la fase |

**Definición de "terminado" por módulo:** funciona de punta a punta, tiene pruebas básicas, no tiene SQL fuera de repositorios, las respuestas siguen el formato JSON estándar, está documentado en `/docs` y fue commiteado.

---

## 3. Fases y archivos a desarrollar

> Los archivos son propuestos; pueden ajustarse durante el desarrollo. Ruta base: raíz del proyecto.

### Fase 0 — Prototipo estático (GitHub Pages)
**Objetivo:** validar diseño, instalación PWA y flujo con datos simulados. No se capturan datos reales.

**Prerrequisitos de negocio (a definir con Naty antes de empezar):** giro del negocio, nombre,
logo y colores (**nombre, logo y colores ya recibidos: Manj-AR**), las 3 funciones prioritarias y el canal de
contacto (WhatsApp). Sin esto el prototipo se puede construir con contenido genérico, pero la
validación del diseño por Naty no tendría sentido. Estado: **giro, nombre, logo (v2) y colores recibidos; modelo de negocio recibido (2026-12-25)**; siguen pendientes los **precios reales**, aderezos, horarios y URL de Instagram (ver preguntas abiertas en `03_Modelo_de_Negocio_Manjar.md` §9). El contenido provisional vive en `assets/js/config.js`, `assets/data/productos.json` y `manifest.json`.
Nota: el repositorio de GitHub Pages debe ser público o plan que lo permita, y no debe contener
datos reales de clientes (términos de GitHub).

Archivos:
- `public/index.html`, `public/catalogo.html`, `public/carrito.html`, `public/registro.html` (registro con nombre, correo, cumpleaños opcional y consentimiento → sello de bienvenida), `public/tarjeta.html`, `public/escanear.html` (vista de Naty, demo: captura el monto de la compra, suma sello si ≥ $50, canje a los 8 sellos y **corte del día** contra efectivo; la lectura real con cámara es de la Fase 5)
- `public/assets/css/app.css`
- `public/assets/js/app.js`
- `public/assets/js/api.js` (modo `mock` / `real`)
- `public/assets/js/store.js` (carrito local con localStorage/IndexedDB)
- `public/assets/js/config.js` (contenido provisional: nombre, WhatsApp, regla de lealtad), `public/assets/js/pages.js` (lógica por pantalla)
- `public/assets/vendor/` (Bootstrap 5, FontAwesome 6 y `qrcode-generator` (MIT, para el QR de muestra) **locales**, para que funcionen sin conexión; no CDN)
- `public/assets/data/productos.json` (datos de ejemplo)
- `public/manifest.json`
- `public/sw.js` (rutas **relativas**)
- `public/offline.html`
- `public/assets/icons/` (192, 512, maskable, apple-touch), `public/assets/img/brand/` (logotipos webp) y `public/assets/fonts/` (Fredoka, Nunito locales); `tests/e2e/prototipo-fase0.js` (48 comprobaciones)

**Checkpoint:** PWA instalable en Android e iPhone desde URL HTTPS; funciona sin conexión (catálogo cacheado); Lighthouse PWA aprobado; Naty valida el diseño.

---

### Fase 1 — Base técnica común
**Objetivo:** núcleo del backend, base de datos y utilidades compartidas.

Archivos:
- `composer.json`, `.env.example`, `.gitignore`, `README.md`
- `phpstan.neon` (incluye `D:/Desarrollo/dev-toolkit/phpstan/base.neon`; PHPStan no se instala en el proyecto)
- `scripts/migrate.php` (corredor oficial de migraciones; tabla `migrations`; todo cambio de esquema pasa por aquí)
- `public/index.php` (front controller)
- `public/.htaccess` (reescritura de rutas y cabeceras de seguridad)
- `app/Core/Config.php`
- `app/Core/Database.php` (conexión PDO, modo excepciones, `ATTR_EMULATE_PREPARES` en `false`)
- `app/Core/Router.php`
- `app/Core/Request.php`
- `app/Core/Response.php` (JSON estándar)
- `app/Core/Validator.php`
- `app/Core/Logger.php`
- `app/Core/ErrorHandler.php`
- `app/Middleware/CorsMiddleware.php`
- `app/Middleware/RateLimitMiddleware.php`
- `app/Controllers/Api/HealthController.php`
- `database/schema.sql` (tablas `configuracion`, `roles`)
- `database/seeds/seed_inicial.sql`
- `tests/` (configuración de PHPUnit)
- `docs/api.md` (convenciones de API)

**Checkpoint:** `GET /api/v1/health` devuelve JSON `{ok:true}`; el esquema se importa sin errores; errores devuelven JSON; repositorio Git con ramas y etiqueta `v0.1-fase1`.

---

### Fase 2 — Módulo Autenticación y usuarios
Archivos:
- `database/migrations/002_usuarios_tokens.sql`
- `app/Models/Usuario.php`
- `app/Repositories/UsuarioRepository.php`
- `app/Repositories/TokenRepository.php`
- `app/Services/AuthService.php` (registro, login, logout, recuperación)
- `app/Middleware/AuthMiddleware.php`
- `app/Middleware/RoleMiddleware.php`
- `app/Controllers/Api/AuthController.php`
- `app/Controllers/Web/AuthWebController.php`
- `app/Views/auth/login.php`, `app/Views/auth/registro.php`, `app/Views/auth/recuperar.php`
- `public/assets/js/auth.js`
- `app/Views/legal/privacidad.php`, `app/Views/legal/terminos.php` (páginas propias, adaptadas al negocio)
- `tests/AuthServiceTest.php`

**Decisión a tomar al inicio de la fase:** mecanismo de sesión de la API (JWT con refresh vs. token opaco en BD) y su relación con las cookies del panel web; se registra en `estado-trabajo.md` y en `CLAUDE.md`.

**Checkpoint:** registro, login y logout por API funcionan; contraseñas con `password_hash`; rutas protegidas responden 401/403 correctamente; un cliente no puede leer recursos de otro (validación de pertenencia); límite de intentos de login activo; el registro exige aceptar el aviso de privacidad (checkbox validado en servidor, con fecha y hora guardada); pruebas en verde.

---

### Fase 3 — Módulo Catálogo
Archivos:
- `database/migrations/003_catalogo.sql` (`categorias`, `productos`)
- `app/Models/Categoria.php`, `app/Models/Producto.php`
- `app/Repositories/CategoriaRepository.php`, `app/Repositories/ProductoRepository.php`
- `app/Services/CatalogoService.php`, `app/Services/UploadService.php` (imágenes: tipo, tamaño, renombrado seguro)
- `app/Controllers/Api/CatalogoController.php`
- `app/Controllers/Web/CatalogoAdminController.php`
- `app/Views/admin/catalogo/lista.php`, `app/Views/admin/catalogo/form.php`
- `app/Views/publico/catalogo.php`
- `public/assets/js/catalogo.js`
- Actualización de `public/sw.js` (caché del catálogo)
- `tests/CatalogoServiceTest.php`

**Checkpoint:** la administradora crea, edita y desactiva productos desde el celular; el cliente ve el catálogo con búsqueda y filtro; el catálogo se ve sin conexión; imágenes validadas.

---

### Fase 4 — Módulo Pedidos
> **Ajuste 2026-12-25 (modelo de negocio):** Manj-AR vende hoy en el puesto, sin pedido anticipado. El primer valor de esta fase es el **registro de ventas por Naty y el corte del día** (total vs. caja chica; hoy simulado en `escanear.html`); el pedido anticipado desde el celular queda **por confirmar** con Naty (`03_…` §9, pregunta 3). Definir esto antes de construir.

Archivos:
- `database/migrations/004_pedidos.sql` (`pedidos`, `pedido_items`)
- `app/Models/Pedido.php`, `app/Models/PedidoItem.php`
- `app/Repositories/PedidoRepository.php`
- `app/Services/PedidoService.php` (validación de precios en servidor, transiciones de estado)
- `app/Controllers/Api/PedidoController.php`
- `app/Controllers/Web/PedidoAdminController.php`
- `app/Views/publico/carrito.php`, `app/Views/publico/mis_pedidos.php`
- `app/Views/admin/pedidos/lista.php`, `app/Views/admin/pedidos/detalle.php`
- `public/assets/js/carrito.js`, `public/assets/js/cola_offline.js` (IndexedDB + reintento)
- `tests/PedidoServiceTest.php`

**Checkpoint:** un pedido se crea de punta a punta; los precios se recalculan en servidor (no se confía en el cliente); Naty cambia el estado y el cliente lo ve; un pedido hecho sin conexión se envía al reconectar; enlace de WhatsApp con el resumen funciona.

---

### Fase 5 — Módulo Lealtad
> **Ajuste 2026-12-25 (modelo de negocio):** regla real: registro = 1 sello; compra ≥ $50 = 1 sello; 8 sellos = cualquier producto o 50 % en la siguiente compra (configurable). Registro con QR del puesto (nombre, correo; cumpleaños opcional). Incluye el canje y el aviso de cumpleaños. Falta decidir cómo se identifica el cliente al volver (`03_…` §9, pregunta 4).

Archivos:
- `database/migrations/005_lealtad.sql` (`lealtad_cuentas`, `lealtad_movimientos`)
- `app/Models/LealtadCuenta.php`, `app/Models/LealtadMovimiento.php`
- `app/Repositories/LealtadRepository.php`
- `app/Services/LealtadService.php` (reglas configurables, recompensas)
- `app/Controllers/Api/LealtadController.php`
- `app/Controllers/Web/LealtadAdminController.php`
- `app/Views/publico/tarjeta.php` (tarjeta con QR del cliente)
- `app/Views/admin/lealtad/escanear.php`, `app/Views/admin/lealtad/config.php`
- `public/assets/js/lealtad.js`
- `tests/LealtadServiceTest.php`

**Checkpoint:** los sellos o puntos se suman con la regla configurada; la recompensa se genera y se canjea una sola vez; el saldo coincide con los movimientos (verificado en pruebas).

---

### Fase 6 — Módulo Notificaciones (Web Push)
Archivos:
- `database/migrations/006_notificaciones.sql` (`push_suscripciones`, `notificaciones`)
- `app/Repositories/PushRepository.php`
- `app/Services/PushService.php` (VAPID, envío, limpieza de suscripciones caducadas)
- `app/Controllers/Api/PushController.php`
- `app/Controllers/Web/PromocionAdminController.php`
- `app/Views/admin/promociones/enviar.php`
- `public/assets/js/push.js` (solicitud de permiso con consentimiento explícito)
- Ampliación de `public/sw.js` (eventos `push` y `notificationclick`; Badging API)
- `docs/guia_instalacion_iphone.md`
- `tests/PushServiceTest.php`

**Prerrequisito:** dominio real con HTTPS y hosting PHP/MySQL ya elegidos (el push no se puede probar de verdad en iPhone sin ellos). Consultar la sección de Web Push propio (VAPID) de `patrones.md` antes de empezar.

**Checkpoint:** el cliente se suscribe con consentimiento; recibe push al cambiar el estado de un pedido y al ganar una recompensa en **Android y en iPhone con la PWA instalada**; las suscripciones inválidas se eliminan.

---

### Fase 7 — Módulo Citas/Reservas *(solo si aplica al giro)*
> **Ajuste 2026-12-25:** con el giro confirmado (comida en puesto) se **propone descartar** esta fase; se retoma solo si Naty lo pide.

Archivos:
- `database/migrations/007_citas.sql` (`horarios`, `citas`, `dias_bloqueados`)
- `app/Models/Cita.php`, `app/Models/Horario.php`
- `app/Repositories/CitaRepository.php`, `app/Repositories/HorarioRepository.php`
- `app/Services/CitaService.php` (disponibilidad, prevención de doble reserva con transacción)
- `app/Controllers/Api/CitaController.php`
- `app/Controllers/Web/CitaAdminController.php`
- `app/Views/publico/reservar.php`, `app/Views/admin/citas/agenda.php`
- `public/assets/js/citas.js`
- `tests/CitaServiceTest.php`

**Checkpoint:** el cliente reserva en un horario libre; no es posible reservar dos veces el mismo horario (probado con concurrencia simulada); Naty confirma o reprograma; recordatorio push enviado.

---

### Fase 8 — Panel de administración y pulido
Archivos:
- `app/Services/DashboardService.php`
- `app/Controllers/Api/DashboardController.php`, `app/Controllers/Web/DashboardController.php`
- `app/Views/admin/dashboard.php`
- `app/Controllers/Web/ConfiguracionController.php`, `app/Views/admin/configuracion.php`
- Ajustes de UX, accesibilidad y rendimiento (CSS/JS, imágenes optimizadas)
- `docs/manual_usuaria.md` (guía corta para Naty)
- Revisión de la superficie pública (página de inicio, pantalla de instalación/bienvenida) para que refleje solo lo realmente construido

**Checkpoint:** Naty completa un día de trabajo (catálogo, pedidos, lealtad, promoción) sin ayuda; Lighthouse: PWA instalable, Rendimiento ≥ 85, Accesibilidad ≥ 90; la superficie pública no promete nada que no exista.

---

### Fase 9 — Producción
Archivos y tareas:
- `docs/despliegue.md` (pasos de publicación)
- `public/.htaccess` de producción (HTTPS forzado, cabeceras de seguridad, caché de estáticos)
- Script de respaldo `scripts/backup.sh` (BD + `/storage/uploads`) y tarea programada
- Configuración de `.env` de producción (fuera del directorio público)
- **Auditoría global exhaustiva** (`plantilla-inicio-proyecto-ia.md` §10): módulos auditados por separado (autenticación, autorización/IDOR, superficies públicas y subida de archivos, panel admin, push/tareas programadas, frontend, resto del backend); hallazgos clasificados por severidad y si están vivos en producción; los altos se corrigen antes de publicar
- Revisión de seguridad: `display_errors` apagado, permisos de carpetas, inyección SQL, XSS, CSRF, subida de archivos
- Transferencia de titularidad: dominio, hosting y repositorio a nombre de Naty

**Checkpoint:** sitio en dominio propio con HTTPS; respaldo automático ejecutado y **restauración probada**; lista de seguridad completada; cuentas a nombre de Naty.

---

### Fase 10 — Versión 2.0 (planeación)
Posibles frentes: app Flutter (Android), pagos con pasarela, asistente con IA, portal del cliente ampliado, reportes. Se planifican con base en el uso real del MVP.

Estructura inicial de Flutter *(cuando corresponda)*:
- `mobile_app/lib/main.dart`
- `mobile_app/lib/core/api_client.dart`
- `mobile_app/lib/features/auth/`, `catalogo/`, `pedidos/`, `lealtad/`
- Notificaciones con Firebase Cloud Messaging

---

## 4. Plantilla de petición a Claude (por capa)

```
Contexto: proyecto PWA (ver CLAUDE.md y /docs). Stack: PHP 8.2, PDO, API JSON, Bootstrap 5.
Fase: <n>  Módulo: <nombre>  Capa: <repositorio|servicio|controlador API|vista...>
Archivos a crear/modificar: <lista exacta>
Reglas: consultas preparadas, sin SQL fuera de Repositories, respuestas JSON estándar,
validar entradas, comentarios mínimos, PSR-12.
Entrega: código completo + cómo probarlo + casos de error esperados.
```

---

## 5. Checklist de cierre de fase
- [ ] Todos los archivos de la fase creados y revisados
- [ ] Pruebas automatizadas y manuales en verde (`composer test`, PHPStan)
- [ ] Probado en celular real (Android y, si aplica, iPhone)
- [ ] Sin credenciales en el repositorio
- [ ] Documentación actualizada en `/docs` (este documento y `estado-trabajo.md`)
- [ ] Superficie pública revisada (no promete lo que no existe ni omite lo que sí)
- [ ] Commit, fusión a `develop` y etiqueta de fase
- [ ] Checkpoint de la fase verificado y registrado
- [ ] **Validación manual de Naty/responsable** contra el sistema real (quién validó qué queda anotado). Si un checkpoint no se pudo probar en su forma literal, se documenta y se decide si el cierre es parcial o se pospone

---

## 6. Resumen de dependencias entre fases
`Fase 1 (base)` → `Fase 2 (auth)` → `Fase 3 (catálogo)` → `Fase 4 (pedidos)` → `Fase 5 (lealtad)` → `Fase 6 (push)` → `Fase 7 (citas, opcional)` → `Fase 8 (panel/pulido)` → `Fase 9 (producción)` → `Fase 10 (v2.0)`.
La Fase 0 es independiente y puede hacerse antes o en paralelo con la Fase 1, pero debe estar validada por Naty antes de la Fase 2 (define giro y prioridades). Dominio y hosting deben estar elegidos antes de la Fase 6.

---

## 6. Backlog sin fase asignada
- Giro del negocio y módulo de Citas (Fase 7): se confirma o descarta al definir el giro.
- Nombre comercial, logo y paleta → `docs/identidad-visual.md`.
- Elección de dominio, hosting y correo transaccional (documentar en `CLAUDE.md`, "Infraestructura externa").
- Mecanismo de sesión de la API (JWT vs. token opaco): se decide en la Fase 2.
- Formato exacto del objeto `error` de la API: se confirma en la Fase 1.
- Métricas de éxito del MVP (`[N]`, `[X]` del Concepto §7): pendientes de definir con Naty.
- Todo lo de v2.0 (Concepto §3): pagos, Flutter, IA, reportes, roles de colaboradores, cupones, multi-sucursal.

## 7. Checkpoints globales de progreso
Se marcan solo cuando de verdad se cumplen (con validación de Naty).
- [ ] Prototipo instalable validado por Naty (Fase 0) — *construido con marca v2 y modelo de negocio; falta su validación y probar la instalación en celulares reales*
- [ ] `GET /api/v1/health` operativo y repositorio con etiqueta `v0.1-fase1` (Fase 1)
- [ ] Ya puedo registrarme e iniciar sesión (Fase 2)
- [ ] Naty ya puede administrar su catálogo desde el celular (Fase 3)
- [ ] Un cliente ya puede hacer un pedido y Naty cambiar su estado (Fase 4)
- [ ] Un cliente ya acumula sellos y gana una recompensa (Fase 5)
- [ ] Ya llegan notificaciones push en Android y en iPhone (Fase 6)
- [ ] Citas sin doble reserva (Fase 7, si aplica)
- [ ] Naty completa un día de trabajo sin ayuda (Fase 8)
- [ ] Sitio en producción, respaldo restaurado y auditoría global completada (Fase 9)
