# SlideLayout

Anatomía de la slide 16:9 de las plantillas PowerPoint, en versión **clara** y **oscura** con la misma estructura. Referencia viva: el mediakit 2027 (no se publica), construido con `08_presentaciones/generador/`.

**Retícula (1920×1080).** Márgenes laterales 86–92 px. Cabecera compacta con filete en y = 76; pie con filete en y = 994. En PowerPoint 13,33″×7,5″.

**Zonas, de arriba abajo.**
1. **Cabecera** (PageHeader compacta): logotipo de 140 px, filete vertical y descriptor; a la derecha, la meta con el número de página («PRODUCTO · 5»).
2. **Bloque titular**: antetítulo (Titillium Web SemiBold), titular en **Light 42 pt** anclado por abajo, en **una línea**, con la **línea verde de 1,5 pt** a ~0,3 em bajo la línea base (los rasgos descendentes llegan a 0,24 em), desde el corte izquierdo hasta el final del texto, y entradilla en `ink-muted`.
3. **Contenido**: columnas **sin caja**, datos, tablas o imágenes con la línea verde debajo. Tarjeta plana solo para formato, oferta y contacto. Iconos en cuadrado, al lado del texto. El bloque se **centra en vertical** entre el bloque titular y el pie; las notas al pie se quedan pegadas al pie.
4. **Pie de slide** (PageFooter `--slide`): SlideNav centrada, 56 px entre secciones y sin partir palabras.

**Fondo.** Plano: papel en claro, azul noche en oscuro. Portada, divisoria y cierre pueden llevar texto gigante de fondo.

**Imagen de apoyo** (D-39). A sangre: de arriba abajo y hasta el borde de su lado, sin línea verde y detrás de todo. Un degradado de `bg` por encima la funde con la página por el lado del contenido (unos 2″ en portada y divisoria, 1,4″ en contenido); con cabecera y pie, también funde arriba, por debajo del bloque titular, y abajo. En portada va a la derecha y funde solo por la izquierda.

**Tipografía en PowerPoint.** Bloques de texto en Titillium Web Light; un bloque entero con peso usa la familia real (Titillium Web SemiBold, Montserrat SemiBold), nunca la negrita de PowerPoint. Dentro de un párrafo sí vale negrita en palabras o frases.

**Movimiento** (D-39). Un clic por slide: el que la trae reproduce todo. Transición «Transformar» en todo el deck: la línea del titular viaja de un titular al siguiente, la barra de la sección activa se desliza en el pie y el número gigante cruza la divisoria de derecha a izquierda. La línea manda: llega primero (barrido de 250 ms desde la izquierda si no viene de la slide anterior) y el titular emerge de ella de abajo arriba; en titulares de varias líneas, cada línea tras la de debajo. Después la entradilla, un silencio de ~300 ms y el contenido en una ola corta de izquierda a derecha. **Un solo pase**: nada dura más que la entrada (sin Ken Burns ni zooms lentos: un efecto en marcha obliga a un segundo clic). Las viñetas van como carácter dentro de su texto, no como cuadrado suelto, para que «Transformar» no las haga volar. Todas las slides llevan las mismas formas con nombre (titular, línea, ghost, navegación): si falta una, la línea se desvanece en vez de deslizarse.

**Reglas de contenido** (D-40).
- **Todo plano, sin sombras**: ni las líneas (la línea verde incluida), ni las formas, los conectores, las viñetas o el texto llevan sombra, brillo ni esquinas redondeadas. Al crear el `.pptx` con una librería (python-pptx y similares) las formas y líneas **heredan la sombra del tema**: hay que quitarla de forma explícita en cada una (`shape.shadow.inherit = False`, o `<a:effectLst/>` en su `spPr`). Comprobación y arreglo automáticos: `scripts/comprobar-pptx.py`.
- **Sin caja ni borde**: espacio y alineación agrupan. Un separador solo vale donde no hay caja o fondo que agrupe.
- **Viñetas** cuadradas, en `accent`, sin sombra, alineadas con la primera línea del texto. **Imágenes en tarjeta** a ras. **Ghost** siempre con transparencia.
- **Jerarquía**: titulares de bloque y subtítulos de cifras en `ink`; `ink-muted` solo para datos poco relevantes, nunca en entradas de sección. Etiquetas destacadas (píldoras, «Exclusivo», «Pack», «Medimos:») con relleno de color o barra.
- **Logotipo WEMASS en un titular** sobre la línea base del texto; **W+** sin bloque de fondo.

**Tema claro.** Misma estructura y maquetación que el oscuro. El verde no se usa como texto (tinta); el texto sobre degradado va en blanco en los dos temas. La imagen de apoyo es oscura: se funde con un tramo más corto y un velo de `bg` casi opaco bajo cabecera y pie, para que la tinta se lea. Logotipos de fondo claro (`wemass-fondosclaros.svg`, `W+fondosclaros.svg`).

**Tipos de slide.** Portada y Cierre (sin cabecera ni pie), Divisoria (con número gigante de fondo), Contenido (columnas, datos, formatos, logos, rejilla 2×2, línea de tiempo). Referencia: la muestra del mediakit (no se publica).

**Lo que aporta el consumidor.** Un contenedor `.wm-canvas` de 16:9 con `data-theme`, que contiene `header.wm-pagehead`, el bloque titular, el contenido y `footer.wm-pagefoot.wm-pagefoot--slide` > `nav.wm-slidenav`.
