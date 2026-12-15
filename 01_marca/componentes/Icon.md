# Icon

Iconografía oficial: **Lucide** (https://lucide.dev/icons/), iconos de línea con licencia ISC.

**Versión fijada:** `lucide-static@1.52.0` (SVG sueltos y sprite), o `lucide` / `lucide-react` en la misma versión para código. Ejemplo: `https://unpkg.com/lucide-static@1.52.0/icons/headphones.svg`. Fija siempre la versión exacta; actualízala en bloque.

**Estilo de marca.**
- Trazo **1.5**, extremos y uniones redondeados, sin relleno.
- Tamaños: 24 px por defecto, 20 px en botones, chips y dentro de `wm-icontile`, 16 px en ayuda y tablas, 32 px como máximo en slides a 1920.
- Color `currentColor`: `ink` en interfaz; como acento, `brand-green` en los dos temas, siempre junto a texto.
- Icono a la izquierda del texto con gap de 6–8 px; en botones, a la derecha (`arrow-right`). **Nunca en una línea propia.**

**Contenedor cuadrado.** Para iconos de entrada de bloque (canal, estudio, argumento), el icono va en `span.wm-icontile`: cuadrado de 48 px (32 px con `--sm`), fondo `surface-strong`, icono verde de 20 px, sin radio. Siempre al lado del título. El círculo está pendiente de prueba.

**Vocabulario recomendado.** Canales: `monitor-smartphone`, `headphones`/`podcast`/`radio`, `tv`, `play`. Producto: `layers`, `target`, `chart-column`, `users`, `shield-check`, `globe`. Estados: `circle-check`, `info`, `triangle-alert`, `circle-x`, siempre con la palabra al lado.

**Lo que aporta el consumidor.** El SVG de Lucide inline (con `class="wm-icon"`, `wm-icon--sm` o `wm-icon--xs` y `aria-hidden="true"` cuando acompaña a texto) o el componente de `lucide-react`. Un icono solo, sin texto, lleva `aria-label`.

**No.** No mezclar con otros sets (Material, Font Awesome, emoji); no dibujar iconos propios salvo el símbolo W+, que no es un icono.

**Motor CSS.** En webs y plataformas, los iconos pueden ir como máscara CSS, sin SVG en el marcado: carga `05_ui/iconos-lucide/icons.css` y escribe `<span style="--icon-start: var(--icon-download)">Descargar</span>` (o `--icon-end` para ponerlo detrás). Hereda `currentColor`, queda oculto a lectores de pantalla y se cambia desde CSS. Tamaño con `--icon-style-size` (por defecto 1,25 em). Trae los iconos del vocabulario con trazo 1,5; para añadir uno, copia su SVG de la misma versión y regenera el archivo.
