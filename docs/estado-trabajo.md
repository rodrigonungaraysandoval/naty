# Bitácora de trabajo — naty (PWA para negocio emprendedor)

> Documento acumulativo: cada sesión se agrega como entrada nueva, nunca se borra el contenido de
> sesiones anteriores. Solo la sección "Estado general" se actualiza en cada cierre relevante.

## Estado general
- **Preparación del proyecto:** documentación base lista (2026-12-25). Aún no hay código. Repositorio Git inicializado (ramas `main` y `develop`, sin remoto).
- Fase 0 — Prototipo estático: PENDIENTE (faltan definiciones de negocio, ver abajo).
- Fases 1–10: no iniciadas.

### Decisiones abiertas
- Giro del negocio, nombre comercial, logo y colores.
- 3 funciones prioritarias y canal de contacto (WhatsApp) de la dueña.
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
  manual de la dueña en el cierre de fase, backlog y checkpoints globales.
- `docs/01_Concepto_General_del_Proyecto.md`: sin cambios (se mantiene como fuente de alcance).
- `docs/plantilla-inicio-proyecto-ia.md`: queda como documento de **referencia**; su contenido ya
  está incorporado en `CLAUDE.md`.
- Creada esta bitácora.
- Repositorio Git inicializado con ramas `main` y `develop` (commit inicial `9c6af1c`) y un `.gitignore` mínimo (`.env`, `/vendor/`, `/storage/logs/`, `/storage/uploads/`). Sin remoto todavía: se creará a nombre de la dueña (necesario para GitHub Pages en la Fase 0).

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
Definir con la dueña el giro, nombre, 3 funciones prioritarias, paleta y WhatsApp; con eso arrancar
la Fase 0 (prototipo estático) o, en paralelo, la Fase 1 (base técnica).
