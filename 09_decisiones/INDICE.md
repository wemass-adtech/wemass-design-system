# Reglas en vigor · WEMASS

Cada regla del sistema con su ID. Si una pantalla, una plantilla o un componente contradice esta tabla, manda la tabla. El detalle de cada regla está en `01_marca/brand-book.md` y en las fichas de componente.

**Estados**
- **Aceptada**: forma parte del sistema.
- **En prueba**: aplicada, pero puede cambiar. Las plataformas la usan y recogen evidencia.
- **Propuesta**: llegó desde una plataforma y aún no se ha revisado. No se aplica fuera de su prototipo.

| ID | Regla | Estado | Dónde se aplica |
| --- | --- | --- | --- |
| D-01 | Fondos de color plano, sin imágenes de fondo. La trama de + y w y el degradado con luz violeta se mantienen como opción, nunca por defecto | Aceptada | `--wm-canvas` = `bg`; trama y degradado solo con `.wm-canvas--trama` |
| D-02 | El movimiento forma parte de la experiencia | Aceptada | Tokens `motion-*`, `ease-*`; utilidades `.wm-anim-*`, `.wm-stagger` |
| D-03 | Titulares en Light, siempre más grandes que en negrita | Aceptada | `hero` 96/300, `h1` 60/300, `h2` 40/300, `slide-title` 84/300 |
| D-04 | Línea verde fina (2 px) bajo títulos e imágenes como seña de identidad | Aceptada | Token `line-accent`; `.wm-hero`, `.wm-headline`, `.wm-ruled`, `.wm-thumb`. Siempre trazo sólido del mismo grosor: 2 px en web, línea de 1,5 pt en slides |
| D-05 | Iconos en contenedor cuadrado; el círculo, como prueba posterior | Aceptada | `.wm-icontile` |
| D-06 | Sin border-radius; puntos y nodos cuadrados | En prueba | Todos los `radius-*` = 0 |
| D-07 | Evitar bordes; campos con solo línea inferior, que pasa a verde de 2 px al enfocar, en los dos temas. Excepción: casillas y radios llevan un halo verde difuso como foco (D-27) | Aceptada | `.wm-input`, chips, botones, marco de navegador |
| D-08 | Contenido sin caja. Superficie plana (sin borde, radio ni sombra, con la línea verde abajo) solo en tres casos: objetos concretos (formato, oferta, contacto); bloque que es un único destino o acción (`surface-strong`, se llena de verde al pasar); panel de datos técnicos (`surface`). Sombras y brillos solo como respuesta a pasar o enfocar, nunca en reposo (D-28, D-30); en reposo, solo `shadow-md` para lo que flota | Aceptada | Card, ChannelCard, StudyCard… sin caja; FormatCard, OfferList, ContactCard, NavCard, ActionBlock, FormatSheet y Support con superficie; `.wm-surface-link` y `.wm-surface-panel` |
| D-09 | Pivot fijo que sigue el scroll: índice de palabras grandes en Light de los subcontenidos de una misma página; marca la sección que se lee y salta a ella al pulsar. Segunda variante: filtro de primer nivel (D-32) | En prueba | `.wm-pivot.wm-pivot--sticky` + `wemass-pivot.js`; Creative Studio (formularios largos) y especificaciones (fichas de formato) |
| D-10 | Texto gigante, plano y tenue, que sale del encuadre y se apoya en el pie | En prueba | `.wm-ghost`, token `ghost` |
| D-11 | La línea verde subraya todo el titular (hasta el final de su línea más larga) y arranca en el corte izquierdo de la página. Va a 1 px bajo el trazo más bajo de la última línea, detrás del texto (posición revisada en D-43; antes ~0,3 em). El titular se ancla por abajo para que, si crece, crezca hacia arriba | Aceptada | `.wm-hero`, `.wm-headline`, `.wm-ruled` (`margin-top` por clase); generador PPT |
| D-12 | En slides de contenido el titular cabe en una línea; si no, se acorta | Aceptada | Plantillas PPT (el generador avisa si pasa a dos líneas) |
| D-13 | Cabecera de slide compacta: unos 75 px a 1920 (logo de 140 px de ancho, filete en y = 76) | Aceptada | Plantillas PPT, SlideLayout |
| D-14 | Índice inferior (SlideNav) con 56 px entre secciones y sin partir palabras | Aceptada | Plantillas PPT, `.wm-slidenav` |
| D-15 | En PowerPoint, bloques de texto en Titillium Web Light. Un bloque entero con peso (antetítulo, etiqueta, meta) usa la familia real (Titillium Web SemiBold, Montserrat SemiBold), nunca la negrita de PowerPoint aplicada a todo el bloque. Dentro de un párrafo sí se permite negrita en palabras o frases que fluyen con el texto normal | En prueba | Plantillas PPT y generador (tema: cuerpo en Light) |
| D-16 | Las imágenes de canales y propiedades de terceros respetan la forma de su arte original: si el arte del canal es circular, se muestra en círculo; si no, en cuadrado. Es una excepción a D-06 solo para ese arte | Aceptada | ChannelTiles (`.wm-tile--round`) |
| D-17 | Bloque de acción: todo el bloque es el botón (descarga y galería) | Aceptada | ActionBlock (`.wm-action`) |
| D-18 | BrowserFrame: skins a todo el ancho y resto a tamaño de pieza | Aceptada | BrowserFrame (`.wm-browser--fluid`, `.wm-browser--fixed`) |
| D-19 | Ficha de formato: requisitos comunes, columnas por versión y un solo «Qué enviar» | Aceptada | FormatSheet (`.wm-versions`, `.wm-send`) |
| D-20 | Panel de compatibilidad: tags aceptados y dispositivos soportados | Aceptada | Support (`.wm-support`); Montserrat en tags técnicos |
| D-21 | Tarjetas de navegación para portadas de sección | Aceptada | NavCard (`.wm-navcards`, `.wm-navcard`) |
| D-22 | Menú lateral: un panel por sección y selección sin fondos | Aceptada | SideNav (`.wm-sidenav`) |
| D-23 | Movimiento entre páginas: fundido al fondo, rebote del elemento pulsado y entrada en cascada | Aceptada | `@view-transition`, `.wm-anim-bounce`, `.wm-page-leaving`; amplía D-02 |
| D-24 | En claro, `accent-text` solo desde 24 px (sustituido por D-42); objetivos táctiles de 24 px | Aceptada | Brand book (color); `.wm-state-text`, `.wm-hit`; todas las plataformas |
| D-25 | Colores de sintaxis y familia monoespaciada para bloques de código | Aceptada | Tokens `code-*` y familia `mono`; `.wm-code` |
| D-26 | Motor de iconos Lucide en CSS y fuentes en WOFF2 | Aceptada | `05_ui/iconos-lucide/icons.css`; `04_tipografias/*/woff2/`; `@font-face` con WOFF2 y TTF de respaldo |
| D-27 | Casillas y radios geométricos: cuadrados, un solo borde, marca y cuadrado interior en `accent` | Aceptada | Choice (`.wm-choice`, `.wm-check`, `.wm-radio`); foco con halo verde |
| D-28 | Campos: fondo y línea verde al pasar, brillo leve al enfocar; buscador con lupa Lucide | Aceptada | Field (`.wm-input` al pasar y enfocar); `.wm-search` |
| D-29 | Desplegables de barra: panel a todo el ancho que se abre de arriba abajo en cada apertura | Aceptada | Facet (`.wm-facet`) + `05_ui/wemass-facet.js` |
| D-30 | Tarjeta de galería al pasar: sombra de luz cenital y glow en la línea inferior | Aceptada | FormatCard en galería (`.wm-lift`); tokens `glow` y `shade` |
| D-31 | Movimiento en galerías densas: cascada limitada, entrada al hacer scroll, inclinación al pulsar y presupuesto de rendimiento | Aceptada | `.wm-grid-dense`, `.wm-reveal`; cascada limitada a 12; amplía D-02 y D-23 |
| D-32 | Pivot como filtro de la categoría principal, con recuentos, URL compartible y entrada lateral | Aceptada | Pivot, variante `--filter` |
| D-33 | Selector de tema Sistema · Claro · Oscuro, con Sistema por defecto | Aceptada | ThemePicker (`.wm-theme-picker`) + `05_ui/wemass-theme.js`; todas las plataformas |
| D-34 | Guía de consumo: nombres de clase reservados, copia de archivos, foco, tema oscuro y verificación | Aceptada | `INSTRUCCIONES_PLATAFORMAS.md`; clases tipográficas `.wm-type-*`; `05_ui/wemass-motion.js` |
| D-35 | En pantalla, todo elemento interactivo responde a pasar el ratón, al foco de teclado y al pulsar; desactivado se atenúa y no responde | Aceptada | Brand book (Estados interactivos); capa de estados de `wemass.css` (`--wm-press`, `--wm-nudge`); todas las fichas interactivas |
| D-36 | Relleno desde la línea en bloques de destino: al pasar o enfocar, la línea verde sube hasta llenar el bloque (`motion-slow`, `ease-in-out`), el texto cambia de color de una vez a mitad de recorrido y el icono acompaña | Aceptada | ActionBlock (`.wm-action`, `--gallery`), NavCard, `.wm-surface-link` |
| D-37 | ThemePicker en varios idiomas: textos leídos de atributos `data-l-*` del contenedor, español por defecto; `title` en cada opción y modo solo iconos; `.wm-theme-switching` durante el cambio | Aceptada | `05_ui/wemass-theme.js`; ThemePicker (`.wm-theme-picker--icons`) |
| D-38 | Degradado de marca azul → violeta (`gradient`) en cuadrados de icono y en bloques destacados; en el bloque degradado el icono va sin cuadrado | Aceptada | Tokens `gradient`, `on-gradient`, `on-gradient-muted`; `.wm-icontile--gradient`, `.wm-block--gradient`; mediakit 2027 |
| D-39 | Slides: imagen de apoyo a sangre, sin línea y fundida con `bg`; contenido centrado en vertical; línea del titular bajo los descendentes (posición en D-43); movimiento desde la línea con «Transformar» y un clic por slide, sin nada que dure más que la entrada (ni Ken Burns), viñetas como carácter y las mismas formas `!!` en todas las slides (ampliada 2027.0.5) | Aceptada | SlideLayout; brand book (Principios, Color, Línea verde, Maquetación, Imágenes); generador de `08_presentaciones/` |
| D-40 | Slides sin caja ni borde (espacio y alineación en su lugar), viñetas cuadradas verdes, imágenes a ras de tarjeta, texto gigante con transparencia, jerarquía en `ink` y etiquetas destacadas con relleno; tema claro en slides | Aceptada | SlideLayout; brand book (Principios, Elementos gráficos, Superficies); mediakit 2027 v6 oscuro y claro |
| D-41 | Fondos suaves de estado (danger, warning, info, success) para campos con error y mensajes, sin caja ni borde | Propuesta | Tokens `*-bg` de estado; Creative Studio (`--wm-x-*-bg`) |
| D-42 | En claro el verde no va como texto a ningún tamaño: `accent-text` (antes #6E9310) y `focus` pasan a `ink`, y en oscuro `on-accent-subtle` (antes `brand-green-light`) también; cifras, frases y etiquetas en tinta con guion, marcador o subrayado `accent`. Sustituye la parte de color de D-24 | Aceptada | Tokens `accent-text`, `focus`, `on-accent-subtle`; AudienceGrid, Tag; brand book (Color); `.wm-send`, `.wm-support`, `.wm-navcard`; tema BookStack |
| D-43 | Ninguna imagen lleva línea verde debajo (capturas, BrowserFrame, ChannelTiles), también en web; en tarjeta, la línea es de la tarjeta entera. La insignia W+ de FormatCard va en la esquina de la tarjeta, montada en el borde y por encima de todo. La línea del titular va detrás del texto y, por defecto, su borde superior a 1 px bajo el trazo más bajo de las letras (0,237 em bajo la línea base en Titillium Light) | Aceptada | `.wm-thumb`, `.wm-browser__view`, `.wm-tile__img`, `.wm-format .wm-wbadge`, `.wm-headline`, `.wm-hero`; generador (`headline`); SlideLayout; AccentBar, FormatCard, BrowserFrame, ChannelTiles; brand book (Imágenes) |
| D-44 | En todas las slides numeradas el número de página va abajo a la derecha, en el pie, en Montserrat; nunca en la cabecera ni junto a la sección. Portada y cierre, sin número | Aceptada | Generador (`chrome`); SlideLayout, PageHeader, PageFooter; brand book (Maquetación) |
| D-48 | Cifras: el número en `ink` (blanco en oscuro) y el signo que lo acompaña (+, >, ~) en `accent-text`; en claro, todo en tinta. Los números, también los gigantes de fondo, en Montserrat SemiBold y nunca en cursiva | Aceptada | Generador (`kpi`, `ghost`); SlideLayout; brand book (Tipografía); mediakit v9 |
| D-49 | Slides en oscuro: fondo rozando el negro (#05060E) con halos azul y morado tenues del degradado D-38. Portada sin texto pequeño en verde: antetítulo y entradilla en `ink`; solo la última línea del titular puede ir en `accent-text`. Celdas de muros de logos con un degradado muy discreto | Aceptada | Generador (`makeBackgrounds`, `headline` `lastColor`, `transitions.py` 3A3FE3); maquetas (`portada`); SlideLayout; mediakit v9 |
| D-50 | Maqueta de titular a la izquierda y contenido a la derecha para listas y secuencias verticales (contexto, pasos); el contenido no se recentra. Opciones alternativas (p. ej. los dos modos de Connect) van una al lado de la otra; la versión en columnas queda como maqueta `dosColumnas` | Aceptada | Generador (`contentSide`, `layout.py` `!!side`); mediakit v9 slides 2, 5 y 15; SlideLayout |

## Preguntas abiertas

- **D-05**: ¿se prueba el círculo en iconos de acción?
