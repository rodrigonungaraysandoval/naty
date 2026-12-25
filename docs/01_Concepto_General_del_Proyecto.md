# Concepto General del Proyecto — PWA para Negocio Emprendedor

> **Versión:** 0.1 (borrador base) · **Fecha:** 25-dic-2026
> **Actualización 2026-12-25 (modelo de negocio y marca v2):** el negocio de Naty es **Manj-AR** (lema: *Comida con pasión, comida con corazón*). **Giro confirmado: comida** (ensaladas, postres y bebidas) para jóvenes universitarios, vendida en el pasillo emprendedor de la DCEA GTO (Universidad de Guanajuato). El modelo de negocio completo —menú, tarjeta de sellos con registro por QR del puesto, control de ventas del día y preguntas abiertas— está en **`03_Modelo_de_Negocio_Manjar.md`**. Identidad gráfica (logo rediseñado, paleta verde/naranja, Fredoka + Nunito) en `identidad-visual.md`; archivos en `brand/`.
> **Consecuencias para el alcance:** (1) la **lealtad es el módulo central** (registro = 1 sello; compra ≥ $50 = 1 sello; 8 sellos = producto o 50 %); (2) el **catálogo** es corto y admite productos *próximamente* (bebidas en aprobación); (3) **Pedidos** se reorienta: hoy se vende en el puesto, así que el primer valor es *registrar ventas y cuadrar la caja del día*; el pedido anticipado queda por confirmar; (4) **Citas/Reservas probablemente no aplica** (se descarta salvo que Naty lo pida); (5) **pagos en línea** siguen fuera del MVP; (6) el público son estudiantes, muchos menores de 18: privacidad y consentimiento (LFPDPPP) pesan más; se pide el mínimo de datos (nombre, correo; cumpleaños opcional).
> **Nota:** los campos marcados `[DEFINIR]` se completan con las respuestas de Naty a las preguntas abiertas de `03_Modelo_de_Negocio_Manjar.md` §9.

---

## 1. Definición del Producto

### 1.1 Objetivo
Construir una **Progressive Web App (PWA)** propia, de código y datos 100 % controlados por la dueña del negocio, que le permita atender, fidelizar y comunicarse con sus clientes sin depender de plataformas de terceros, y que pueda crecer por módulos conforme prospere el negocio.

### 1.2 Público objetivo
- **Usuaria principal (administradora):** Naty, dueña del negocio. Perfil no técnico; necesita un panel simple desde celular.
- **Clientes finales:** personas que consultan el catálogo/servicios, hacen pedidos o reservas y acumulan beneficios. Uso predominante en celular (Android y iPhone).
- **Colaboradores (futuro):** personal con permisos limitados.

### 1.3 Propuesta de valor
- **Control total:** dominio, código, base de datos y cuentas a nombre de la dueña.
- **Costo inicial bajo:** sin comisiones de marketplace ni tiendas de apps; instalación desde el navegador.
- **Experiencia tipo app:** ícono propio, pantalla completa, uso parcial sin conexión, notificaciones push.
- **Evolutiva:** arquitectura por capas y módulos; se agregan funciones sin rehacer lo anterior.

### 1.4 Plataformas
| Plataforma | Rol | Fase |
|---|---|---|
| Web responsive / PWA (Android, iOS, escritorio) | Producto principal del MVP | MVP |
| Panel de administración web | Gestión por la dueña | MVP |
| App Flutter (Android) | Complemento nativo opcional | v2.0 (o fase tardía del MVP) |

**Nota iOS:** las notificaciones push y el globo numérico en el ícono funcionan en iPhone desde iOS 16.4, solo si el usuario agrega la app a la pantalla de inicio. La sincronización en segundo plano no existe en iOS; se compensa guardando envíos fallidos localmente y reintentando al reabrir.

---

## 2. Funcionalidades principales del MVP

### 2.1 Capa PWA (transversal)
- `manifest.json` con nombre, íconos (192/512 px, maskable), colores, `display: standalone`.
- Service worker: caché del "app shell", página offline de respaldo, caché del catálogo con estrategia *stale-while-revalidate*.
- Botón/mensaje propio de "Instalar app".
- Todo sobre HTTPS (requisito de PWA y push).
- Rutas y caché con **rutas relativas** (compatibles con subcarpeta, p. ej. GitHub Pages).

### 2.2 Módulo Autenticación y usuarios
- Registro e inicio de sesión de clientes (correo o teléfono + contraseña con `password_hash`).
- Roles: `admin`, `cliente` (extensible a `colaborador`).
- Sesión por token (JWT sencillo o token opaco en BD) para API; cookies seguras para panel web.
- Recuperación de contraseña por correo.

### 2.3 Módulo Catálogo (productos/servicios)
- CRUD de categorías y de productos/servicios: nombre, descripción, precio, imagen, estado (activo/agotado), duración (si es servicio).
- Vista pública con búsqueda y filtro por categoría.
- Disponible offline (última versión descargada).

### 2.4 Módulo Pedidos
- Carrito local (IndexedDB/localStorage).
- Confirmación del pedido: se guarda en BD y se envía resumen por WhatsApp (enlace `wa.me`) como canal inicial.
- Estados: `pendiente → confirmado → listo → entregado / cancelado`.
- Historial y "repetir pedido" para el cliente.
- Si no hay red: el pedido queda en cola local y se envía al reabrir.
- Pagos en línea **fuera del MVP** (ver v2.0).

### 2.5 Módulo Citas/Reservas `[DEFINIR si aplica al giro]` — *probablemente no aplica a Manj-AR (venta de comida en puesto); se descarta salvo petición de Naty*
- Configuración de horarios, duración y días no laborables.
- El cliente elige servicio, fecha y hora disponible; la dueña confirma, reprograma o cancela.
- Recordatorio por push.

### 2.6 Módulo Lealtad
- Tarjeta digital: sellos o puntos por compra/visita.
- Regla configurable (p. ej. cada N sellos = recompensa).
- La dueña registra el sello (botón en panel o código QR del cliente).
- Aviso push cuando se gana una recompensa.

### 2.7 Módulo Notificaciones
- Suscripción Web Push (VAPID) con consentimiento explícito.
- Envíos: cambio de estado de pedido, recordatorio de cita, recompensa lista, promoción manual.
- Globo numérico (Badging API) para pendientes.

### 2.8 Panel de administración
- Resumen del día: pedidos nuevos, citas, clientes nuevos.
- Gestión de catálogo, pedidos, citas, clientes y lealtad.
- Envío de promoción por push a clientes suscritos.
- Configuración del negocio: nombre, logo, colores, horarios, WhatsApp.

### 2.9 Requerimientos no funcionales del MVP
- Diseño mobile-first; carga inicial < 3 s en 4G.
- Lighthouse: PWA instalable, Rendimiento ≥ 85, Accesibilidad ≥ 90.
- Seguridad: consultas preparadas PDO, validación y sanitización de entradas, CSRF en panel web, cabeceras de seguridad, límite de intentos de login.
- Respuestas de API **exclusivamente JSON** con formato uniforme.
- Cumplimiento básico de privacidad: aviso de privacidad y consentimiento de notificaciones.

---

## 3. Funcionalidades para la versión 2.0
- Pagos en línea mediante pasarela (Mercado Pago, Stripe, etc.); nunca se procesan ni guardan datos de tarjeta propios.
- App Flutter (Android) con login, catálogo, pedidos, tarjeta de lealtad y push (FCM).
- Asistente con IA: borradores de respuesta a preguntas frecuentes, resumen y clasificación de mensajes, siempre con revisión humana.
- Portal del cliente ampliado: facturas, documentos, historial de servicios.
- Cotizaciones con carga de fotos.
- Reportes y estadísticas (ventas, productos top, retención).
- Roles de colaboradores y bitácora de auditoría.
- Cupones y promociones segmentadas.
- Multi-sucursal / multi-idioma.
- Respaldos automáticos y monitoreo.

---

## 4. Arquitectura tecnológica propuesta

### 4.1 Stack
**Backend**
- PHP 8.2+, Apache (XAMPP en desarrollo; Apache/Linux en producción).
- API RESTful, respuestas JSON exclusivamente.
- MySQL/MariaDB con PDO y consultas preparadas.

**Frontend web**
- HTML5, Bootstrap 5, JavaScript ES6+, FontAwesome 6+.
- Alpine.js o HTMX opcionales, solo si aportan valor.

**Móvil**
- Flutter y Dart (Android).

**Control de versiones:** Git.

### 4.2 Librerías sugeridas (mínimas)
- Composer para dependencias PHP.
- `minishlink/web-push` para Web Push con VAPID.
- `vlucas/phpdotenv` para variables de entorno.
- PHPUnit para pruebas del backend (opcional pero recomendado).

### 4.3 Arquitectura por capas
```
Cliente (PWA / Flutter)
        │  HTTPS + JSON
        ▼
 Router / Front controller (public/index.php)
        ▼
 Middleware (auth, CORS, rate limit, validación)
        ▼
 Controller API  ──►  Service (reglas de negocio)  ──►  Repository (PDO)  ──►  MySQL/MariaDB
 Controller Web  ──►  View (HTML + Bootstrap)
```
Principios: el controlador no contiene SQL; el repositorio no contiene reglas de negocio; el servicio es reutilizable por API y web.

### 4.4 Estructura de carpetas (resumen)
```
/app
  /Core          (Router, Request, Response, Database, Config, Auth, Validator)
  /Controllers
     /Api
     /Web
  /Services
  /Repositories
  /Models        (entidades/DTO)
  /Middleware
  /Views
/public          (index.php, assets, manifest.json, sw.js, icons)
/database        (schema.sql, migrations, seeds)
/storage         (logs, uploads)
/tests
/docs
/mobile_app      (Flutter, v2.0)
.env.example
composer.json
```

### 4.5 Convención de API
- Prefijo `/api/v1/`.
- Respuesta estándar:
```json
{ "ok": true, "data": {}, "error": null, "meta": {} }
```
- Códigos HTTP correctos (200, 201, 400, 401, 403, 404, 422, 500).
- Autenticación por `Authorization: Bearer <token>`.

### 4.6 Modelo de datos inicial (entidades)
`usuarios`, `roles`, `tokens`, `categorias`, `productos`, `pedidos`, `pedido_items`, `citas`, `horarios`, `lealtad_cuentas`, `lealtad_movimientos`, `push_suscripciones`, `notificaciones`, `configuracion`.

---

## 5. Evaluación: GitHub Pages como primer paso

### 5.1 Veredicto
**Es viable solo como vitrina/prototipo estático del frontend, no como el MVP real.** GitHub Pages sirve únicamente archivos; no ejecuta código del servidor, así que PHP se muestra como texto plano y no hay base de datos. Tu stack (PHP + MySQL) no puede correr ahí.

### 5.2 Qué sí se puede hacer en GitHub Pages
- Publicar HTML/CSS/JS, manifest y service worker con HTTPS; instalar la PWA y probar el modo offline.
- Validar diseño, navegación, instalación y experiencia móvil.
- Prototipar catálogo y carrito con datos de ejemplo en un archivo JSON y guardado local (IndexedDB/localStorage).
- Usar dominio propio mediante CNAME.

### 5.3 Dónde limita
| Limitación | Impacto |
|---|---|
| Sin PHP ni servidor | No hay API, login real, ni base de datos |
| Sin push real | Falta backend para enviar notificaciones |
| Límites de uso: sitio ≤ 1 GB, ancho de banda blando 100 GB/mes, 10 compilaciones/hora | Suficiente para un prototipo |
| Términos de GitHub: no pensado como hosting gratuito para negocio, e-commerce o SaaS | No debe usarse para operar el negocio ni recolectar datos de clientes reales |
| Ruta en subcarpeta (`usuario.github.io/repo/`) | Service worker y rutas deben ser relativas; el alcance depende de la ruta |
| Sin cabeceras ni reglas de servidor propias | Menos control de caché y seguridad |

### 5.4 Estrategia recomendada
1. **Fase 0 (GitHub Pages):** prototipo estático del front con datos simulados para validar con la dueña. No se recolectan datos reales.
2. **Fase 1 en adelante (servidor real):** hosting con PHP y MySQL. Opciones: hosting compartido Apache/cPanel económico, o un VPS Linux. Se necesita dominio y HTTPS.
3. Diseñar el front desde el inicio con una **capa `api.js`** con dos modos: `mock` (JSON local) y `real` (API PHP). Así, el paso a servidor es cambiar una variable de configuración.

---

## 6. Plan de desarrollo por fases y objetivos

Cada fase termina en un **checkpoint medible y verificable**.

| Fase | Objetivo | Checkpoint verificable |
|---|---|---|
| **0. Prototipo estático** | Validar diseño e instalación PWA | URL pública con HTTPS; PWA instalable en Android y iPhone; Lighthouse PWA aprobado; dueña aprueba diseño |
| **1. Base técnica** | Núcleo PHP, BD, router, respuestas JSON | `GET /api/v1/health` responde JSON; esquema SQL importa sin errores; `.env` operativo; primer commit y ramas en Git |
| **2. Autenticación** | Registro, login, roles | Registro/login/logout por API probados; contraseña con hash; acceso denegado (401/403) comprobado; pruebas pasan |
| **3. Catálogo** | CRUD y vista pública | Admin crea/edita/elimina producto; cliente ve catálogo; catálogo visible offline |
| **4. Pedidos** | Carrito, pedido, estados | Pedido de punta a punta; cambio de estado visible al cliente; pedido en cola offline se envía al reconectar |
| **5. Lealtad** | Sellos/puntos y recompensas | Sello sumado y recompensa generada según regla; saldo correcto en pruebas |
| **6. Notificaciones** | Web Push y badging | Push recibido en Android y en iPhone (PWA instalada) al cambiar estado de pedido |
| **7. Citas** `[si aplica]` | Reservas | Sin doble reserva del mismo horario; recordatorio enviado |
| **8. Panel admin y pulido** | Resumen, configuración, UX | Dueña completa un flujo diario sin ayuda; Lighthouse objetivos cumplidos |
| **9. Producción** | Despliegue, respaldos, seguridad | Dominio con HTTPS; respaldo automático probado; revisión de seguridad completada |
| **10. (v2.0) App Flutter / pagos / IA** | Extensiones | Definidos al cerrar el MVP |

---

## 7. Objetivos del MVP
1. Que la dueña pueda **administrar catálogo y pedidos** desde el celular sin ayuda.
2. Que los clientes puedan **instalar la PWA**, consultar el catálogo (incluso sin internet) y **hacer pedidos**.
3. Que exista una **tarjeta de lealtad** funcional con aviso de recompensa.
4. Que haya **notificaciones push** operativas en Android y iPhone.
5. Que todo el código, dominio y datos estén **a nombre de la dueña**.
6. Métricas de éxito (ajustables): primeros `[N]` clientes registrados en 30 días; `[N]` pedidos por la app en el primer mes; tasa de instalación ≥ `[X]` %.

---

## 8. Riesgos y consideraciones

| Riesgo | Mitigación |
|---|---|
| Giro del negocio sin definir | Fase 0 y entrevista con la dueña antes de fijar módulos |
| Alcance creciente (scope creep) | MVP cerrado; lo nuevo va a la lista de v2.0 |
| Limitaciones de PWA en iOS (push solo con app instalada; sin sync en segundo plano) | Guía de instalación para clientes; cola local con reintento |
| GitHub Pages no admite PHP ni datos reales | Usarlo solo en Fase 0; migrar a servidor desde Fase 1 |
| Seguridad y datos personales | PDO preparado, hash de contraseñas, HTTPS, aviso de privacidad, mínimo de datos |
| Pagos | Usar pasarela externa; no almacenar datos de tarjeta |
| Dependencia del desarrollador | Documentar, repositorio y cuentas a nombre de la dueña, README de despliegue |
| Duplicar trabajo PWA + Flutter | Flutter solo en v2.0, reutilizando la misma API |
| Respaldos y continuidad | Respaldo automático de BD y `/storage`, probado periódicamente |
| Código generado con asistente de IA | Revisar y probar cada módulo; pruebas automatizadas y revisión de seguridad |

---

## 9. Conclusiones y observaciones
- Tu stack (PHP + MySQL + Bootstrap) es adecuado y económico de hospedar; la PWA añade instalación, offline y push sin pasar por tiendas de apps.
- La ruta más segura es: **prototipo en GitHub Pages → backend real en hosting PHP → app Flutter en v2.0**.
- Conviene que la API sea el centro del sistema: la PWA hoy y Flutter mañana consumen lo mismo.
- Antes de la Fase 2, definir con la dueña: giro, 3 funciones prioritarias, nombre, logo, colores y canal de contacto (WhatsApp).
- Este documento es vivo: se actualizará al cierre de cada fase.
