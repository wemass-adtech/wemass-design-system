# ZoneMap

Guía esquemática de zonas de una skin: zona extendida (recortable), zonas seguras laterales y superior, y página del medio.

**Uso.** En fichas técnicas, especificaciones y slides de producto de skins. Va sobre el fondo plano, sin la tarjeta alrededor, con su título como `wm-ruled` si lo lleva. Anchos de columna según la plantilla oficial (skin classic 1920×1000: 1000 y 1200 px de contenido).

**Forma.** Zonas en bloques de color plano, esquinas rectas.

**Lo que aporta el consumidor.** `.wm-zonemap` con `__ext`, `__safe--top|l|r`, `__page` y `__ext--r`; ajusta `grid-template-columns` por variante.

**Tokens.** `zone-safe` (#00AD58), `zone-on` (texto encima, azul noche), `zone-extended`, `surface`.
