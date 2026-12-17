# CHANGELOG · Sistema de diseño WEMASS

## 2027.0.9 — 2026-12-17

Cambios y arreglos acordados tras el mediakit v7 y la revisión del sistema.

**Color**
- **D-42** (Aceptada): en tema claro el verde no va como texto a ningún tamaño. `accent-text` (antes #6E9310) y `focus` pasan a `ink`; cifras, frases y etiquetas van en tinta con guion, marcador o subrayado `accent`. Sustituye la parte de color de D-24.
- En tema oscuro, el texto sobre `accent-subtle` (`on-accent-subtle`; fuentes de AudienceGrid, `wm-tag--subtle`) pasa de `brand-green-light` a `ink` (blanco). `brand-green-light` no va como texto.
- Diagramas (`pipeline-alt/instalar.py` y la guía de estilo del skill): el énfasis en claro pasa a tinta; el verde lo pone el relleno `accent-tint`.
- Tema de BookStack: anillo de foco en tinta.

**Líneas, imágenes y tarjetas**
- **D-43** (Aceptada): ninguna imagen lleva línea verde debajo (`wm-thumb`, `wm-browser__view`, `wm-tile__img`; FormatCard, BrowserFrame, ChannelTiles); en tarjeta, la línea es de la tarjeta entera.
- **Línea del titular**: va detrás del texto y, por defecto, con su borde superior a 1 px bajo el trazo más bajo de las letras (la «g» de Titillium Web Light baja 0,237 em bajo la línea base). Antes, ~0,3 em. En el generador (`headline`) y en `.wm-headline` / `.wm-hero`.
- **Insignia W+** de FormatCard: en la esquina de la tarjeta, montada en el borde y por encima de todo.
- **NumberedCard** sin icono; el título se alinea arriba con la placa del número (su primera línea, centrada en ella).
- **Viñetas siempre cuadradas**, también en la página del brand book (tenía viñetas redondas).

**Presentaciones**
- **D-44** (Aceptada): en todas las slides numeradas el número de página va abajo a la derecha, en el pie; portada y cierre sin número. Corregidos brand book y PageHeader, que aún lo ponían en la cabecera.
- **Sin barra lateral verde** en ningún bloque: «Medimos:» en las slides Hoy → 2027 pasa a línea de texto bajo un filete.
- **Mediakit v7** (oscuro y claro): feedback del 16/12 (sin línea en portada, portadillas y cierre; número de página abajo a la derecha; sección arriba a la derecha y sin antetítulo; sin línea bajo imágenes; más maquetas a dos columnas; sin iconos si hay fotos; títulos sin punto; sin bloques morados grandes; slide final con mockup en ordenador, móvil y TV), slides mejoradas de la v6 modificada y posts reales en la slide de social.
- `SlideLayout` y `SlideElements` actualizados a la v7.

**Mediakit v8 y v9**
- **v8**: sitelist 2027 en dos slides de Real World (web, audio y social con muros de logos; CTV con The Channel Store, Love TV y FAST/AVOD), con los logos originales y los textos y fuentes de la referencia.
- **D-48** (Aceptada): cifras con el número en `ink` y el signo en `accent-text`; números en Montserrat SemiBold, nunca en cursiva. Arreglado: los números gigantes salían en cursiva (PowerPoint resolvía Montserrat en negrita a Bold Italic).
- **D-49** (Aceptada): fondo oscuro de slides casi negro con matices azul y morado; portada sin texto pequeño en verde y última línea del titular en acento; celdas de logos discretas.
- **D-50** (Aceptada): maqueta de titular a la izquierda (`contentSide`); opciones alternativas lado a lado (slide 5).
- **v9** (oscuro y claro) recoge el feedback del 17/12 y los cambios hechos a mano sobre la v8 oscura. La versión web del mediakit y sus plantillas se hacen en `wemass-decks`.
- El estilizador usa primero el catálogo de `maquetas.js` (21 maquetas) y cae en sus maquetas propias si el contenido no cabe; `catalogo:<maqueta>` en `plan.json` la fuerza. Arreglado: en Tech no generaba los fondos.

**Estilizar cualquier presentación**
- `construir.ps1 -Origen x.pptx` convierte cualquier `.pptx` al sistema, sin depender de que el origen sea el mediakit: `extraer.py` saca contenido, imágenes, tablas, gráficos y notas; `estilizar.js` elige maqueta por slide (portada, divisoria, cierre, tabla y gráfico nativos, numerada, cifras, texto con imagen, rejilla de imágenes, columnas, lista y posicional para diagramas) y la construye con el motor. Probado con tres presentaciones distintas, en claro y oscuro.
- Cada ejecución deja `plan.json` (maqueta por slide, editable y reutilizable con `-Plan`) y `avisos.txt` (lo que hay que revisar). Cuerpo mínimo 14 pt; lo que no cabe se reparte en slides de continuación con aviso. Prácticas tomadas de PowerPoint Template Applier (Microsoft, MIT).
- `imageSlot` admite `fija`: imagen de contenido que se centra con el texto, sin zoom ni máscaras.

**Lectura por agentes y repositorio abierto**
- `AGENTS.md` (y `GEMINI.md`, que remite a él) en el repositorio abierto: instrucciones para ChatGPT, Codex, Gemini, Claude, Copilot o Cursor, con las reglas que más se rompen. `llms.txt` y `00_CONTEXTO.md` recogen las reglas nuevas.
- **Política**: cada versión del sistema se lleva también al repositorio abierto, sin material confidencial (`publico/LEEME-publicar.md`).
- `SlideElements` ya no nombra carpetas internas (el filtro del repositorio abierto lo detuvo).

**Exposición del sistema**
- `05_ui/exposicion.html` reúne en una página: fundamentos, **elementos HTML base** con el tema, componentes y presentaciones (**maquetas de slide** y elementos de slide de la v7, claro y oscuro).
- **Capa base opcional** en `wemass.css` (`class="wm-base"`): titulares, texto, listas con viñeta cuadrada, tablas, formularios, cita, código y desplegable con el tema. Especificidad 0: no cambia nada en las plataformas que no la usen.
- `08_presentaciones/generador/recortes.py` saca los recortes y las maquetas de los renders (antes se hacían a mano).
- Arreglado: los estilos propios de la página pisaban los títulos de los componentes.
- `scripts/exportar-publico.py`: adaptado al texto nuevo de SlideElements; la versión pública sigue sin recortes ni maquetas.

## 2027.0.8 — 2026-12-15

- **Sin sombras en slides, explícito** (`SlideLayout`, `llms.txt`): una prueba con ChatGPT puso sombra en la línea verde y otros elementos porque las librerías de `.pptx` (python-pptx y similares) las heredan del tema. La regla pasa a decirlo y a dar el remedio.
- **`scripts/comprobar-pptx.py`**: detecta sombras, brillos, esquinas redondeadas y elipses en cualquier `.pptx`, y con `--arreglar` quita las sombras. Comprobado contra un archivo de python-pptx con sombras (reproduce el fallo, lo detecta y el arreglo lo deja plano al abrirlo en PowerPoint). Las v6 del mediakit pasan limpias.

## 2027.0.7 — 2026-12-15

- **Generador de presentaciones**: el motor (`motor.js`) queda separado del contenido. El mediakit (`build.js`) pasa a ser solo sus diapositivas; sus tres variantes salen igual que antes. `ejemplo.js` es una presentación de ejemplo de 7 diapositivas con contenido ficticio, en claro y oscuro, que sirve de plantilla. `construir.ps1` acepta `-Contenido <archivo>`.
- **Repositorio público**: el generador (motor, ejemplo y posproceso, sin el mediakit ni las fotos) se publica en `08_presentaciones/generador/`. Portada con los estilos principales (reglas, paleta, tipografía) y enlaces a la exposición y al catálogo de componentes; `VERSION` y release por versión.
- `scripts/exportar-publico.py` actualiza el repositorio público de forma incremental.

## 2027.0.6 — 2026-12-15

- **Corrección** en `wemass.css`: los puntos de control del marco de navegador (`.wm-browser__ctl`) pasan a cuadrados (`radius-full`), como el resto de puntos. Las plataformas deben actualizar su copia.
- **`tokens.json`**: el campo `release` vuelve a coincidir con este CHANGELOG (estaba en 2027.0).
- **Elementos de slide** (`01_marca/componentes/SlideElements.md`): ficha de los 17 elementos visuales del mediakit, con sus tokens y su sitio en el generador.
- **Generador de presentaciones**: lee los colores de `02_tokens/tokens.json` (y el degradado D-38 de su token `gradient`) en lugar de tenerlos escritos a mano. Las v6 salen idénticas.
- **Sincronización de plataformas**: `scripts/sincronizar-plataforma.py` compara o actualiza la copia `ds/` de una plataforma con este repo y deja `VERSION-DS.txt`. Perfil `helper` para CreativeHelper.
- **Página de exposición** de tokens, componentes y elementos de slide: `05_ui/exposicion.html` (la genera `05_ui/construir_exposicion.py`).

## 2027.0.5 — 2026-12-15

- **D-40** (Aceptada), reglas de slides surgidas del mediakit 2027 (v6, oscuro y claro):
  - **Sin caja ni borde** en el contenido; se agrupa con espacio y alineación. Un separador solo vale donde no hay caja o fondo que agrupe.
  - **Viñetas** siempre cuadradas, en `accent`, sin sombra y alineadas con la primera línea de su texto.
  - **Imágenes dentro de tarjetas** a ras, sin margen. **Texto gigante** (`ghost`) siempre con transparencia.
  - **Jerarquía**: titulares de bloque y subtítulos de cifras en `ink`; `ink-muted` solo para datos poco relevantes, nunca en entradas de sección. **Etiquetas destacadas** (píldoras, «Exclusivo», «Pack», «Medimos:») con relleno, no solo texto.
  - **Marcas en titular**: el logotipo WEMASS respeta la línea base del texto; el W+ va sin bloque de fondo.
  - **Tema claro en slides**: misma estructura; el verde nunca como texto (tinta); texto sobre degradado en blanco; la imagen de apoyo, oscura, se funde más corto y con velo casi opaco bajo cabecera y pie para que la tinta se lea.
- **D-39** ampliada, movimiento: **un solo pase por slide**. Nada dura más que la entrada; se retira el Ken Burns de la imagen de apoyo (un efecto en marcha hace que el primer clic solo lo termine y exige un segundo). Las viñetas van como carácter dentro de su texto, porque un cuadrado suelto vuela entre slides con «Transformar». Todas las slides llevan las mismas formas con nombre `!!` (titular, línea, ghost, navegación); si una existe en una slide y en otra no, la línea se desvanece en vez de deslizarse.

## 2027.0.4 — 2026-12-10

- **D-39** (Aceptada): en slides, la imagen de apoyo (portada, divisorias, imagen lateral) va a sangre, de arriba abajo y hasta el borde, sin línea verde y detrás de todo, fundida con `bg` por el lado del contenido (y arriba y abajo si hay cabecera y pie). Las imágenes dentro de tarjetas no cambian. Además: la línea del titular a ~0,3 em de la línea base; el contenido centrado en vertical entre el bloque titular y el pie; y el movimiento de SlideLayout pasa a «Transformar» en todo el deck, con la línea mandando cada entrada y un clic por slide.

## 2027.0.3 — 2026-12-09

- **D-38** (Aceptada): degradado de marca `gradient` (azul `#0E2CC2` → violeta `#560BB5`, violeta del 60 % al final) con `on-gradient` y `on-gradient-muted`. Solo en el cuadrado de icono (`.wm-icontile--gradient`) y en el bloque destacado (`.wm-block--gradient`), donde el icono va sin cuadrado. Es la única excepción a «plano»; nunca en fondos, texto, botones ni líneas. Surge del mediakit 2027.

## 2027.0.2 — 2026-12-03

- **D-37** (Aceptada): `wemass-theme.js` lee sus textos de atributos `data-l-*` del contenedor (español por defecto), pone `title` en cada opción, admite el modo solo iconos (`data-icons-only` o pantallas estrechas) y marca `<html>` con `.wm-theme-switching` durante el cambio. Especificaciones puede retirar su copia del script y usar la del sistema.
- Las propuestas ya incorporadas se han borrado de `09_decisiones/propuestas/`; su historial queda en git.

## 2027.0.1 — 2026-12-03

- **D-36** (Aceptada): en los bloques de destino (ActionBlock, NavCard, `.wm-surface-link`), al pasar o enfocar, la línea verde sube hasta llenar el bloque en `motion-slow` con `ease-in-out`. El texto cambia de color de una vez cuando el verde llega a su altura. El icono acompaña: la flecha avanza 4 px, la descarga baja 3 px y la galería (`wm-action--gallery`) crece un 15 %. Con movimiento reducido, cambio inmediato.
- Especificaciones: sustituye `--wm-x-hover-fill` por `var(--motion-slow) var(--ease-in-out)`.

## 2027.0 — 2026-12-03

Versión vigente. Reglas completas en `01_marca/brand-book.md`; reglas en vigor e IDs en `09_decisiones/INDICE.md`.

A partir de aquí, cada cambio aceptado se anota en este archivo con su versión y fecha.
