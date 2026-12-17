# NumberedCard

Bloque numerado para estrategias, pasos o argumentos ordenados: número en una placa verde, título y 1–2 párrafos. Sin icono: el número ya ordena y marca el bloque.

**Uso.** En rejillas de 2×2 o 1×4 cuando el orden importa («4 estrategias de planificación…»). Los números van con dos dígitos (01–09).

**Forma.** Sin caja. La placa del número es un cuadrado recto verde, y es lo único con color de relleno del bloque.

**Lo que aporta el consumidor.** `article.wm-numcard` con `.wm-numcard__head` (`span.wm-num` y `h3.wm-numcard__title`, sin icono) y uno o dos `<p>`.

**Alineación.** El título va arriba, junto a la placa: su primera línea queda centrada en el número y, si ocupa dos líneas, la segunda sigue debajo sin recentrar el bloque.

**Tokens.** Placa `accent` con texto `on-accent`. Párrafos en `ink-muted`.

**Tipografía.** El número de la placa va en Montserrat SemiBold (`num-label`); el título y los párrafos, en Titillium Web (en PowerPoint, párrafos en Titillium Web Light).

**Movimiento.** Los bloques entran escalonados en el orden del número.
