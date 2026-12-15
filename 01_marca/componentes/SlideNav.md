# SlideNav

Cinta de navegación de un deck: secciones en mayúsculas pequeñas, la actual en tinta con una barra verde de 3 px.

**Uso.** En las slides va **dentro del pie** (PageFooter `--slide`), **centrada** y sin número de página: sin filete propio, con la barra verde de 3 px **encima** de la sección actual, sobre el filete del pie. Fuera de las slides (documentos web largos) puede ir arriba, con su filete y la barra debajo. No va en portada ni en cierre. Máximo 8 secciones, con nombres de 1–2 palabras.

**Espaciado.** 56 px entre secciones a 1920 y **nunca partir palabras**: cada sección en una línea (`white-space: nowrap`; en PowerPoint, cuadro sin ajuste de texto, más ancho que la palabra y centrado). Si no caben, se acortan los nombres.

**Tipografía.** En PowerPoint, Titillium Web SemiBold para todas las secciones, sin negrita de PowerPoint.

**Lo que aporta el consumidor.** `nav.wm-slidenav` con un `span` por sección, `aria-current="true"` en la actual y, solo fuera del pie, `span.wm-slidenav__end` para el nombre del documento.

**Tokens.** `ink-muted`, `ink-strong`, `accent` (barra de 3 px, esquinas rectas), `border`.
