# Identidad visual — Manj-AR

> **Documento operativo** (se actualiza bajo pedido, no ligado al cierre de fases). **Versión 2.0 — 2026-12-25**:
> reemplaza a la v1 (logo anterior de cuadros de confeti, ya archivado en `brand/archivo/`). Derivada del
> rediseño del logotipo entregado por Naty. Toda interfaz nueva (PWA, panel, app Flutter) debe seguirlo.
> Implementación: `public/assets/css/app.css` (variables `:root`). Archivos de marca: `brand/README.md`.

## 1. Esencia
- **Nombre:** Manj-AR (con guion y "AR" en mayúsculas). **Lema:** *Comida con pasión, comida con corazón.*
- **Giro:** comida (ensaladas, postres y bebidas) para la comunidad universitaria. Ver `03_Modelo_de_Negocio_Manjar.md`.
- **Personalidad:** fresca, cercana y amable; letras redondeadas, una **hoja** (ingredientes frescos) y el
  contraste verde / naranja (lo fresco + la pasión).

## 2. Logotipo: variantes y cuándo usarlas
Todas están en `brand/limpios/` con transparencia real (versión de trabajo) y en
`public/assets/img/brand/` (webp optimizado para la web).

| Variante | Archivo web | Úsala para |
|---|---|---|
| **Principal** (horizontal, a color, con lema) | `manjar-principal.webp` | Fondos claros: documentos, páginas internas |
| **Wordmark** (sin lema) | `manjar-wordmark.webp` | **Encabezado de la app** (el lema no se lee a esa altura) |
| **Vertical** (hoja arriba) | `manjar-vertical.webp` | Pantallas de carga, etiquetas, carteles, redes |
| **Monocromático** (tinta) | solo en `brand/limpios/` | Impresión a una tinta, sellos, stickers, etiquetas de empaque |
| **Monocromático claro** (blanco) | `manjar-claro.webp` | Sobre **verde** o naranja: portada de la app, empaques de color |
| **Isotipo** (M con hoja) | `manjar-isotipo.webp`, íconos | Ícono de la app, favicon, avatar de redes |

Reglas:
- Usar la variante a color solo sobre **blanco o fondos muy claros**; sobre verde, naranja u oscuro, la **clara**.
- Zona libre alrededor: al menos la altura de la letra "a". Tamaño mínimo del wordmark: 100 px de ancho en
  pantalla (sin lema); con lema, 220 px.
- No deformar, recolorear, girar ni agregar sombras o contornos. El isotipo no se usa junto al logotipo completo.
- Ícono de la app: isotipo a sangre sobre el verde (el M ocupa el 80 % central, zona segura *maskable* de Android);
  en iOS se entrega sin esquinas (el sistema las redondea).

## 3. Paleta
Medida sobre los píxeles de las variantes limpias.

| Rol | Variable | Hex | Uso |
|---|---|---|---|
| **Verde Manj-AR** | `--green` | `#226724` | Color principal: títulos, botones primarios, enlaces, ícono |
| Verde oscuro | `--green-dark` | `#1A521C` | Hover/activo del verde |
| **Naranja "AR"** | `--orange` | `#FD663B` | Acento: botón de acento, números de pasos, avisos. **Solo relleno** |
| Naranja (texto) | `--orange-text` | `#C43200` | Cuando el naranja debe ser texto sobre blanco (≥ 4.5 : 1) |
| **Hoja** | `--leaf` | `#65B83A` | Confirmaciones, estados "ok"; hoja del isotipo |
| Hoja del logotipo | `--leaf-logo` | `#46972D` | Solo decorativo |
| Tinta | `--ink` | `#1E1E1E` | Texto general (es la tinta de la variante monocromática) |
| Texto atenuado | `--muted` | `#546054` | Descripciones |
| Papel | `--paper` | `#FFFFFF` | Fondo |
| Tinte verde | `--tint-green` | `#EEF6EA` | Tarjetas de aviso, corte del día |
| Tinte naranja | `--tint-orange` | `#FFF0E8` | Avisos cálidos, miniaturas de postres |
| Tinte limón | `--tint-lemon` | `#FFF6CC` | Miniaturas de bebidas, "próximamente" |
| Línea | `--line` | `#D5E3CE` | Bordes suaves |

### Contraste (WCAG AA, calculado)
- Blanco sobre verde 7.0 : 1 ✔ · Verde sobre blanco 7.0 : 1 ✔ · Tinta sobre naranja 5.6 : 1 ✔ · Tinta sobre hoja 6.7 : 1 ✔
- **Blanco sobre naranja: 3.0 : 1 ✘** → los botones naranja llevan **texto de tinta**, nunca blanco.
- **Naranja `#FD663B` sobre blanco: 3.0 : 1 ✘** → no usar como color de texto; usar `--orange-text`.
- Verde sobre naranja 2.4 : 1 ✘ → no combinarlos texto-sobre-fondo.
- Color nunca como única señal: siempre ícono o texto ("Agotado", "Próximamente").

## 4. Tipografía
Dos familias, **servidas en local** (sin CDN; `public/assets/fonts/*.woff2`, funcionan sin conexión).

| Rol | Familia | Peso | Uso |
|---|---|---|---|
| Títulos, botones, cifras destacadas | **Fredoka** | 600 | `h1`–`h6`, botones, total, corte del día. Redondeada: hermana de las letras del logotipo |
| Cuerpo de texto | **Nunito** | 400 y 700 | Párrafos, formularios, descripciones; el 700 para énfasis |

`font-display: swap`; precarga de Fredoka 600 y Nunito 400. Respaldo: Trebuchet MS / pila del sistema.
El lema del logotipo está dibujado en una geometría tipo Quicksand; **en la app el lema no se compone como texto
con otra fuente**: se usa dentro de la imagen del logotipo.

## 5. Forma y componentes
- **Esquinas redondeadas** (botones tipo píldora, tarjetas de 1 rem): eco de las letras redondeadas.
- **Bordes suaves** de 1 px en `--line`; sombra mínima. El único borde de acento fuerte es el aviso de instalación
  (borde izquierdo naranja).
- **Botones:** primario = verde con texto blanco; acento = naranja con texto de tinta (para el llamado más importante
  de una pantalla, p. ej. "Ver el menú" sobre la portada verde); confirmación = hoja con tinta; secundario = contorno verde.
- **Portada:** bloque verde con el logotipo claro y el llamado a la acción en naranja.
- **Miniaturas de producto:** fondo en tinte por categoría (ensaladas: verde; postres: naranja; bebidas: limón) con
  ícono FontAwesome en verde.
- **Tarjeta de lealtad:** sellos en forma de **hoja** (círculo verde con `fa-leaf`); el **octavo** es el regalo
  (naranja, `fa-gift`).
- **Navegación inferior:** blanca; la pestaña activa en verde con barra superior.
- **Íconos:** FontAwesome 6 (regla del proyecto), con significado.
- **Movimiento:** mínimo; la animación del visor respeta `prefers-reduced-motion`.

## 6. Voz
Cercana, tuteo, cálida y breve ("Regístrate y te regalamos 1 sello"). Sin tecnicismos. La frase de cada empaque
(Naty) puede ser de autor o de motivación; la app las puede reutilizar (ver preguntas abiertas en el modelo de negocio).

## 7. Pendientes y recomendaciones
1. **Archivos vectoriales:** los logotipos llegaron como PNG; la transparencia de `principal` e `isotipo` venía
   dañada (ver `brand/README.md`) y se reconstruyó. Si el diseñador tiene los originales en **SVG/PDF/AI**, usarlos
   como fuente y sustituir los PNG limpios: nitidez perfecta a cualquier tamaño.
2. El lema del logotipo se ve en una tipografía distinta de la del cuerpo; es intencional (parte del logo).
3. Definir impresos: etiqueta del empaque (variante **monocromática** o a color), sticker (isotipo), QR del puesto.
4. Fotografía de producto: cuando existan, sustituyen a las miniaturas de ícono (mismo radio y borde suave).
