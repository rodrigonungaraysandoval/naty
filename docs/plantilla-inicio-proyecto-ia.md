# Plantilla de buenas prácticas: cómo iniciar y desarrollar un proyecto con asistencia de IA

## 0. Propósito

Fijar, antes de escribir la primera línea de código de un proyecto nuevo, el **cómo** se va a trabajar con la IA — no el qué se va a construir. La experiencia que dio origen a este documento mostró que el proceso en sí (documentación viva, fases con checkpoints reales, protocolo de arranque de sesión, cultura de preguntar y documentar decisiones) fue tan valioso como el software resultante, y es completamente independiente del dominio del proyecto.

## 1. Por qué este proceso funciona

- **Continuidad entre sesiones.** Una sesión de trabajo con IA no recuerda nada de las anteriores salvo lo que quede escrito. Los documentos vivos son la memoria real del proyecto, no la conversación.
- **Progreso auditable y demostrable.** Trabajar por fases que dejan algo funcional de punta a punta (no piezas sueltas) permite mostrar avance real en cualquier momento, en vez de "está todo a medias en todos lados".
- **La autoridad final es la validación humana, no la IA.** Las pruebas automatizadas verifican corrección técnica; el cierre real de una fase lo da quien encargó el proyecto, probándolo con sus propias manos.
- **Las decisiones quedan trazables.** Cuando algo se corrige o se replantea, queda registrado el porqué — evita relitigar la misma decisión en una sesión futura, y evita que la documentación mienta sobre cómo se llegó al estado actual.

## 2. Los tres pilares del proceso

1. **Un archivo de instrucciones raíz** (tipo `CLAUDE.md`/`AGENTS.md`) que la IA lee al empezar cualquier tarea y que define reglas de trabajo, convenciones y seguridad de forma persistente.
2. **Una carpeta `docs/` con documentos vivos**, no solo documentación de referencia estática: un plan de desarrollo por fases y una bitácora de sesiones que se van corrigiendo y ampliando a medida que el proyecto avanza.
3. **Un protocolo de arranque de sesión**, ejecutado antes de tocar cualquier código, que reconstruye el contexto real del proyecto (no lo que la IA "recuerda") antes de proponer trabajo nuevo.

Las siguientes secciones detallan cada uno.

## 3. Archivo de instrucciones raíz (`CLAUDE.md` / `AGENTS.md`)

Independientemente del stack tecnológico, este archivo debería declarar:

- **Objetivo del proyecto** en una o dos frases.
- **Stack tecnológico** (backend, frontend, apps, control de versiones).
- **Arquitectura**: estructura de directorios y principios (capas, separación de responsabilidades, patrones que se van a respetar).
- **Convenciones propias del proyecto**: formato de respuestas de API, manejo de errores, nomenclatura de archivos/tablas/endpoints, códigos de estado, etc. — cualquier cosa que, si no se fija una vez al inicio, se terminará decidiendo de forma inconsistente fase a fase.
- **Seguridad mínima obligatoria**, ajustada al dominio real del proyecto (autenticación, protección de datos, validación de entradas, etc.).
- **Comandos de validación** disponibles (linters, tests, build).
- **Reglas de trabajo numeradas**, en particular:
  - Inspeccionar antes de modificar.
  - Explicar el plan antes de cambios importantes.
  - Cambios pequeños y verificables.
  - No modificar migraciones/esquemas existentes sin justificación técnica.
  - No borrar archivos ni datos sin confirmación.
  - Revisar el diff después de cada tarea.
  - Preguntar en vez de asumir cuando falta información.
  - Pedir confirmación antes de tocar migraciones, autenticación, permisos, datos reales o configuración sensible.
- **Flujo de trabajo esperado**: analizar → proponer → implementar → validar → revisar seguridad → documentar → resumir.
- **Instrucciones de inicio de sesión**: qué debe hacer la IA antes de empezar a trabajar cada vez (ver sección 5).
- **Puntero explícito a los documentos vivos de `docs/`** que debe leer y mantener actualizados.

Este archivo se trata como una constitución del proyecto: sus instrucciones **prevalecen** sobre el comportamiento por defecto de la IA.

## 4. `docs/` — los documentos vivos

No basta con documentación de referencia estática (diagramas, specs). El valor real está en documentos que se **corrigen sobre la marcha** a medida que la realidad del código enseña algo distinto de lo planeado.

### 4.1 Documento de concepto / plan de desarrollo

Visión general del proyecto, alcance, público objetivo, decisiones tempranas de producto. Cambia poco una vez escrito — solo ante cambios reales de alcance, no ante cada avance técnico.

### 4.2 Roadmap por fases (documento vivo)

El documento más importante del conjunto. Debe:

- Declararse explícitamente **como documento vivo** desde su primera línea: las fases futuras son la mejor proyección disponible *hoy*, no un contrato cerrado, y se espera que se ajusten a medida que se aprenda algo nuevo construyendo las fases anteriores.
- Mantener, en un párrafo introductorio con fecha, un **changelog narrativo** de cómo y por qué el roadmap se fue corrigiendo (fases agregadas, renumeradas, ampliadas de alcance) — sin esto se pierde el porqué de la forma final del roadmap.
- Definir cada fase con: objetivo, cómo se relaciona con lo ya construido, decisiones de arquitectura relevantes, alcance real de trabajo, **checkpoints de negocio** (ver 6.2) y pruebas incrementales esperadas.
- Incluir una sección de **backlog sin fase asignada** para ideas que surgen pero todavía no se formalizan como trabajo planeado.
- Cerrar con un **resumen de checkpoints globales de progreso**, marcados solo cuando de verdad se cumplen — nunca por adelantado.

### 4.3 Bitácora de sesiones de trabajo

Registro **append-only**: cada sesión relevante se agrega como una entrada nueva, nunca se borra ni se reescribe el contenido de sesiones anteriores (aunque haya quedado obsoleto — el historial es historial). Debe incluir, al menos:

- Una sección **"Estado general"** al inicio del documento, con un resumen actualizado por fase/módulo (esta sí se actualiza en cada cierre relevante, a diferencia del resto del documento).
- Por cada sesión: objetivo, cambios realizados (con el porqué de las decisiones no obvias), archivos modificados, migraciones ejecutadas, pruebas realizadas (automatizadas y manuales), errores encontrados y su estado, y el siguiente paso recomendado.
- Una tabla de checkpoints validados cuando corresponda a un cierre de fase, dejando explícito quién validó qué (la IA por prueba automatizada/API, o el responsable del proyecto en vivo).

**Regla de sincronización recomendada:** actualizar el roadmap y la bitácora de cierre de fase solo cuando una fase (o un bloque de trabajo relevante) queda formalmente cerrada — no después de cada edición menor. Esto evita ruido y mantiene los documentos legibles como una narrativa, no como un log de commits.

### 4.4 Documentos operativos puntuales

Guías técnicas que no forman parte del ciclo de "cierre de fase" (por ejemplo, una guía de despliegue/infraestructura, o una guía de publicación en tiendas de aplicaciones): se generan cuando hacen falta, se actualizan bajo pedido, y **no** se les aplica la disciplina de "solo al cerrar fase" — viven en su propio ciclo.

### 4.5 Cuándo retirar un documento

Si mantener un documento sincronizado cuesta más esfuerzo del valor real que aporta al desarrollo (por ejemplo, un árbol de archivos detallado que hay que actualizar a mano en cada fase), es válido **retirarlo formalmente**: dejarlo en el repositorio como referencia histórica, marcarlo explícitamente como "ya no se actualiza" y explicar el motivo, en vez de dejar que se desactualice en silencio y termine mintiendo sobre el estado real del proyecto.

## 5. Protocolo de inicio de sesión

Antes de proponer o realizar cualquier cambio, en cada sesión de trabajo nueva:

1. Confirmar la ubicación/raíz real del repositorio.
2. Revisar el estado de control de versiones **sin modificar nada** (cambios pendientes, rama actual).
3. Leer el archivo de instrucciones raíz.
4. Leer los documentos vivos de `docs/` relevantes al trabajo pendiente (priorizar las secciones más recientes de la bitácora, no todo el historial completo).
5. Revisar los commits/cambios recientes.
6. Presentar un informe breve: estado actual, cambios pendientes, documentación relevante, inconsistencias detectadas, riesgos técnicos, y una propuesta de trabajo para la sesión.
7. **Esperar autorización explícita** antes de editar archivos o ejecutar cualquier operación sensible (migraciones, borrados, despliegues).

Si la herramienta de IA que se usa soporta comandos/skills reutilizables, conviene convertir este protocolo en uno propio (invocable con un solo comando) en vez de repetirlo de memoria cada vez.

## 6. Metodología de desarrollo por fases

### 6.1 Fases de punta a punta, no capas sueltas

Cada fase debe construirse siguiendo todas las capas relevantes del proyecto (por ejemplo: datos → lógica de negocio → API → interfaz → cliente móvil/otro consumidor → pruebas), de forma que al cerrarla exista algo **completo y demostrable**, no fragmentos de distintas capas a medio terminar en paralelo.

### 6.2 Checkpoints de negocio, no solo técnicos

Un checkpoint no es "ya escribí este archivo" — es una capacidad real y verificable: *"ya puedo hacer login"*, *"ya puedo dar de alta un registro desde la interfaz"*, *"ya puedo consultar esto desde el cliente móvil"*. Esto es lo que permite medir avance real y detectar errores temprano, en vez de descubrirlos al final.

### 6.3 Cierre de fase = validación real, no solo tests en verde

Una fase se declara cerrada solo cuando, además de que la suite automatizada pase, **la persona responsable del proyecto la valida manualmente** contra el sistema real (no solo revisando lo que reporta la IA). Si el proyecto no tiene todavía la superficie necesaria para validar un checkpoint en su forma literal (por ejemplo, el panel web aún no existe), se documenta explícitamente esa limitación y se decide con el responsable si el cierre queda parcial o se pospone — nunca se da por cerrado un checkpoint que en realidad no se pudo probar.

### 6.4 Dividir una fase en etapas cuando hay dependencias fuertes de datos

Si una fase no se puede construir de una sola vez porque una parte depende de que otra exista primero (por ejemplo, no se puede dar de alta un registro hijo sin que exista antes su catálogo padre), es válido dividirla en etapas secuenciales dentro de la misma fase, en vez de forzar el ciclo completo sobre todo el módulo a la vez.

### 6.5 El roadmap se corrige, y esa corrección se documenta

Cuando construir una fase revela que el plan original no encajaba con la realidad (arquitectura distinta a la asumida, alcance mayor o menor al previsto, una fase nueva que hace falta insertar), el roadmap se actualiza — pero la corrección en sí queda registrada (qué cambió, cuándo, por qué), no se reescribe la historia como si siempre hubiera sido así.

### 6.6 Preguntar en vez de asumir, y registrar la decisión

Ante una ambigüedad de diseño real (no una decisión trivial), es mejor presentar opciones concretas con una recomendación y su motivo, dejar que la persona responsable decida, y documentar la decisión tomada junto con su razón — así una sesión futura no vuelve a plantear la misma pregunta ni revierte la decisión sin saber por qué se tomó.

## 7. Reglas de trabajo generales con la IA

- Cambios pequeños, verificables e incrementales; revisar el diff después de cada tarea.
- No modificar esquemas de datos, autenticación, permisos o configuración sensible sin justificar el motivo y, si aplica, sin confirmación explícita.
- No borrar archivos ni datos sin confirmación — preferir mover/renombrar/desactivar antes que eliminar, salvo que sea trabajo desechable del propio proceso.
- Ejecutar la suite de pruebas disponible después de cada bloque de trabajo relevante, no solo al final de la fase.
- Cualquier superficie visible para el usuario final del proyecto (página de inicio, pantalla de bienvenida, changelog público) se revisa y actualiza antes de cerrar cada fase, para que refleje la funcionalidad real construida — evitar que quede mostrando "próximamente" algo que ya existe, o insinuando algo que todavía no.
- Si el mismo contenido vive duplicado a propósito en más de un lugar del proyecto (por ejemplo, una pantalla web y su equivalente en otro cliente), documentarlo explícitamente como una nota de mantenimiento, para que una sesión futura sepa que debe sincronizar ambos lados al modificar cualquiera de los dos.
- Cuando se encuentre un hallazgo real no relacionado con la tarea en curso (un bug, una deuda técnica, un riesgo de seguridad), se documenta y se decide junto con el responsable si se corrige de inmediato o se agenda — no se ignora ni se corrige en silencio sin dejar rastro.
- **Restricciones de tiempo impuestas por un proveedor externo, avisarlas de inmediato al descubrirlas, no solo cuando se llegue a ese punto del desarrollo.** Ejemplo real: una integración de mensajería exigía que un número de teléfono llevara al menos varios días de uso activo antes de poder vincularse a la API — un requisito no acelerable que sorprendió al responsable del proyecto y le limitó poder operar comercialmente de inmediato. Este tipo de restricción es información de **planeación de negocio**, no solo un detalle técnico a mencionar cuando se retome esa tarea — se avisa apenas se descubre, para que la persona responsable pueda empezar a correr ese reloj cuanto antes si quiere.

## 8. Checklist rápido para arrancar un proyecto nuevo

1. Redactar el documento de concepto/plan de desarrollo (visión, alcance, decisiones tempranas).
2. Crear el archivo de instrucciones raíz con el esqueleto de la sección 3.
3. Crear `docs/` con un roadmap por fases inicial (aunque sea a alto nivel) y una bitácora de sesiones vacía, siguiendo las secciones 4.2 y 4.3.
4. Definir el protocolo de inicio de sesión de la sección 5 (idealmente como comando/skill reutilizable si la herramienta lo permite).
5. Cerrar una fase inicial de cimientos técnicos (entorno, estructura base, primer endpoint/pantalla mínima que responda) antes de construir funcionalidad de negocio real.
6. A partir de ahí, repetir el ciclo: proponer fase → construir de punta a punta → validar checkpoints → cerrar con el visto bueno real del responsable → documentar → siguiente fase.
7. Antes del primer despliegue real a producción, completar la auditoría global exhaustiva de la sección 10 — las revisiones de seguridad puntuales de cada cambio no la sustituyen.

## 9. Esqueletos reutilizables

### 9.1 Esqueleto de archivo de instrucciones raíz

```markdown
# [Nombre del proyecto]

## Objetivo
[Una o dos frases sobre qué hace el proyecto y para quién.]

## Stack tecnológico
- Backend: [...]
- Frontend/cliente: [...]
- Base de datos: [...]
- Control de versiones: Git

## Arquitectura
[Estructura de directorios y principios arquitectónicos a respetar.]

## Convenciones del proyecto
[Formato de respuestas, manejo de errores, nomenclatura, códigos de estado, etc.]

## Seguridad obligatoria
[Lo mínimo indispensable para el dominio de este proyecto.]

## Comandos de validación
[Linters, tests, build.]

## Reglas de trabajo
1. Inspeccionar antes de modificar.
2. Explicar el plan antes de cambios importantes.
3. Cambios pequeños y verificables.
4. No modificar esquemas/migraciones existentes sin justificación.
5. No borrar archivos ni datos sin confirmación.
6. Revisar el diff después de cada tarea.
7. Preguntar en vez de asumir si falta información.
8. Pedir confirmación antes de tocar datos, autenticación, permisos o configuración sensible.

## Flujo de trabajo
Analizar → Proponer → Implementar → Validar → Revisar seguridad → Documentar → Resumir.

## Inicio de cada sesión
[Referencia al protocolo de la sección 5 de esta plantilla.]

## Documentación base
- `docs/[concepto-o-plan].md`
- `docs/[roadmap-de-fases].md`
- `docs/[bitacora-de-trabajo].md`
```

### 9.2 Esqueleto de introducción del roadmap por fases

```markdown
# Roadmap de desarrollo por fases — [proyecto]

> **Documento vivo.** Las fases ya construidas reflejan exactamente cómo quedaron, incluyendo
> decisiones de arquitectura confirmadas en el camino. Las fases futuras son la mejor
> proyección disponible **hoy** ([fecha]), y se espera que se ajusten a medida que se aprenda
> algo nuevo construyendo lo anterior. Historial de ajustes al propio roadmap:
> [fecha]: [qué cambió y por qué].

## Fase 0 — [Cimientos técnicos]
### Objetivo
### Alcance
### Checkpoints
### Pruebas
...

## Backlog sin fase asignada
- [idea] — [por qué todavía no se formaliza]
```

### 9.3 Esqueleto de bitácora de sesiones

```markdown
# Bitácora de trabajo — [proyecto]

> Documento acumulativo: cada sesión se agrega como entrada nueva, nunca se borra el
> contenido de sesiones anteriores.

## Estado general
- Fase [N] — [nombre]: [ESTADO] ([fecha]). [Resumen de una línea.]
...

---

## Sesión [N] — [título] ([fecha])
### Objetivo de la sesión
### Cambios realizados
### Archivos modificados
### Migraciones ejecutadas
### Pruebas realizadas
### Errores/hallazgos pendientes
### Decisiones técnicas (con su porqué)
### Siguiente paso recomendado
```

## 10. Auditoría global exhaustiva antes de producción

### 10.0 Por qué existe esta sección

Motivada por un hallazgo real: en un proyecto ya con código en producción, una revisión de
seguridad puntual sobre un cambio reciente (un rediseño del checkout de pagos) encontró un bug
real de lógica de negocio — un código de descuento de un solo uso quedaba reutilizable sin límite
porque el rediseño dejó una rama de confirmación asíncrona sin la llamada que sí existía en el
camino síncrono anterior. Ese único hallazgo motivó correr una auditoría de **toda** la
plataforma, no solo del cambio que la disparó, y esa auditoría global encontró **15 hallazgos
reales adicionales de lógica/seguridad y 13 de estilo/limpieza** — varios de severidad alta, con
al menos tres ya vivos en producción en ese mismo momento (suspensión de cuentas sin revocar
sesiones, reactivación de cuenta capaz de deshacer una suspensión de administrador, y mensajería
masiva programada duplicable por solapamiento de cron).

**Regla derivada, para todo proyecto futuro**: ningún proyecto se considera listo para su primer
despliegue real a producción (ni para un hito de lanzamiento importante posterior) sin haber
pasado, al menos una vez, por esta auditoría global — las revisiones de seguridad puntuales de
cada cambio (sección 7, `security-review` o equivalente) son necesarias pero **no son
suficientes**: por diseño solo miran el diff de la sesión, no la interacción entre módulos
construidos en sesiones distintas a lo largo de todo el proyecto.

### 10.1 Cuándo correrla

- **Obligatoria** antes del primer despliegue real a producción.
- Recomendable repetirla en hitos grandes posteriores: antes de abrir el registro público sin
  invitación, antes de una campaña de marketing que traerá tráfico real, o tras un rediseño
  arquitectónico grande de un módulo sensible (pagos, autenticación, permisos).
- No sustituye las revisiones de seguridad puntuales de cada cambio — es una capa adicional que
  mira la plataforma completa, no solo lo que cambió en la sesión actual.

### 10.2 Cómo repartir el alcance

Dividir la plataforma en **módulos funcionales**, no en archivos sueltos por tamaño, y auditar
cada uno con una tarea/agente dedicado — en paralelo, cuando la herramienta de IA lo permita, para
que el tiempo total no escale linealmente con el número de módulos. División que funcionó bien en
la práctica:

1. **Autenticación y sesión** (login, tokens, 2FA, recuperación de contraseña, revocación de
   sesiones).
2. **Autorización y permisos entre recursos (IDOR)** — el más importante en cualquier plataforma
   multiusuario: revisar sistemáticamente todos los endpoints que reciben un identificador de un
   recurso ajeno al usuario y confirmar que de verdad validan pertenencia/permiso antes de leer o
   escribir, no solo autenticación.
3. **Pagos/suscripciones** y cualquier flujo con efecto financiero real.
4. **Superficies públicas sin autenticación** (todo lo que cualquiera en internet puede tocar sin
   cuenta) y subida de archivos.
5. **Roles administrativos/colaborativos** y sus acciones sensibles sobre datos de otros
   usuarios.
6. **Mensajería/notificaciones automatizadas y tareas programadas (cron)**.
7. **Frontend/cliente** — lógica y estructura, no solo estilo.
8. **Resto del backend** no cubierto explícitamente arriba (servicios, repositorios, núcleo del
   framework, migraciones).

### 10.3 Qué pedirle a cada revisión (el criterio que de verdad encuentra bugs reales)

- No es una revisión de estilo disfrazada de seguridad: el objetivo es encontrar bugs concretos y
  explotables, con archivo y línea, escenario de explotación real, y una recomendación
  accionable — nunca preocupaciones teóricas sin impacto demostrable.
- **La técnica que más rindió**: comparar rutas de código "hermanas" que deberían tener el mismo
  efecto o protección, y verificar si de verdad lo tienen (ej. *"`login()` sí revisa X, ¿`refresh()`
  también?"*, *"`resetPassword()` sí revoca sesiones, ¿`changePassword()` también?"*). La mayoría
  de los bugs reales encontrados fueron exactamente este patrón — una protección que existe en un
  camino pero no en su camino gemelo, casi siempre producto de un rediseño reciente que solo tocó
  un lado.
- Pedir explícitamente que se reporte también lo que **sí** está bien y se revisó, no solo lo que
  falla — evita que una sesión futura vuelva a dudar de algo ya confirmado, y da confianza real de
  que se miró a fondo, no superficialmente.
- Excluir explícitamente ruido de bajo valor: denegación de servicio, rate limiting genérico,
  secretos ya protegidos por control de versiones, hallazgos puramente teóricos sin una condición
  de explotación concreta.
- Pedir un puntaje de confianza (1-10) por hallazgo, y verificar de forma independiente (una
  segunda pasada, sin conocer la conclusión de la primera) los de mayor severidad antes de darlos
  por buenos — evita actuar sobre falsos positivos.
- Si el proyecto ya declara su propio checklist de seguridad/funcionalidad con marcadores de fase
  pendiente (ej. en el archivo de instrucciones raíz), pedir explícitamente que la auditoría lo
  contraste contra el código real — es un tercer tipo de hallazgo, distinto de "bug real" y de
  "ya funciona bien": algo que el documento marca como pendiente de una fase futura pero que en
  realidad **ya está construido**, porque el trabajo avanzó más rápido que ese documento y nadie
  lo actualizó. Reportarlo como hallazgo de documentación (no de seguridad), y de paso confirmar
  explícitamente que lo genuinamente pendiente sigue siéndolo — sin tratarlo como hallazgo nuevo.
- Para una pasada de calidad general (no solo seguridad), agregar explícitamente al alcance:
  lógica/correctitud general, consistencia estructural, y estilo/limpieza (código muerto
  confirmado por búsqueda real de referencias, duplicación real entre archivos, nombres
  inconsistentes) — son ejes distintos y conviene pedirlos por separado o dejarlo explícito en el
  mismo encargo, para que la revisión no se quede solo en lo más obvio.

### 10.4 Qué hacer con los resultados

- Clasificar cada hallazgo confirmado por **severidad** y por si ya está **vivo en producción
  hoy** (alcanzable de verdad) o **inalcanzable** (ej. detrás de una función todavía desactivada
  por un interruptor de producto) — la urgencia real depende de ambas cosas, no solo de la
  severidad teórica en abstracto.
- Corregir de inmediato los hallazgos altos que sí están vivos en producción; agendar el resto
  (severidad menor, los inalcanzables, y todo el bloque de estilo/limpieza) para una sesión con
  tiempo dedicado, en vez de intentar corregirlo todo de golpe.
- Documentar la auditoría completa en la bitácora de sesiones (alcance, metodología, cada
  hallazgo con su severidad/confianza, y qué se corrigió de inmediato vs. qué quedó agendado) —
  es información valiosa incluso para los hallazgos que se decide no corregir todavía.

## 11. Infraestructura externa y páginas legales: qué documentar y cuándo

### 11.1 El stack de infraestructura externa real va en el archivo de instrucciones raíz

Además del stack de código (backend, frontend, apps), cualquier proyecto real depende de
proveedores externos que no son parte del repositorio: registrador de dominio, hosting/panel de
control, correo transaccional, pasarela de pago, mensajería. Documentar en `CLAUDE.md` (no solo
recordarlo de memoria) al menos:

- Qué proveedor se usa para cada función (dominio/DNS, hosting, correo, pagos, mensajería).
- **Las particularidades de configuración que costó tiempo real resolver** — un panel que separa
  registros de la raíz del dominio de los de subdominios en dos secciones distintas, un requisito
  de espera antes de poder usar una integración, un proveedor que bloquea un puerto por defecto y
  cómo se pidió el desbloqueo, etc. Estos hallazgos son exactamente el tipo de conocimiento que se
  pierde entre sesiones si no queda escrito, y que **va a resurgir** en el siguiente proyecto que
  use el mismo proveedor.
- Si el proyecto reutiliza el mismo stack de infraestructura que uno anterior (mismo registrador,
  mismo hosting, mismo proveedor de correo), copiar esta sección del `CLAUDE.md` del proyecto
  anterior como punto de partida en vez de re-descubrir los mismos tropiezos de configuración
  desde cero.

### 11.2 Páginas legales y patrón de consentimiento verificable

Para cualquier proyecto con cuentas de usuario y/o contenido generado por el usuario:

- Páginas legales mínimas como contenido propio del sitio (no genérico ni reciclado sin
  adaptar): Términos y condiciones, Aviso de privacidad, y — si aplica el dominio del proyecto —
  Política de cookies.
- Si el proyecto permite que el usuario suba contenido propio (imágenes, archivos, texto libre),
  los Términos y condiciones deben declarar explícitamente que el usuario es responsable de tener
  los derechos necesarios sobre lo que sube — traslada la responsabilidad legal, pero no sustituye
  tener un criterio definido (aunque sea "consultar caso por caso") para cuando llegue una
  reclamación real.
- La aceptación de esos términos debe ser un **consentimiento verificable**, no solo texto en una
  página: checkbox obligatorio en el formulario correspondiente, **validado del lado del
  servidor** (rechazar la acción si no viene marcado), con la aceptación **persistida con fecha y
  hora** en la base de datos. Sin esa marca de tiempo server-side no hay evidencia real de
  consentimiento.

## 12. Sincronización de esquema y catálogos entre entornos (desarrollo/producción)

### 12.0 Por qué existe esta sección

Motivada por varios hallazgos reales y repetidos en un mismo proyecto, todos alrededor de la
misma pregunta: "esto ya funciona en local, ¿cómo lo llevo a producción sin arriesgar nada?" —
distinto del problema que resuelve la sección 10 (auditoría de seguridad/lógica), esta sección es
sobre la mecánica operativa de mantener dos (o más) entornos realmente sincronizados.

### 12.1 La tabla de seguimiento de migraciones se desincroniza si se aplica un cambio de esquema por fuera del corredor oficial

Ocurrió más de una vez en el mismo proyecto: un cambio de esquema aplicado con un script de un
solo uso (en vez del corredor de migraciones propio del proyecto) sí modificó la base de datos
correctamente, pero nunca insertó la fila correspondiente en la tabla de seguimiento
(`migrations` o equivalente). La siguiente vez que se corrió el corredor oficial, este intentó
volver a aplicar ese mismo cambio, fallando a mitad de camino (columna/tabla ya existente) — y en
un incidente relacionado, el propio corredor tenía un bug real de parseo que le hacía reportar
"aplicado con éxito" en los 5 archivos de una corrida sin haber ejecutado nada real, pasando
inadvertido hasta que una sesión posterior verificó el esquema real y no encontró los cambios
prometidos.

**Regla derivada**:
- Aplicar siempre los cambios de esquema a través del corredor de migraciones oficial del
  proyecto, incluso bajo presión de tiempo con un script aparte.
- Si de todas formas se aplica un cambio de esquema por fuera de ese corredor (por ejemplo, dentro
  de un script de despliegue de emergencia), registrar manualmente la fila correspondiente en la
  tabla de seguimiento en el mismo momento — nunca dejarlo "para después".
- Después de correr cualquier script de migración o mantenimiento, verificar el estado real contra
  la base de datos (columnas, tablas, conteos) — nunca confiar únicamente en el mensaje de éxito
  que el propio script imprime; un script puede tener un bug de lógica que le haga reportar éxito
  sin haber aplicado nada.

### 12.2 Sincronizar catálogos curados entre entornos: resolver por nombre, nunca por id

Ocurrió repetidamente en el mismo proyecto, en varios catálogos distintos (plantillas visuales,
sets de íconos, texturas de fondo, líneas divisorias, invitaciones de demostración): cuando el
contenido de un catálogo se crea de forma independiente en cada entorno — por ejemplo, subido
manualmente vía un panel admin, no por un seed determinístico compartido — los ids autonuméricos
de cada fila **divergen entre entornos** por tener un historial de creación distinto, aunque el
contenido lógico sea exactamente el mismo.

**Regla derivada**: al sincronizar este tipo de contenido de un entorno a otro, resolver cada
referencia por su **identificador de negocio real** (nombre, título, slug — lo que sea único y
estable en ambos entornos), nunca copiar el id autonumérico directo de un entorno al otro. En la
práctica: exportar del entorno origen usando nombres en vez de ids, y en el entorno destino,
consultar su propia base de datos para resolver esos nombres a sus ids reales antes de aplicar el
cambio — idealmente vía la API real de la aplicación (no con `INSERT`/`UPDATE` SQL directo), para
que también se ejerciten las mismas reglas de negocio y validación que usaría un usuario real.

### 12.3 Windows: nunca pasar texto con acentos como argumento de línea de comandos a un binario nativo

Ocurrió al subir archivos con nombres en español (con acentos/eñes) a través de `curl -F` desde
una terminal de Windows: los caracteres llegaron corrompidos al servidor. Windows convierte los
argumentos UTF-8 a través del codepage de la consola antes de que el binario nativo (`curl.exe`)
los reciba, sin que el propio comando tenga forma de evitarlo desde afuera — no es un bug del
proyecto ni del binario, es una particularidad real del sistema operativo.

**Regla derivada**: en un entorno de desarrollo Windows, para cualquier operación que necesite
pasar texto con caracteres no-ASCII a un proceso nativo (subida de archivos, nombres de recursos),
preferir un script en el mismo lenguaje del proyecto que arme la petición de forma nativa (por
ejemplo, `CURLFile` + `CURLOPT_POSTFIELDS` en PHP) en vez de invocar el binario nativo desde la
terminal — ese script nunca pasa por el argv del shell, así que el texto nunca se corrompe.

## 13. Historial de esta plantilla

- **v1.0 (2026-08-17):** primera versión, extraída del proceso de desarrollo real de un proyecto anterior (14 fases construidas y cerradas siguiendo esta metodología), generalizando cada práctica para que no dependa del dominio de ese proyecto.
- **v1.1 (2026-08-25):** agregada la sección 10 (auditoría global exhaustiva antes de producción), extraída de un caso real donde una revisión de seguridad puntual sobre un solo cambio destapó la necesidad de auditar la plataforma completa — encontrando bugs reales adicionales que ninguna revisión por diff, por sí sola, hubiera detectado.
- **v1.2 (2026-08-27):** agregada la sección 11 (infraestructura externa y páginas legales), y una regla en la sección 7 sobre avisar de inmediato restricciones de tiempo impuestas por proveedores externos — extraídas de un caso real de despliegue (dominio, hosting/VPS, correo transaccional, pasarela de pago, mensajería) donde varias particularidades de configuración de proveedores costaron tiempo real de resolver, y de un requisito de espera de una integración de mensajería que afectó la planeación de negocio del responsable del proyecto.
- **v1.3 (2026-08-29):** agregada la sección 12 (sincronización de esquema y catálogos entre entornos — la tabla de seguimiento de migraciones se desincroniza si se aplica un cambio de esquema por fuera del corredor oficial, sincronizar catálogos curados por nombre y nunca por id, y la particularidad real de Windows al pasar texto con acentos como argumento de línea de comandos), y una regla nueva en la sección 10.3 sobre contrastar una auditoría global contra el propio checklist de seguridad/funcionalidad ya declarado por el proyecto (un tercer tipo de hallazgo: documentación desactualizada porque el trabajo real avanzó más rápido que el documento). Todo extraído de una sesión real de trabajo en un proyecto ya en producción, que incluyó una auditoría exhaustiva de toda la plataforma y varios ciclos de sincronización de contenido curado (plantillas visuales, catálogos de íconos/texturas/divisores, invitaciones de demostración) entre desarrollo y producción. De paso, corregida una numeración interna inconsistente heredada de v1.2 (la sección "11" tenía subsecciones tituladas "12.1"/"12.2").
