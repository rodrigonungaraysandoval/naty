# Modelo de negocio — Manj-AR

> **Documento vivo (base de conocimiento).** Fuente: descripción que Naty compartió el 2026-12-25
> (texto original en la sección 9, sin editar). Los apartados 1–8 la ordenan; lo que **no** dijo Naty
> y es inferencia o propuesta está marcado con **[Propuesta]** o en la lista de preguntas abiertas (§7).
> Cambia solo ante cambios reales del negocio. Complementa a `01_Concepto_General_del_Proyecto.md`.

## 1. Qué es
- Negocio de **jóvenes universitarios** que busca (a) cubrir una necesidad de la comunidad universitaria y
  (b) generar capital para gastos propios.
- Nombre: **Manj-AR** (en la descripción aparece como "MANJAR"). Lema: *Comida con pasión, comida con corazón*.
- **Giro: comida** (confirmado por el responsable del proyecto, 2026-12-25).
- **Dónde:** pasillo emprendedor de la universidad **DCEA GTO**. Venta presencial en un puesto.

## 2. Menú
Los precios **no se han definido**; el prototipo usa precios provisionales claramente marcados.

**Ensaladas** — se entregan con los ingredientes **separados en el contenedor**, para que el cliente vea qué
lleva y para evitar que se mezclen, se aguaden o cambien de sabor.
| Producto | Ingredientes |
|---|---|
| Ensalada rusa | Pollo, papa y zanahoria, con tostadas |
| Ensalada de pollo | Lechuga, pollo a la plancha, jitomate, cebolla, zanahoria, pepino y elote; aderezo a escoger |
| Ensalada con pasta | Lechuga, pepino, jitomate, pasta y pollo a la plancha; aderezo a escoger |

**Postres** — la carlota y el flan, en contenedor alargado, pequeño y fácil de transportar; las galletas, en
paquete de 5 a 7 piezas dentro de una bolsa de celofán.
| Producto | Presentación |
|---|---|
| Carlota | Contenedor pequeño |
| Flan | Contenedor pequeño |
| Galletas de queso crema | Paquete de 5–7 piezas, bolsa de celofán |

**Bebidas** — **en proceso de aprobación** (no se pueden ofrecer todavía): limonada tradicional y limonada
de frutos rojos. En la app aparecen como "Próximamente".

## 3. Experiencia de compra
- Cada empaque lleva la **etiqueta con el logo** y una **frase** (de algún autor o de motivación) para que el
  cliente se sienta querido y conozca la marca.
- Por **cada compra, un sticker** (para la computadora, el celular o para regalar). Objetivo: que un mal día
  se alivie con un pequeño detalle, y que el cliente identifique a la marca.

## 4. Registro y tarjeta de lealtad
Flujo descrito por Naty:
1. Al **entregar el pedido**, se le da al cliente un **QR** para que se **registre con su nombre y correo**
   (así se registra su compra).
2. **Por registrarse: 1 sello de regalo.**
3. **Por cada compra de $50 o más: 1 sello.**
4. **Con 8 sellos:** regalo de **cualquier producto** del menú **o 50 % de descuento en su siguiente compra**.
5. **Cumpleaños (opcional)** al registrarse: el día de su cumpleaños el cliente pasa al puesto y recibe un detalle.

## 5. Control de ventas (administración)
- Al registrar la compra de un cliente, quien atiende **captura el monto**.
- Al **final del día** se compara lo registrado en el sistema contra el efectivo de la **caja chica**, para
  llevar control de las ventas.

## 6. Instagram
- Se abrirá una página de Instagram; en el puesto habrá el **QR del perfil** para que los clientes vean el
  menú desde su teléfono, conozcan la marca, los procesos y las promociones.
- Es un canal **externo** a la app: la app solo necesita enlazarlo (la URL aún no existe).

## 7. Implicaciones para el producto y preguntas abiertas
Qué significa esto para la PWA (**[Propuesta]**, a validar con Naty):

| Tema | Implicación | Estado |
|---|---|---|
| Catálogo | Menú pequeño (8 productos), con estado "próximamente" para las bebidas | Hecho en el prototipo |
| Lealtad | Es el **módulo central**: reglas exactas del §4 | Prototipo con las reglas reales |
| Registro | Solo **nombre + correo** (+ cumpleaños opcional), llegando desde un QR del puesto. Sin contraseña obligatoria | Prototipo; decidir cómo se identifica al cliente después (ver preguntas) |
| Registro de compras | Pantalla del vendedor para capturar el **monto** y sumar sello | Prototipo ("Vista de Naty") |
| Corte del día | Total registrado vs. caja chica | Prototipo |
| Pedidos en línea | La venta es **presencial**; un pedido anticipado para recoger **no fue mencionado** | **Por confirmar**; el carrito del prototipo se queda como "pedido por WhatsApp" |
| Citas/reservas | No aplica a un puesto de comida | Propuesta: descartar la Fase 7 |
| Pagos en línea | No mencionados; se cobra en el puesto | Fuera del alcance |
| Notificaciones push | Útiles para avisar sellos/recompensa/cumpleaños; no críticas | Se evalúa al llegar a esa fase |
| Privacidad | Se capturan datos personales de **estudiantes** (nombre, correo, cumpleaños): aviso de privacidad y consentimiento verificable desde el primer registro | Pendiente en Fase 2 |

**Preguntas abiertas para Naty**
1. **Precios** de cada producto.
2. **Aderezos** disponibles ("a escoger"): ¿cuáles? ¿se elige al pedir o en el puesto?
3. ¿Se quiere **pedido anticipado** desde la app (recoger en el pasillo) o solo registro/lealtad/menú?
4. ¿Cómo se **identifica al cliente en compras posteriores**: el cliente muestra **su QR personal** (propuesta del
   prototipo) o el vendedor lo **busca por nombre/correo**?
5. ¿Quién puede **registrar ventas**: solo Naty o también otros integrantes del equipo (rol colaborador)?
6. **Recompensa de 8 sellos:** ¿el cliente elige entre producto gratis y 50 %? ¿El 50 % aplica a cualquier compra?
   ¿Los sellos caducan?
7. ¿La compra mínima de $50 es **por ticket** (suma de productos) o por producto? ¿Se puede ganar más de un
   sello por una compra grande?
8. **Frases del empaque:** ¿quién las elige y se muestran también en la app?
9. **URL de Instagram** cuando exista; dominio propio para la app.
10. Horarios y días de venta del pasillo (para mostrarlos en la app).

## 8. Notas de planeación
- **Aviso de planeación:** hay una dependencia externa — la **aprobación de las bebidas** por parte de la
  universidad. El menú de la app ya la refleja como "próximamente"; cuando se apruebe, solo cambia el estado.
- El puesto necesita **QR impresos** (registro y, más adelante, Instagram); el QR de registro apunta a una URL
  de la app, por lo que el **dominio definitivo** debe fijarse antes de imprimirlos.

## 9. Texto original de Naty (2026-12-25, sin editar)
> Este negocio es desarrollado por jóvenes universitarios para satisfacer las necesidades de la comunidad
> universitaria y al mismo tiempo generar capital para gastos propios. Este negocio se llama "MANJAR", se
> implementará en el pasillo emprendedor de la universidad DCEA GTO, el cual dará a conocer la venta de
> ensaladas, postres y bebidas (en proceso de aprobación) de la siguiente manera:
> **Ensaladas:** Ensalada rusa (pollo, papa y zanahoria, con tostadas) · Ensalada de pollo (lechuga, pollo a la
> plancha, jitomate, cebolla, zanahoria, pepino y elote, con un aderezo a escoger) · Ensalada con pasta (lechuga,
> pepino, jitomate, pasta y pollo a la plancha con aderezo a escoger). Las ensaladas estarán en el contenedor
> separadas para que los clientes puedan visualizar qué es lo que lleva y al mismo tiempo evitar que se combine
> y se aguade o cambie de sabor.
> **Postres:** Carlota · Flan · Galletas de queso crema. Las galletas se venderán en paquete de 5-7 pz en una
> bolsa de celofán, los otros postres se venderán en un contenedor alargado y pequeño que sea fácil de transportar.
> **Bebidas (en proceso de aprobación):** Limonada tradicional · Limonada de frutos rojos.
> **Venta:** Se tiene la idea de que en el empaque de cada producto poner la etiqueta del logo y una frase ya sea
> de algún autor o una frase de motivación para que nuestros clientes se sientan queridos y conozcan. Al igual que
> por cada compra se dará un sticker, para que lo peguen en su compu, en su cel o lo regalen a alguien más. Esto con
> el objetivo de que si llegan a tener un mal día al menos un pequeño detalle los anime y al mismo tiempo nos
> identifiquen. Se piensa también de que en el puesto a la hora de entregar el pedido nosotros darles un QR en el
> cual puedan registrarse con su nombre y correo de esta manera nosotros registramos su compra y se pondrá en una
> tarjeta de fidelidad en la cual por registrarse le regalamos un sello y por cada compra mínima de $50 le damos un
> sello, para cuando junten los 8 sellos nosotros le damos de regalo cualquier producto de los que ofrecemos, o un
> 50% en su siguiente compra. Al mismo tiempo yo al registrar su compra pueda yo poner el monto de la compra para
> al final del día comparar lo registrado con lo que hay en caja chica para yo llevar un control sobre las ventas,
> a la hora del registro que se pueda poner el cumpleaños de manera opcional para que nuestros clientes el día de
> su cumpleaños vayan y reciban un detalle por parte de nosotros. También se abrirá una página de Instagram el
> cual tendremos el QR del perfil en el puesto para que los clientes puedan ver el menú que ofrecemos desde su
> teléfono, para que conozcan la marca, los procesos así como nuestras promociones.
