# SideNav

Menú lateral de documentación: **un panel por sección** y selección sin fondos.

**Comportamiento.** Al entrar en una sección, el menú muestra solo sus páginas, con una fila «‹ Formatos» arriba para volver al nivel anterior. La búsqueda sigue mirando todo el sitio. Es el menú principal: no lo sustituyen SectionIndex (agenda o stepper) ni Pivot (subcontenidos de una página).

**Forma.**
- Primer nivel: Titillium Web 24 px / 400. Hijas: 17 px con sangría de 16 px.
- Sin fondos para selección ni hover. La **página actual** lleva la línea verde de 2 px solo bajo su texto (subrayado con `text-underline-offset: 6px`). El **padre abierto** cambia a `ink-strong`.
- En claro, ningún estado del menú va en verde: es texto de menos de 24 px.
- Objetivos pulsables de al menos 24×24 px.
- Ancho 18 rem. La cabecera y la barra superior miden 68 px.

**Movimiento.** Al pulsar, el elemento rebota en lateral (`wm-anim-bounce`) y la página cambia con la transición entre páginas; las hijas de una sección recién abierta entran escalonadas.

**Lo que aporta el consumidor.** `nav.wm-sidenav` con `a.wm-sidenav__back` y `ul.wm-sidenav__l1`; cada enlace envuelve su texto en `span.wm-sidenav__label`; `aria-current="page"` en la actual y `li.is-open` en el padre abierto.
