# FormatCard

Ficha de formato publicitario: captura, nombre del formato, descripción y métricas. Lleva la insignia W+ cuando el formato es exclusivo.

**Uso.** En filas de 3 (slide de formatos) o en catálogos. Las métricas se separan con « · ».

**Forma.** Es una de las tres **tarjetas planas** del sistema: fondo `surface`, sin borde, sombra ni radio, con la **línea verde de 2 px** en el borde inferior. La captura va sin línea verde (D-43): la línea es de la tarjeta entera. La insignia W+ va en la **esquina superior derecha de la tarjeta**, montada sobre el borde y por encima de todo (captura incluida). El nombre va en Light y más grande (30 px a 1920), en el texto del producto tal cual (Halo, Skintext), sin forzar mayúsculas.

**Lo que aporta el consumidor.** `article.wm-format` con, opcionalmente, `.wm-wbadge` (formato exclusivo, cuadrado recto, en la esquina de la tarjeta y por encima de todo), `.wm-thumb` (la captura en `<img>` o como fondo, 16:9), `h3.wm-format__name`, `p.wm-format__desc` (2–3 líneas) y `span.wm-metrics`.

**Tokens.** `surface`, `accent`, `line-accent`. Métricas en `--wm-text-accent`: en claro, tinta con guion verde; en oscuro, verde.

**En galería.** Si la ficha es un enlace en una galería, lleva `wm-lift`: al pasar o enfocar sube 4 px, la captura amplía a 1,08, aparece una sombra de luz cenital (`shade`) y la línea verde se enciende (`glow`). Las sombras están fijas en pseudoelementos y solo se anima su opacidad. En reposo, plana.

**Movimiento.** Las fichas entran escalonadas (`wm-stagger`).

**Estados.** En galería (`wm-lift`): pasar y foco suben la tarjeta y encienden la línea; pulsar la hunde.
