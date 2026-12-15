# SlideElements

Los 17 elementos visuales de las slides del mediakit 2027 (v6, claro y oscuro). Son piezas de PowerPoint construidas por el generador de `08_presentaciones/generador/`; no son clases de `wemass.css`. Los recortes del mediakit no se publican; se describen en `05_ui/exposicion.html`. Reglas generales en [SlideLayout](SlideLayout.md), D-38, D-39 y D-40.

Todos los colores salen de `02_tokens/tokens.json` por el tema; el generador no escribe colores propios salvo los halos de fondo. Los números de slide son los de la v6.

| Elemento | Recorte | Slide | Tokens y reglas | En el generador |
|---|---|---|---|---|
| **Portada** | `portada` | 1 | Sin cabecera ni pie. Titular Light, eyebrow, entradilla en `ink-muted`; imagen a la derecha fundida solo por la izquierda; `ghost` de fondo | primera slide de `build.js` (eyebrow, titular); `bleedImage` |
| **Divisoria** | `divisoria` | 6 | Número gigante (`ghost`) con transparencia, titular con línea verde, cifras clave, imagen lateral, pie con secciones | `divider` |
| **Imagen de apoyo a sangre** (D-39) | `imagen-a-sangre` | 9 | De arriba abajo y hasta el borde, sin línea verde y detrás de todo; se funde con `bg` por el lado del contenido y, con cabecera y pie, arriba y abajo | `bleedImage` |
| **Cabecera y bloque titular** | `cabecera-titular` | 3 | Logotipo, filete vertical y descriptor; meta con página a la derecha. Titular Light a una línea con la línea verde a ~0,3 em; entradilla en `ink-muted` | `chrome`, `headline`, `eyebrow` |
| **Pie con SlideNav** | `pie-navegacion` | 3 | Secciones centradas; la actual en `ink` con barra verde de 3 px | `chrome` |
| **Entrada con icono** | `fila-iconos` | 3 | Icono en cuadrado con `gradient` (D-38) junto al título; texto en `ink-muted`. Columnas sin caja | `iconTile`, `iconItem` |
| **Cifras sobre eje** | `cifras-eje` | 8 | Eje con nodos cuadrados `accent`; cifra en Montserrat (`kpi`), etiqueta en `meta`, descripción y fuente en cursiva | `station`, `kpi` |
| **Pastillas de atributo** | `pastillas` | 16 | Relleno `gradient`, texto `on-gradient`; rectas y sin borde (D-40) | `chip`, `chips`, `kicker` |
| **Bloque destacado en degradado** (D-38) | `bloque-degradado` | 11 | Todo el bloque en `gradient`, texto `on-gradient`. Uno por fila o grupo | `gradBlock` |
| **Barra destacada en verde** | `barra-destacada` | 5 | Fondo `accent`, texto `on-accent` (nunca blanco), mayúsculas con tracking | cuerpo de la slide 5 |
| **Tarjeta de formato con «Exclusivo»** | `tarjetas-formato` | 18 | Superficie `surface` sin borde; imagen a ras con línea verde debajo; etiqueta «Exclusivo» sobre `accent`; W+ sin bloque; métricas en mayúsculas | `imageSlot`, `chip` |
| **Matriz de soluciones con leyenda** | `matriz` | 15 | Categorías por color (base, novedad, estrategias, estudios) con leyenda arriba; texto en `ink` | `CAT` (slide 15) |
| **Tarjeta con pack** | `tarjetas-pack` | 24 | Imagen a ras, número con icono, chips de canal y un bloque `accent` «Pack 2027» por tarjeta | `imageSlot`, `chips` |
| **Línea destacada «Medimos»** | `barra-medimos` | 27 | Barra `accent` a la izquierda; frase en `ink`, primera palabra en SemiBold | cuerpo de la slide 27 |
| **Fila de imágenes con línea verde** | `marcos-imagen` | 7 | Imágenes a ras, cada una con su línea verde debajo y su entrada con icono | `imageSlot`, `iconItem` |
| **Tarjetas planas de oferta** | `tarjetas-modo` | 5 | `surface` sin borde ni radio; etiqueta, título con icono y texto en `ink-muted` | cuerpo de la slide 5 |
| **Pasos numerados sobre eje** | `pasos-numerados` | 13 | Numeral Montserrat bajo eje con nodos cuadrados `accent`; título en mayúsculas, texto en `ink-muted` | `station`, `hline` (slides 8 y 13) |

## Reglas comunes

- Sin radios, sin sombras, sin bordes en las tarjetas del contenido; el contenido se agrupa con espacio y alineación (D-40).
- Viñetas y nodos, cuadrados y en `accent`.
- El verde no se usa como texto en tema claro: va en `ink` (`accentText` en el generador).
- El texto sobre `gradient` es `on-gradient` en los dos temas.
- Una imagen dentro de una tarjeta va a ras; la imagen de apoyo a sangre no lleva línea.

## Lo que no cubre

Tablas y gráficos de datos, citas y listas largas no tienen elemento propio todavía; hoy se resolverían con el tipo de contenido más cercano. Es un hueco conocido para el flujo de convertir ppts ajenos.
