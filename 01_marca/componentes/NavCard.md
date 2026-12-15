# NavCard

Tarjeta de navegación para portadas de sección: cada tarjeta es un destino completo. Nombre en Light, una frase y una flecha.

**Uso.** En portadas que listan subpáginas (Formatos → Skins, Vídeo…). Rejilla automática de 3, 2 o 1 columnas (`min 16rem`), agrupada con antetítulo («Básicos», «Vídeo»). Las variantes de una página («Animated», «XL») van como enlaces de texto debajo de su tarjeta, no como tarjetas nuevas. La lista se genera desde las subpáginas reales: no se escribe a mano.

**Forma.** Superficie de destino: `surface-strong`, línea verde de 2 px abajo, sin borde, radio ni sombra. Al pasar o enfocar, la línea verde sube hasta llenar la tarjeta y la flecha avanza 4 px. La flecha (`arrow-right`, 18 px) va arriba a la derecha en `accent-text`.

**Por qué no Card.** Card no lleva caja porque agrupa contenido. Aquí la superficie marca el área pulsable: cada bloque es un destino.

**Lo que aporta el consumidor.** `.wm-navcards` con `h3.wm-navgroup__title` por grupo y `a.wm-navcard` con `.wm-navcard__title`, `.wm-navcard__desc` (una frase, sin punto si es nominal) y `svg.wm-navcard__arrow`. Variantes en `.wm-navcard__variants`.

**Tipografía.** Nombre en Light de 22 px; frase en `body-sm`.

**Movimiento.** Entrada escalonada (`wm-stagger`).
