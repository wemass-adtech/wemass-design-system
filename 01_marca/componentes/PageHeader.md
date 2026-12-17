# PageHeader

Cabecera de pieza: logotipo, descriptor separado por un filete vertical y meta de estado con punto verde, sobre un filete inferior.

**Uso.** Arriba de toda slide, styleframe, landing interna o informe. El descriptor nombra el área («Creative studio / Templates de skins»); la meta, el contexto y la paginación. En slides, la meta lleva la sección; el número de página va siempre abajo a la derecha, en el pie (D-44).

**Cabecera compacta en slides.** Unos 75 px a 1920: logotipo de 140 px de ancho en y ≈ 32, filete vertical, descriptor en una línea («MEDIAKIT · H2 2026») y filete inferior en y = 76. Así el titular gana altura.

**Lo que aporta el consumidor.** `header.wm-pagehead` con `.wm-pagehead__brand` (SVG del logotipo + `.wm-pagehead__desc`) y `.wm-meta` con un `i.wm-dot`.

**Forma.** El punto de estado es un cuadrado. Fondo plano: no hace falta zona limpia.

**Pareja.** El pie (PageFooter) es su reflejo.

**Tokens.** `border` (filete inferior), `divider` (filete vertical), `meta` (mayúsculas, +0,15 em), `ink-muted`, `accent` (punto).
