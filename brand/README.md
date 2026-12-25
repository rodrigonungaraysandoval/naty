# brand/ — archivos de marca de Manj-AR

> Documento de referencia: `docs/identidad-visual.md`. Esta carpeta **no se publica**; solo `public/` se sirve.

| Carpeta | Contenido |
|---|---|
| `originales/` | Las 5 variantes **tal como las entregó Naty** (2026-12-25), sin tocar. Solo renombradas a ASCII |
| `limpios/` | Versiones de trabajo en PNG con **transparencia real**, recortadas al contenido. Fuente para generar todo lo demás |
| `archivo/` | Logotipo anterior (v1, cuadros de confeti), retirado el 2026-12-25 |

## Procedencia de cada archivo `limpios/`
| Archivo | Origen | Qué se hizo |
|---|---|---|
| `manjar-principal.png` | `originales/manjar-principal.png` | Se eliminó la **bruma** de baja opacidad que rodeaba los trazos (conservando solo lo opaco y su borde suavizado); color del borde tomado del trazo más cercano |
| `manjar-isotipo.png` | `originales/manjar-isotipo.png` | **Reconstruido**: el cuadro verde tenía alfa ≈ 15 con manchas casi transparentes (de ahí la "bruma blanca"). Se segmentaron por color la M, la hoja y la gota, y se colocaron sobre un cuadro redondeado verde sólido (`#226724`) con esquinas transparentes |
| `manjar-isotipo-sangrado.png` | derivado del isotipo | Cuadrado sin esquinas redondeadas, M y hoja reducidos al 80 % central: íconos *maskable* de Android y de iOS |
| `manjar-vertical.png` | `originales/manjar-vertical.png` (fondo blanco) | Fondo blanco → transparente (alfa por saturación del color; el trazo blanco interno de la hoja queda calado) |
| `manjar-monocromatico.png` | `originales/manjar-monocromatico.png` (tinta sobre blanco) | Fondo → transparente; tinta uniforme `#1E1E1E` |
| `manjar-monocromatico-claro.png` | `originales/manjar-monocromatico-claro.png` (blanco sobre verde) | Fondo verde → transparente; logotipo en blanco puro. Sirve sobre cualquier color oscuro |

Versiones para la web (webp optimizado), en `public/assets/img/brand/`, y los íconos de la PWA en
`public/assets/icons/` (192, 512, *maskable* 512 y `apple-touch-icon`) se generan a partir de `limpios/`.

## Si llega una versión nueva del logotipo
1. Dejar la entrega, sin tocar, en `originales/`.
2. Regenerar `limpios/` (si trae transparencia correcta basta con recortarla) y de ahí los webp y los íconos.
3. **Subir la versión del service worker** (`public/sw.js`) para que los celulares descarguen los archivos nuevos.
4. Actualizar `docs/identidad-visual.md` si cambian colores o variantes.
