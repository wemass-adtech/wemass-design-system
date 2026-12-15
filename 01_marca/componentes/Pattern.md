# Pattern

Fondos de marca. El fondo por defecto es **color plano** (`bg` del tema) y no se usan imágenes de fondo. La textura, cuando la hay, es tipográfica.

**Plano (por defecto).** `.wm-canvas` pinta solo `bg`: papel en claro, azul noche en oscuro. Sin degradados ni trama.

**Texto gigante de fondo.** `.wm-ghost`: una palabra o número en Titillium Web SemiBold, enorme (160–360 px en web; ~300 pt en slides), en el color `ghost` (tinta muy tenue en claro, blanco muy tenue en oscuro). Sale del encuadre por la derecha y se apoya en el pie. Uno por pieza, siempre por detrás del contenido y nunca detrás de texto pequeño. Lo usan portadas, divisorias y cierres.

**Trama y degradado (opción).** `.wm-canvas--trama` recupera la trama de + con una luz violeta tenue; las variantes `--w`, `--wplus` y `--dots` siguen disponibles combinadas con ella. Se mantienen como opción para piezas de marca que lo pidan, **nunca por defecto**.

**Elemento grande.** La **W** (`svg.wm-mark`) en tinta al 4–5 %, apoyada en el pie, sigue disponible para piezas de marca con el logotipo presente. No se combina con el texto gigante.

**Reglas.**
- Un solo recurso de fondo por pieza: plano, texto gigante, W o trama.
- Las luces, si las hay, nunca verdes: el verde queda para los acentos.
- Sin fotos de fondo, sin círculos ni anillos decorativos.

**Movimiento.** El texto gigante entra con un fundido lento (~900 ms), después del contenido.
