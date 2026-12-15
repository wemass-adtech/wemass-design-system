# OfferList

Lista de ofertas o productos en dos columnas por vía de compra (Programática · Private Deal / Compra directa). Cada fila lleva icono, título, descripción y, opcionalmente, el tag del pack.

**Uso.** Para la slide de ofertas o la página de tarifas. Cada columna tiene su antetítulo (`wm-eyebrow`) y de 2 a 4 filas. La columna con packs es la más ancha.

**Forma.** Cada oferta es una **tarjeta plana**: fondo `surface`, sin borde, sombra ni radio, con la **línea verde de 2 px** abajo.

**Lo que aporta el consumidor.** `.wm-offers` con dos `.wm-offers__col`. En cada una, un `span.wm-eyebrow` y `.wm-offer` con: icono Lucide de 22 px, `h4.wm-offer__title`, `span.wm-tag.wm-tag--accent` (o un `span` vacío si no hay pack) y `p.wm-offer__desc`.

**Tokens.** `surface`, `accent`, `line-accent`. Tags de pack `accent`/`on-accent`, rectos. Icono en `brand-green`.

**Nota.** Las condiciones («Halo y Skintext: compra directa (IO), no disponibles por Private Deal») van en `caption` al pie.
