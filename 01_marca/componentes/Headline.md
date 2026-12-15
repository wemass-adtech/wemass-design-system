# Headline

Bloque de titular: antetítulo, titular grande en Light con la línea verde debajo, entradilla y chips. Es el patrón por defecto de la marca.

**Titular.** En **Light y más grande**: `wm-hero` 96 px (interlineado 0,95, tracking −0,03 em), `wm-headline` 60 px; en móvil, 64 y 44 px. Sentence case, 2–3 líneas cortas.

**Línea.** Todo titular `wm-hero` y `wm-headline` lleva la línea verde de 2 px:
- subraya todo el titular, hasta el final de su línea más larga (el titular toma el ancho de su texto);
- arranca en el **corte izquierdo de la página**, no en el margen;
- va a ~0,3 em bajo la línea base de la última línea, por debajo de los descendentes.
La página recorta el desborde horizontal (`overflow-x: clip`).

**En slides.** El titular se ancla por abajo: si pasa a dos líneas crece hacia arriba y no pisa la línea. En slides de contenido, el titular cabe en una línea; si no, se acorta. En PowerPoint la línea es un trazo de 1,5 pt.

**Orden.** `wm-eyebrow` → titular → `wm-lead` (21 px, máx. ~440 px) → chips. La frase en `<em>` se marca en `--wm-text-accent`. `wm-headline--campaign` (mayúsculas, piezas comerciales) va sin línea.

**Movimiento.** Titular con `wm-anim-in` y línea con `wm-anim-line` (barrido desde la izquierda); el resto, escalonado.

**Lo que aporta el consumidor.** Texto en sentence case; el antetítulo en el formato «Categoría · Nombre»; saltos de línea manuales para equilibrar el titular. Para subrayar otro titular, `wm-ruled`; para quitar la línea, `wm-ruled--none`.

**Tokens.** `eyebrow`, `hero`, `h1`, `lead`, `slide-title`; `ink-strong`, `ink-muted`, `accent`, `line-accent`.
