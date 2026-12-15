# ActionBlock

Bloque de acción: **todo el bloque es el botón**. Para las dos acciones principales de una ficha: descargar la plantilla y ver ejemplos.

**Uso.** A todo el ancho de la columna de contenido, uno por acción y como mucho dos seguidos. Debajo de la vista previa, antes de la descripción (orden de FormatSheet).

**Anatomía.** Cuadrado verde de 56 px con el icono Lucide (`download`, `layout-panel-left`), antetítulo en mayúsculas («Plantilla», «Ver ejemplos»), nombre en Light de 30 px, meta en Montserrat («ZIP · 3,6 MB») y, a la derecha, etiquetas de dispositivo o destino (`monitor` Desktop, `smartphone` Mobile, `external-link` Ad Gallery).

**Forma.** Superficie de destino: `surface-strong`, sin borde, sin radio ni sombra, con la línea verde de 2 px abajo. Al pasar o enfocar, la línea verde sube hasta llenar el bloque (`motion-slow`, `ease-in-out`); el texto pasa a `on-accent` de una vez, cuando el verde llega a su altura; el cuadrado del icono se invierte y el icono acompaña: el de descarga baja 3 px y el de galería (`wm-action--gallery`) crece un 15 %. Foco: contorno de 2 px en tinta.

**Lo que aporta el consumidor.** `a.wm-action` con `span.wm-action__icon` (SVG), un `span` con `.wm-action__eyebrow`, `.wm-action__title` y `.wm-action__meta`, y `span.wm-action__tags` con un `span` por etiqueta. No pongas botones ni enlaces dentro: el bloque ya es el enlace. Si abre otra pestaña, lleva `target="_blank"` y el icono `external-link`.

**Móvil (< 40 em).** Icono de 44 px, nombre de 22 px y etiquetas debajo.
