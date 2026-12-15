# ChannelTiles

Mosaico de canales o propiedades (canales CTV de Love TV Channels, podcasts, verticales) con imagen cuadrada y nombre.

**Uso.** Rejilla de 5 columnas y hasta 2 filas, normalmente con una columna lateral de argumentos (`wm-card` + `wm-list`, sin caja).

**Forma.** Imagen en cuadrado recto, sin borde ni radio, con la **línea verde de 2 px** debajo. Mientras carga la imagen, la baldosa muestra un color plano.

**Lo que aporta el consumidor.** `.wm-tiles` con un `figure.wm-tile` por canal: `.wm-tile__img` (con `<img>` dentro o la imagen como fondo, recortada al cuadrado) y `figcaption.wm-tile__name`.

**Tokens.** `surface-strong` (fondo mientras carga), `accent` (línea inferior), nombre en `ink-strong`.

**Movimiento.** Las baldosas entran escalonadas (`wm-stagger`).

**Forma según el arte.** El arte de canales y propiedades de terceros respeta su forma original. Si el arte del canal es circular (como algunos canales de CTV), la baldosa lleva `wm-tile--round`: imagen en círculo y sin línea verde debajo. Si no, cuadrado con línea verde. No se recorta en círculo un arte que es cuadrado, ni al revés. En un mismo mosaico, todas las baldosas con la misma forma si es posible.

**Estados.** Si la baldosa es un enlace (`a.wm-tile`): pasar atenúa la imagen y subraya el nombre en verde, foco con contorno de 2 px en tinta y pulsar la hunde.
