# SlideElements

Los elementos visuales y las maquetas de slide del mediakit 2027 (**v7**, claro y oscuro). Son piezas de PowerPoint construidas por el generador de `08_presentaciones/generador/`; no son clases de `wemass.css`. Los recortes del mediakit no se publican; se describen en `05_ui/exposicion.html`. Reglas generales en [SlideLayout](SlideLayout.md), D-38, D-39 y D-40.

Todos los colores salen de `02_tokens/tokens.json` por el tema; el generador no escribe colores propios salvo los halos de fondo. Los números de slide son los de la v7.

| Elemento | Recorte | Slide | Tokens y reglas | En el generador |
|---|---|---|---|---|
| **Cabecera y bloque titular** | `cabecera-titular` | 2 | Logotipo, filete vertical y descriptor; a la derecha, la sección de la slide en `accentText` con viñeta. Titular Light a una línea con la línea verde detrás, a 1 px bajo el trazo más bajo (D-43); entradilla en `ink-muted`. Sin antetítulo sobre el titular | `chrome`, `headline`, `content` |
| **Pie con SlideNav** | `pie-navegacion` | 2 | Secciones centradas, la actual en `ink` con barra verde de 3 px; número de página abajo a la derecha | `chrome` |
| **Lista numerada** | `lista-numerada` | 2 | Número grande en Montserrat y `accentText`, título SemiBold, texto en `ink-muted`; filete `divider` entre filas | cuerpo de la slide 2 |
| **Columnas centradas** | `columnas-centradas` | 4 | Icono suelto en `ink` (sin cuadrado), palabra en Light grande, texto centrado; frase final en `accentText` | cuerpo de la slide 4 |
| **Dos columnas** | `dos-columnas` | 5 | Izquierda y derecha separadas por un filete vertical; etiquetas en `accentText`; recuadro final con línea `accent` y sin relleno | `iconText`, `vline`, `chip` |
| **Fotos con rótulo** | `fotos-rotulo` | 7 | Fotos a ras con velo inferior y el texto encima; sin iconos en la misma slide | `imageSlot` (`shade`) |
| **Cifras sobre eje** | `cifras-eje` | 8 | Eje con nodos cuadrados `accent`; icono pequeño en `ink`, cifra Montserrat (`kpi`) con su barra, etiqueta en `meta`, fuente en cursiva | `station`, `kpi` |
| **Proceso con flechas** | `proceso-flechas` | 13 | Eje con nodos, numeral Montserrat y flecha `accent` entre fases | `station`, `icon` |
| **Cifras y pastillas** | `cifras-pastillas` | 16 | Pastillas en `gradient` (D-40), cifras clave y puntos sin icono | `kicker`, `kpi`, `iconItem` |
| **Matriz de soluciones** | `matriz` | 15 | Categorías por color con leyenda arriba; texto en `ink` | `CAT` (slide 15) |
| **Tarjetas de catálogo** | `tarjetas-catalogo` | 17 | Imagen a ras, la línea verde bajo la tarjeta entera, no bajo la imagen | `panel`, `crop`, `hline` |
| **Tarjeta de formato exclusivo** | `tarjetas-formato` | 18 | Como la de catálogo; W+ en cuadrado `accent` montado en la esquina de la imagen; métricas en mayúsculas | `panel`, `rect`, `hline` |
| **Posts de social** | `posts-social` | 20 | Capturas reales del feed agrupadas por editor, con filete `divider` bajo el grupo | `addImage` |
| **Tarjetas de estrategia** | `tarjetas-estrategia` | 24 | Imagen a ras, número en cuadrado `accent`, pastillas planas en `surface-strong` y «Pack 2027» como texto en `accentText`, sin caja | `imageSlot`, `rect`, `measure` |
| **Hoy → 2027** | `hoy-2027` | 25 | Dos columnas con flecha; mix y pack como texto, sin iconos ni bloque; línea «Medimos» como texto bajo un filete, sin caja ni barra lateral | cuerpo de las slides 25–28 |
| **Mockup de dispositivos** | `mockup-dispositivos` | 30 | TV, portátil y móvil planos con piezas reales y rótulo «Ilustrativo»; la línea baja al pie | slide 30 |

## Maquetas

Slides completas por tipo, en la subcarpeta `maquetas/` de los recortes: portada (1), lista (2), tres columnas (4), dos columnas (5), portadilla (6), fotos y pasos (7), cifras (8), cuadrantes (10), proceso (13), matriz (15), producto (16), catálogo (17), social (20), estrategias (24), hoy → 2027 (25) y cierre (30).

- **Portada y cierre**: sin cabecera ni pie; la línea verde no va bajo el titular, baja al pie a todo lo ancho.
- **Portadilla**: sin foto ni antetítulo; «SECCIÓN n» arriba a la derecha; número gigante en Montserrat con transparencia; titular sin línea; cifras clave.

## Reglas comunes

- Sin radios, sin sombras, sin bordes en las tarjetas del contenido; el contenido se agrupa con espacio y alineación (D-40).
- Viñetas y nodos, cuadrados y en `accent`.
- El verde no se usa como texto en tema claro: va en `ink` (`accentText` en el generador).
- El texto sobre `gradient` es `on-gradient` en los dos temas.
- Una imagen dentro de una tarjeta va a ras y la línea verde va bajo la tarjeta entera; nunca bajo una imagen.
- Si hay fotos, no hay iconos en la misma slide; pocos iconos en general, y sueltos en `ink` mejor que en cuadrado.
- Sin barra lateral verde en ningún bloque: el texto destacado va sin caja, con un filete encima si hace falta separarlo.
- Sin bloques grandes en degradado: el mensaje destacado va en texto (`ink` o `accentText`).
- Titulares sin punto final.
- Imágenes de apoyo, solo si aportan; desde la v7 el mediakit no lleva ninguna.

## Lo que no cubre

Tablas y gráficos de datos, citas y listas largas no tienen elemento propio todavía; hoy se resolverían con el tipo de contenido más cercano. Es un hueco conocido para el flujo de convertir ppts ajenos.
