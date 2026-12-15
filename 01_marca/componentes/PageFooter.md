# PageFooter

Pie de pieza, simétrico a la cabecera (PageHeader). Lleva un filete de 1 px a todo el ancho que lo separa del contenido.

**Anatomía, de izquierda a derecha.**
- Número de página o sección en Montserrat SemiBold (`num-label`), `ink-strong`.
- Filete vertical corto (`divider`).
- Descripción de la página en mayúsculas pequeñas, `ink-muted`.
- A la derecha: meta legal o de documento («Mediakit H2 2026 · Confidencial»).

**Posición a 1920×1080.** Filete en y = 994, de x 86 a x 1834. Texto centrado en la franja de 994 a 1040.

**Fondo.** El fondo es plano, así que no hace falta zona limpia. Solo si la pieza usa `wm-canvas--trama`, la trama se desvanece en los 170 px inferiores. El texto gigante de fondo se apoya sobre el filete del pie, por detrás del contenido.

**Lo que aporta el consumidor.** `footer.wm-pagefoot` con `span.wm-pagefoot__left` > `b.wm-pagefoot__num` + `span`, y `span.wm-pagefoot__right` con la meta.

**Tokens.** `border` (filete), `divider`, `ink-strong`, `num-label`, `ink-muted`, `meta`.

**Variante de slide** (`.wm-pagefoot--slide`): solo la **SlideNav**, centrada, con 56 px entre secciones y sin partir palabras. La sección actual en tinta con la barra verde de 3 px sobre el filete. Sin número, descripción ni meta.

**Portada y cierre** no llevan pie.
