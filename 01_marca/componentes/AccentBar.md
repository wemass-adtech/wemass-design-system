# AccentBar

Barras y líneas verdes: el acento de la marca, sacado de la barra verde central de la **E** del logotipo. La seña principal es la **línea fina bajo títulos e imágenes**; la barra corta queda para marcas pequeñas.

**Formas.**
- **Línea de titular** (`--line-accent`, 2 px; 1,5 pt en slides): bajo `wm-hero`, `wm-headline` y `wm-ruled`. Subraya todo el titular, hasta el final de su línea más larga, y arranca en el corte izquierdo de la página. La dibuja el propio titular con `::after`.
- **Línea de tarjeta**: 2 px en el borde inferior de las tarjetas planas (FormatCard, OfferList, ContactCard). Las imágenes (`wm-thumb`, `wm-browser__view`, `wm-tile__img`) van sin línea (D-43).
- `wm-accent` (28×3 px): delante del antetítulo, en métricas y bajo cifras KPI.
- `wm-accent--e` (36×10 px, la proporción 3,6:1 de la barra de la E): encima del claim.

**Reglas.**
- Siempre horizontal, en `accent`, con esquinas rectas y trazo sólido del mismo grosor de punta a punta. En PowerPoint, línea de 1,5 pt, nunca un rectángulo relleno.
- Una línea por titular o tarjeta; no se apilan ni se usan como separadores de lista.
- Nunca vertical (sin bordes laterales de color).

**Movimiento.** La línea del titular entra con un barrido de izquierda a derecha (`wm-anim-line`; en PPT, «Barrido desde la izquierda»), justo después del titular.

**Lo que aporta el consumidor.** Normalmente nada: los componentes la dibujan. Para un titular propio, añade `wm-ruled`; para quitarla, `wm-ruled--none`. Barra suelta: `<span class="wm-accent wm-accent--e"></span>`.
