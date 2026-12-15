# Card

Bloque de contenido: icono, título, texto y meta opcional. Es la unidad de las rejillas de beneficios y argumentos.

**Forma.** **Sin caja**: sin fondo, sin borde, sin sombra y sin padding lateral. Los bloques se alinean a la rejilla y se separan con aire. La jerarquía la marcan la alineación, el tamaño del título y el icono en su cuadrado.

**Uso.** En rejillas de 2–4 columnas con gap `space-6` o mayor. Título en `h4` (Titillium), cuerpo en `body-sm`. La línea meta (`wm-card__meta`) es para la cifra de rendimiento («Viewability >85 %»): en claro, tinta con barra verde delante; en oscuro, en verde.

**Lo que aporta el consumidor.** `<article class="wm-card">` con `div.wm-card__titlerow` (icono Lucide de 24 px o, en bloques de entrada, el icono en `span.wm-icontile`) **al lado** del `h3.wm-card__title`, `p.wm-card__body` y opcional `.wm-card__meta`. Una imagen arriba va con `wm-thumb` (línea verde debajo, sin radio).

**Tokens.** `ink-strong`, `ink-muted`, `accent`, icono en `brand-green`.

**Movimiento.** En rejilla, `wm-stagger` en el contenedor.

**Cuándo sí hay superficie.** Para objetos concretos: formato (FormatCard), oferta (OfferList) y contacto (ContactCard). Cuando todo el bloque es un destino o una acción (NavCard, ActionBlock) o un panel de datos técnicos (FormatSheet, Support). Para todo lo demás, sin caja.

**No.** Ni borde lateral de color ni fondos verdes completos; no recuperes la caja para «destacar» un bloque: destaca con tamaño o posición.
