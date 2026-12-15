# Field

Campo de formulario: etiqueta, input y texto de ayuda o error.

**Forma.** Campo abierto: sin caja ni radio, solo una **línea inferior** de 1 px (`border-strong`). Al enfocar, la línea pasa a **verde de 2 px** (`line-focus`); no hay anillo ni recuadro. En error, la línea pasa a `danger`.

**Lo que aporta el consumidor.** `<label class="wm-field">` con `.wm-field__label`, `input.wm-input` y `.wm-field__help`; añade `wm-field--error` para el estado de error (el texto de ayuda empieza por el icono Lucide `triangle-alert` de 16 px y la palabra «Error»).

**Pasar y enfocar.** Al pasar, el campo toma fondo `surface-strong` y la línea pasa a `accent`. Al enfocar, además, la línea sube a 2 px y aparece un brillo leve bajo ella (`glow`). Vale para texto, búsqueda, URL, `select`, `textarea` y archivo. Sombras y brillos solo como respuesta a pasar o enfocar, nunca en reposo.

**Buscador.** `label.wm-search` con el icono Lucide `search` (20 px, `.wm-search__icon`) dentro del campo, a la izquierda, que pasa de `ink-muted` a `ink-strong` al pasar o enfocar.

**Casillas y radios.** Ver Choice.

**Tokens.** `border-strong` (≥3:1), `accent` y `line-focus` (foco), `danger` (error), `body`, `label`. Transición `motion-fast` / `ease-out`.

**Accesibilidad.** En tema claro el verde sobre papel no llega a 3:1, así que la línea de foco no cumple el criterio WCAG de indicador de foco. Es una decisión asumida: el foco se queda en verde en los dos temas. Si un producto necesita cumplir WCAG AA estricto, se propone una excepción por el flujo de `09_decisiones`.

**Estados.** Pasar: fondo `surface-strong` y línea verde. Foco: línea verde de 2 px y brillo leve. Desactivado: atenuado.
