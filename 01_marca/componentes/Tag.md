# Tag

Chips de atributo (sentence case) y tags de pack o estado (mayúsculas).

**Forma.** Rectángulos rectos, sin borde ni radio. El chip es un bloque `surface-strong`.

**Uso.** `wm-chip` describe atributos de un formato o pieza («Formato 9:16», «Integrado al site»); se agrupan en `.wm-chips` con gap de 9 px; `<b>` para el dato. `wm-tag--accent` marca el pack u oferta destacada (uno por tarjeta); `wm-tag--subtle` atributos positivos; `wm-tag--outline` clasificaciones neutras (sin contorno: texto en `ink-muted` sobre `surface-strong`).

**Tokens.** Chip: `surface-strong`, `ink-muted`, `chip`. Tag: `accent`/`on-accent`, `accent-subtle`/`on-accent-subtle`, `tag`.

**Estados.** Un chip pulsable (`a` o `button` con `wm-chip`, p. ej. un filtro activo) responde: pasar a `divider`, foco con contorno de 2 px en tinta, pulsar se hunde. Un chip que solo describe no es pulsable y no cambia.
