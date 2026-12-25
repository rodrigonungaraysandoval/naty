# Identidad visual — Manj-AR

> **Documento operativo** (se actualiza bajo pedido, no ligado al cierre de fases). Derivado del logo
> compartido por Naty: `docs/Manj-AR.jpeg` (JPEG de 1600 × 919 px). Versión 1.0 — 2026-12-25.
> Toda interfaz nueva (PWA, panel de Naty, futura app Flutter) debe seguir este documento.
> La implementación vive en `public/assets/css/app.css` (variables `:root`).

## 1. Esencia de la marca
- **Nombre:** Manj-AR. **Lema:** *Comida con pasión, comida con corazón.*
- **Giro:** comida (deducido del lema; **por confirmar con Naty**: restaurante, comida por encargo, etc.).
- **Personalidad:** artesanal, alegre, con carácter; geométrica y ordenada (letras de trazos rectos) pero
  juguetona (cuadros de color tipo confeti).
- **Motivo gráfico:** el **cuadro de confeti** — un rectángulo pequeño con relleno pastel y borde de tinta —
  y la **línea dorada con cinco cuadritos** que cierra el logo. Se repite en botones, miniaturas, sellos y
  separadores.

## 2. Logo
| Archivo | Uso |
|---|---|
| `docs/Manj-AR.jpeg` | Original entregado por Naty (fuente; no se modifica) |
| `public/assets/img/manjar-wordmark.webp` | Logotipo recortado (900 px de ancho) para encabezado y portada |
| `public/assets/icons/icon-*.png`, `apple-touch-icon.png` | Ícono de la app: la **M** con sus cuadros, sobre blanco |

Reglas de uso:
- Siempre sobre **fondo claro**. El archivo tiene fondo blanco; sobre otro fondo claro se funde con
  `mix-blend-mode: multiply` (ya aplicado). **No usar sobre fondos oscuros ni de color** hasta contar con una
  versión con transparencia.
- Zona libre alrededor: al menos la altura de la letra "a" minúscula.
- No deformar, no recolorear, no agregar sombras. Tamaño mínimo en pantalla: 2.5 rem de alto (≈ 40 px).
- El ícono usa la **M** porque el logotipo completo no es legible a 48 px. En el ícono *maskable* la M ocupa el 46 %
  central (zona segura de Android).

## 3. Paleta de color
Extraída de los píxeles del logo (valores medianos por grupo de color).

| Rol | Nombre | Hex | Uso |
|---|---|---|---|
| Tinta | `--ink` | `#080707` | Texto, bordes (2 px), íconos |
| Tinta suave | `--ink-soft` | `#262626` | Lema, texto secundario fuerte |
| Papel | `--paper` | `#FFFFFF` | Fondo general |
| Dorado | `--gold` | `#B0A276` | Línea decorativa (**no para texto**) |
| Dorado texto | `--gold-text` | `#83764C` | Texto dorado (4.5 : 1 sobre blanco) |
| Naranja | `--c-naranja` | `#F18A6D` | **Color de acción**: botón principal |
| Amarillo | `--c-amarillo` | `#FDE88E` | Avisos, miniaturas, sellos |
| Rosa | `--c-rosa` | `#FB9BCB` | Acento, globo del carrito |
| Azul | `--c-azul` | `#9EB6F4` | Acento |
| Verde | `--c-verde` | `#C2FCA8` | Confirmaciones, acento |
| Acento enlaces | `--accent` | `#D73F15` | Enlaces y detalles sobre blanco (naranja oscuro derivado) |
| Texto atenuado | `--muted` | `#5C5757` | Descripciones |

### Reglas de contraste (WCAG AA, calculado)
- **Los pasteles nunca llevan texto blanco ni se usan como color de texto.** Texto sobre ellos: tinta.
  Tinta sobre naranja 8.2 : 1 · amarillo 16.4 · rosa 10.2 · azul 10.0 · verde 17.0.
- Tinta sobre blanco 20.1 : 1. `--accent` sobre blanco 4.55 : 1 (solo para enlaces y texto ≥ 14 px).
- Botones: relleno pastel + **borde de tinta de 2 px** + texto de tinta (así lo dibuja el propio logo).
  Botón primario = naranja; secundario = contorno de tinta; confirmación = verde.
- Color nunca como única señal (siempre ícono o texto: p. ej. "Agotado").

### Asignación de color por categoría
Las miniaturas de producto rotan los cinco pasteles según `categoria_id % 5`
(naranja, amarillo, rosa, azul, verde). Los sellos de la tarjeta rotan igual.

## 4. Tipografía
Dos familias, ambas **servidas en local** (sin CDN, funcionan sin conexión; archivos `woff2` en
`public/assets/fonts/`).

| Rol | Familia | Peso | Uso |
|---|---|---|---|
| Títulos y botones | **Josefin Sans** | 600 | `h1`–`h6`, botones, nombres de producto. Geométrica y de trazos rectos, afín al logotipo |
| Lema y citas | **Cormorant Garamond** *cursiva* | 500 | Lema, frases de marca. Evoca la letra cursiva del lema |
| Cuerpo de texto | Pila del sistema (Bootstrap) | 400 / 600 | Párrafos, formularios y descripciones: máxima legibilidad y cero peso extra |

Escala: base 16 px; títulos de pantalla `h4` (≈ 1.5 rem); lema de portada 1.45 rem. `font-display: swap` y
precarga de Josefin Sans para no retrasar la primera pantalla.
Alternativa de respaldo en cada pila: Trebuchet MS / Georgia.

## 5. Forma, espacio y componentes
- **Esquinas:** radio pequeño (`.5 rem`); el logo es rectilíneo, nada de píldoras grandes.
- **Bordes:** 2 px de tinta en tarjetas, campos y botones; sin sombras difusas. Único uso de sombra: el aviso
  de instalación con sombra dura naranja (`4px 4px 0`).
- **Navegación inferior:** fondo blanco, borde superior de tinta; la pestaña activa lleva una marca naranja con
  borde de tinta.
- **Encabezado:** logo sobre blanco, línea dorada inferior. Altura fija (evita saltos de diseño).
- **Separador de marca:** línea dorada con cinco cuadritos (`.brand-divider`), bajo el lema.
- **Íconos:** FontAwesome 6 en tinta; solo con significado (regla del proyecto).
- **Movimiento:** mínimo; la animación del visor de escaneo respeta `prefers-reduced-motion`.

## 6. Pendientes y recomendaciones
1. **Pedir a Naty el logo original** en vector (SVG/PDF/AI) o PNG con fondo transparente, ≥ 2000 px. Con eso:
   usar el logo sobre cualquier color, mejorar la nitidez en pantallas de alta densidad y evitar el truco de
   `multiply`. El JPEG actual tiene ruido de compresión alrededor de los trazos.
2. Confirmar con Naty el **giro** (hoy "comida") y si el nombre se escribe siempre **Manj-AR** (con guion y "AR" en
   mayúsculas).
3. Confirmar que los cinco colores del confeti son los oficiales de la marca (se tomaron del JPEG; pueden
   variar ligeramente por la compresión).
4. Definir si se quiere una versión del logo para fondo oscuro (modo oscuro / pantalla de carga).
5. Imágenes de platillos: cuando existan, las miniaturas de ícono se sustituyen por fotos (mismo borde de tinta).
