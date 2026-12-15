# Choice

Casillas y radios geométricos: el sistema no los tenía.

**Forma.** Cuadrado recto de 18 px, sin radio, con **un solo borde** de 2 px en `border-strong`, en todos los estados.
- **Casilla marcada**: relleno `accent` y marca geométrica en `on-accent`.
- **Radio seleccionado**: borde `accent` y un cuadrado de 8 px dentro.
- **Pasar**: el borde pasa a `accent` y la etiqueta entera se resalta con `surface-strong`.
- **Foco de teclado**: halo verde difuso (`glow`), sin segundo contorno. Es la única excepción a «sin anillos»: aquí no hay línea inferior que pueda cambiar.
- **Colores forzados**: vuelve al control nativo.

**Área pulsable.** La da la etiqueta, de al menos 24 px de alto.

**Lo que aporta el consumidor.** `<label class="wm-choice"><input type="checkbox" class="wm-check"> Texto</label>` o con `type="radio" class="wm-radio"`. En grupos, un `fieldset` con `legend`.

**Cuidado.** Una regla genérica `input:focus { border-bottom: … }` también alcanza a casillas y radios: exclúyelos (`:not([type="checkbox"]):not([type="radio"])`). La marca de la casilla debe ganar en especificidad al cuadrado del radio.
