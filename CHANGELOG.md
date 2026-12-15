# CHANGELOG · Sistema de diseño WEMASS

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
