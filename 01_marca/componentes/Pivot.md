# Pivot

Dos variantes: **índice fijo** de una página (`--sticky`) y **filtro** de primer nivel (`--filter`).

Índice fijo de los subcontenidos de una misma página, con palabras grandes en Light: la sección que se está leyendo va en tinta con la barra verde debajo y el resto en gris.

**Uso.** De 3 a 6 secciones hermanas de una misma página larga:
- **Especificaciones**: en cada ficha de formato (Descripción · Medidas · Plantillas · Ejemplos).
- **Creative Studio**: en formularios largos, como Halo vídeo en nueva creatividad (Datos · Vídeo · Ajustes · Revisión).
No sustituye al menú principal de la plataforma ni sirve para jerarquías profundas. Nombres de una o dos palabras.

**Comportamiento.**
- Queda **fijo arriba**, bajo la cabecera, mientras se hace scroll (`position: sticky`; ajusta `--wm-pivot-top` a la altura de la cabecera).
- **Sigue la lectura**: al pasar de un bloque a otro, la palabra activa cambia sola y su barra verde entra con un barrido (`motion-base`).
- **Salta al pulsar**: baja suavemente hasta la sección. El enlace es un ancla (`#medidas`), así que la URL de una sección se puede compartir.
- Si las palabras no caben, la fila se desplaza en horizontal para que la activa quede siempre a la vista.
- Con movimiento reducido, el salto es instantáneo y la barra aparece sin barrido.

**Lo que aporta el consumidor.** `nav.wm-pivot.wm-pivot--sticky` con un `<a href="#id">` por sección, y cada sección con ese `id` y el atributo `data-pivot-section`. Carga `05_ui/wemass-pivot.js`, que pone `aria-current="true"` en la palabra activa. Si la cabecera más el pivot miden más de 120 px, ajusta `--wm-pivot-offset` para que el titular de la sección no quede tapado al saltar.

**Medidas.** Palabras en Titillium Web Light de 26 px (20 px en móvil), separadas por `space-6`; barra de 3 px en `accent`, esquinas rectas; fondo `bg` para que el contenido no se vea por detrás al hacer scroll. Sin bordes, cajas ni fondo de color.

**A vigilar.** La fila fija ocupa unos 56 px de alto. Si las últimas secciones son cortas, la última se activa al llegar al final de la página.

**Variante filtro.** Filtra la categoría principal de una galería o listado (Todo · Halo · Skin…) y sustituye al desplegable de esa faceta.
- Cada palabra lleva su recuento en Montserrat (`<small>`) y la barra verde entra con un barrido.
- Cada palabra es un enlace real (`?familia=Halo`): la vista se comparte y se puede abrir en otra pestaña.
- El contenido entra 48 px desde el lado hacia el que se navega (`wm-enter-right`, `wm-enter-left`).
- Las categorías sin resultados se atenúan (`aria-disabled="true"`). En móvil la fila se desplaza en horizontal.
- No es fija: va en la cabecera del listado.
Marcado: `nav.wm-pivot.wm-pivot--filter` con `a` + `small` por categoría y `aria-current="true"` en la activa.

**Estados.** Pasar: la palabra pasa a tinta. Foco: contorno de 2 px en tinta por dentro (la fila tiene scroll). Pulsar: la palabra baja 1 px. Desactivada: atenuada.
