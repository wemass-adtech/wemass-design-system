# Button

Botón de acción con tres jerarquías: primario verde, secundario en superficie y ghost como enlace.

**Uso.** Un solo `wm-btn--primary` por vista o slide. Acciones alternativas en `wm-btn--secondary`; enlaces de texto o navegación terciaria en `wm-btn--ghost`.

**Forma.** Rectángulo recto, sin borde y sin radio. El secundario es un bloque `surface-strong` que se oscurece a `divider` al pasar el ratón. 

**Lo que aporta el consumidor.** Un `<button>` o `<a>` con `class="wm-btn wm-btn--primary|secondary|ghost"` y, opcional, `wm-btn--sm`. Texto en infinitivo y sentence case («Solicitar propuesta»). Icono opcional a la derecha, 16 px.

**Tokens.** Primario: `accent` + `on-accent` (azul noche, nunca blanco sobre verde), hover `accent-hover`. Secundario: `surface-strong` + `ink`. Ghost: texto `ink` con subrayado `accent` de 2 px en claro; en oscuro, texto `brand-green`. Foco: anillo 2 px `focus`, offset 2 px. Transición de color `motion-fast` / `ease-out`.

**No.** No pongas dos primarios juntos; no uses verde para acciones destructivas (usa `danger` en un secundario); no vuelvas a poner borde al secundario.

**Estados.** Pasar: el primario pasa a `accent-hover`, el secundario a `divider`, el ghost sube el subrayado. Foco: contorno de 2 px en tinta. Pulsar: se hunde (escala 0,97) y el primario se oscurece. Desactivado: atenuado y sin respuesta.
