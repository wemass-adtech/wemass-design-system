# ChannelCard

Bloque de canal o producto con cifra principal, etiqueta y lista de argumentos. Es la slide «Un ecosistema, tres pantallas» del mediakit.

**Uso.** De 2 a 4 columnas para comparar canales (Web y mobile, Audio, CTV) o productos.

**Forma.** Sin caja: columnas sobre el fondo plano. El título del canal va en Light y grande (32 px a 1920) con el icono en su cuadrado (`wm-icontile`) a la izquierda. Viñetas cuadradas verdes.

**Lo que aporta el consumidor.** `article.wm-channel` con `.wm-channel__head` (icono + `h3.wm-channel__title`), un bloque Stat y `ul.wm-list` de 2 a 4 puntos. Cada punto empieza con lo concreto («Rich media exclusivo: …»).

**Tokens.** `ink-strong`, `ink-muted`, viñeta cuadrada `accent`; cifra según el componente Stat.

**Movimiento.** Las columnas entran escalonadas (`wm-stagger`).

**Nota.** Si hay una aclaración sobre las cifras («audiencias complementarias y no sumables»), va en `caption` debajo de la fila.

**Tipografía.** La cifra principal va en Montserrat (componente Stat).
