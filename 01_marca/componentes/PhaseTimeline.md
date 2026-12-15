# PhaseTimeline

Plan por fases: bloques con objetivo y pack recomendado, alineados sobre una línea de tiempo verde con nodos y fechas. Es la slide «Q4 en cuatro tiempos».

**Uso.** De 3 a 5 fases en orden cronológico. La línea sangra fuera de la rejilla. Cada nodo cae bajo el centro de su fase; `aria-current="true"` en el `span` de la fase en curso lo rellena.

**Forma.** Fases sin caja. Los nodos son **cuadrados**: huecos con fondo `bg` y contorno verde, o rellenos en la fase en curso.

**Lo que aporta el consumidor.**
- `.wm-phases` con un `article.wm-phase` por fase: `h4.wm-phase__title` (máximo 2 líneas), `<p>` y `.wm-phase__pack` (con `small` «Pack recomendado» y `b` con el pack).
- Debajo, `.wm-timeline` con un `span` por fecha, en el mismo orden.

**Tokens.** Línea y nodos `accent`. Pack en `--wm-text-accent`; fechas en `ink-strong`, en mayúsculas.

**Movimiento.** La línea entra con barrido desde la izquierda y las fases, escalonadas detrás.
