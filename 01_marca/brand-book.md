# Sistema de diseño WEMASS

WEMASS es un marketplace de publicidad premium: web, mobile, audio y CTV desde una única activación. Este sistema define cómo se ven y se comportan sus piezas comerciales, presentaciones e interfaces, con un tema **claro** y uno **oscuro** que comparten los mismos nombres de token. El verde del logo es el único acento.

La tipografía organiza la página, el contenido va sin cromo, todo es plano y el movimiento explica la navegación.

## Principios

1. **Plano.** Fondos de color plano, sin imágenes de fondo, sin radios y sin sombras en reposo. Excepciones: el degradado de marca (D-38) en cuadrados de icono y bloques destacados, y la imagen de apoyo a sangre de las slides (D-39), que se funde con el fondo.
2. **Tipografía como estructura.** Titulares grandes en Light; la jerarquía la marcan el tamaño y el aire, no las cajas.
3. **Un solo acento.** El verde (`accent`) marca: la línea bajo títulos e imágenes, el elemento activo, la acción principal. Como máximo un ~30 % de la composición, normalmente mucho menos.
4. **Contenido sin caja.** Los bloques se agrupan con aire y alineación. Solo lleva superficie lo que es un objeto, un destino o un panel técnico.
5. **Movimiento con sentido.** Entra deprisa y frena; explica de dónde viene y adónde va cada cosa.
6. **Todo responde.** En pantalla, lo que se puede pulsar reacciona a pasar el ratón, al foco y al pulsar.
7. **Mismo token, dos temas.** Se diseña con tokens semánticos (`bg`, `ink`, `accent`…), nunca con hex.

## Voz y contenido

- Español de España, directo, orientado a beneficio. Los términos de industria en inglés se mantienen sin cursiva (Brand Safety, Full funnel, Private Deal, CTV, viewability).
- **Titulares en sentence case**, cortos: «Vídeo vertical en el lateral», «El contenido se vuelve entorno».
- **Antetítulo** en MAYÚSCULAS con el formato «Categoría · Nombre»: «SKIN · SKINVERTICALVIDEO», «03 · FORMATOS EXCLUSIVOS».
- **Claim** final de dos frases nominales: «Una skin. Múltiples experiencias.»
- **Chips** con atributos en sentence case: «Formato 9:16», «Integrado al site».
- **Meta** de cabecera y pie en MAYÚSCULAS. Toda pieza con contenido de ejemplo lo declara («MOCKUP FICTICIO · MARCA WEMASS OFICIAL»).
- Claim de marca: «Web + Mobile + Audio + CTV desde una única activación».
- Tuteo al cliente; primera persona del plural para Wemass. Botones en infinitivo («Solicitar propuesta»). Sin emoji.
- En piezas comerciales oscuras se admite el titular en MAYÚSCULAS con una frase en verde (`wm-headline--campaign`).

## Logo

- Archivos (grupo **Logo › SVG/color**): fondo claro → `wemass-fondosclaros.svg`; fondo oscuro → `wemass-fondososcuros.svg`; una tinta → `wemass-tinta-dark.svg` / `wemass-tinta-white.svg`. Los PNG son para Office y correo.
- Dibujado inline, las letras usan `logo-ink` (#26343F en claro, blanco en oscuro) y las barras, `brand-green`.
- Zona de exclusión: la altura de la «E». Ancho mínimo: 100 px.
- Prohibido: estirar, recolorear, contornear, sombrear, aplicar degradados o reescribir «wemass» en otra tipografía.

## Iconos de marca

- El símbolo **W+**, el favicon y el icono circular van **separados del logotipo** (BrandIcon).
- El W+ nunca sustituye al logotipo, salvo en favicon, avatar e icono de app.
- Favicon y avatar son archivos de marca cerrados y conservan su forma. Dentro de una pieza, la insignia W+ va en un cuadrado recto.

## Color

**Paleta de marca:** `brand-navy` #26343F, `brand-green` #A0D618, `brand-white`; secundarios `brand-night` #051726, `brand-slate` #515D65, `brand-green-light` #D9EFA3, `brand-gray` #EDEDED.

| token | claro | oscuro | para |
| --- | --- | --- | --- |
| `bg` | #F7F9F7 | #051726 | fondo de página y slide |
| `surface` | #FFFFFF | #0F2231 | paneles técnicos, tarjetas planas |
| `surface-strong` | #F1F4F2 | #26343F | bloques pulsables, chips, barras |
| `ink-strong` / `ink` | #24333D | blanco | todo el texto |
| `ink-muted` | #59666D | #A9B4BC | texto menos relevante: entradillas, meta, ayudas |
| `border` / `divider` / `border-strong` | #DFE5E2 / #D4DAD7 / #7E888F | #22384A / #2E4352 / #7D8B95 | filetes y controles |
| `accent` + `on-accent` | verde + #24333D | verde + #24333D | línea, acción principal, marcadores |
| `accent-text` | `ink` | `brand-green` | verde como texto solo en oscuro; en claro, tinta con marca verde (D-42) |
| `ghost` | #ECF0ED | #0C2236 | texto gigante de fondo |
| `glow` / `shade` | verde / tinta 22 % | verde / negro 60 % | brillo y sombra solo al pasar o enfocar |
| `code-*` | — | — | colores de sintaxis en bloques de código |
| `zone-safe` / `zone-extended` | #00AD58 / #263B44 | igual | guías de zonas de skins |

Reglas:
- El fondo es siempre plano: `bg`, nunca blanco puro y nunca una imagen. Como textura solo se admite el texto gigante (`ghost`). En slides, la imagen de apoyo a sangre (D-39) no es fondo: ocupa su lado y se funde con `bg`.
- **Verde en tema claro.** Nunca como texto, a ningún tamaño (D-42; el antiguo #6E9310 queda deprecado), tampoco en estados de interfaz (menú, enlace activo, pestañas): ahí va tinta. Frase destacada: marcador verde bajo el texto en tinta. Enlaces: tinta con subrayado verde de 2 px. Métricas: tinta con guion verde. Iconos en `brand-green`, siempre junto a texto.
- **Verde en tema oscuro.** `brand-green` sirve también como texto (≥9:1).
- Sobre `accent` el texto es `on-accent`, nunca blanco. Sobre `zone-safe`, `zone-on`.
- `zone-safe` es exclusivo de las guías técnicas de skins.
- Estados (`danger`, `warning`, `info`, `success`) siempre con icono y palabra.
- Todos los pares texto/fondo cumplen WCAG AA en los dos temas. Objetivos pulsables de al menos 24×24 px.

## Tipografía

- **Titillium Web** (`display` y `text`): todo el texto.
  - Titulares en **Light**, siempre más grandes que si fueran en negrita: `hero` 96 (interlineado 0,95, tracking −0,03 em), `h1` 60, `h2` 40, título de slide 84 a 1920. Negrita solo en títulos cortos, etiquetas y botones.
  - Texto: `lead` 21, `body-lg` 18, `body` 16, `body-sm` 14, `chip` 13, `caption` 12.
  - Interfaz y meta: `eyebrow` 13 bold +0,15 em, `meta` 12 +0,15 em, botones 15.
- **Montserrat** (`numeric`): números y elementos especiales. Cifras clave (`kpi`), números de índice (`index-num`), placas numeradas y número de página (`num-label`), contadores y recuentos, metadatos técnicos («ZIP · 3,6 MB») y tags técnicos (`VAST`, `1x1`). Nunca en párrafos ni en titulares de texto, y nunca en cursiva. En una cifra, el número va en `ink` y el signo (+, >) en `accent-text` (D-48).
- **Monoespaciada** (`mono`): solo en código, con los colores `code-*`.
- **Clases**: cada estilo se aplica con `.wm-type-<estilo>` (`.wm-type-hero`, `.wm-type-lead`, `.wm-type-tag`…). No hay clases genéricas.
- Mayúsculas solo en `eyebrow`, `meta` y tags.
- **En PowerPoint**: bloques de texto en Titillium Web Light. Un bloque entero con peso usa la familia real (Titillium Web SemiBold, Montserrat SemiBold), nunca la negrita de PowerPoint. Dentro de un párrafo sí vale negrita en palabras o frases. Incrusta las fuentes al guardar.
- **En web**: fuentes en WOFF2 con TTF de respaldo (`04_tipografias/*/woff2/`).

## Elementos gráficos

- **Línea verde** (`line-accent`, 2 px; 1,5 pt en slides): la seña de identidad.
  - Bajo cada titular: subraya todo el titular, hasta el final de su línea más larga, y arranca en el **corte izquierdo de la página**. Va detrás del texto, con su borde superior a 1 px bajo el trazo más bajo de las letras (posición por defecto; D-43). El titular se ancla por abajo: si crece, crece hacia arriba y nunca pisa la línea.
  - Bajo cada tarjeta plana, nunca bajo una imagen o captura (D-43).
  - Siempre trazo sólido del mismo grosor de punta a punta.
- **Barra corta** (28×3 px) delante de antetítulos y métricas; **barra de la E** (36×10 px) sobre el claim; **barra de 3 px** bajo el elemento activo de la navegación.
- **Sin radios.** Todo es recto: bloques, botones, campos, chips, marcos, puntos de estado, nodos y viñetas. Las viñetas son siempre cuadradas, en `accent`, sin sombra y alineadas con la primera línea del texto (D-40). Excepción: el arte de canales de terceros conserva su forma original (circular si el arte lo es).
- **Sin bordes** salvo la línea inferior de los campos y el borde de casillas y radios.
- **Iconos en cuadrado** (`wm-icontile`) en las entradas de bloque, siempre al lado del título.
- **Degradado de marca** (`gradient`, D-38): de azul a violeta, con el violeta del 60 % al final. Es la única excepción a «plano» y solo va en dos sitios:
  - el **cuadrado de icono** (`wm-icontile--gradient`), con el icono en `on-gradient`;
  - el **bloque destacado** (`wm-block--gradient`): todo el bloque en degradado y el icono **suelto, sin cuadrado**, al lado del título. Título en `on-gradient`, texto en `on-gradient-muted`. Nunca un cuadrado degradado dentro de un bloque degradado.
  - Nunca en fondos de página, texto, botones, chips ni líneas. Un bloque destacado por fila o grupo, no como fondo de todo.
- **Texto gigante** (`wm-ghost`): una palabra o número enorme y tenue que sale del encuadre y se apoya en el pie. Uno por pieza, en portadas, divisorias y cierres.
- **Trama** de + o w y W grande: opción para piezas de marca (`wm-canvas--trama`), nunca por defecto.
- **Guía de zonas** (ZoneMap) para skins.

## Superficies

El contenido va **sin caja**. Lleva superficie plana (sin borde, radio ni sombra, con la línea verde de 2 px abajo) solo en tres casos:
- **Objetos concretos**: formato (FormatCard), oferta (OfferList), contacto (ContactCard).
- **Destino o acción**: todo el bloque es un enlace (NavCard, ActionBlock). Fondo `surface-strong`; al pasar o enfocar, la línea verde de abajo sube hasta llenar el bloque y el icono acompaña.
- **Panel de datos técnicos** (FormatSheet, Support). Fondo `surface`.

En **slides** (D-40) ni siquiera esas tres llevan borde, y el contenido corriente no lleva caja: el separador entre bloques solo vale si no hay caja ni fondo que agrupe. Imágenes dentro de tarjeta, a ras. El texto gigante (`ghost`) va siempre con transparencia. Titulares de bloque y subtítulos de cifras en `ink`; `ink-muted` solo para datos poco relevantes, nunca en entradas de sección. Las etiquetas destacadas (píldoras, «Exclusivo», «Pack», «Medimos:») llevan relleno de color o barra, no solo texto.

Sombras: en reposo, solo `shadow-md` para lo que flota (desplegables, menús). Brillos y sombras de interacción (`glow`, `shade`) solo al pasar o enfocar.

## Maquetación

- **Slides (1920×1080).** Márgenes laterales 86–92 px. Cabecera compacta de ~75 px: logotipo de 140 px, filete vertical, descriptor y, a la derecha, la sección de la slide en verde; filete inferior en y = 76. Titular de contenido en Light 84 px a **una línea** (si no cabe, se acorta), con su línea verde. Pie con filete en y = 994, la SlideNav centrada y el **número de página abajo a la derecha**, en todas las slides numeradas; portada y cierre, sin número (D-44): 56 px entre secciones, sin partir palabras, la actual en tinta con la barra verde de 3 px. Portada y cierre, sin cabecera ni pie. La línea del titular va detrás del texto, con su borde superior a 1 px bajo el trazo más bajo de las letras (posición por defecto; D-43). El contenido se centra en vertical entre el bloque titular y el pie; las notas al pie se quedan pegadas al pie.
- **Showroom de formato.** Columna de texto a la izquierda (antetítulo → titular `hero` con su línea → entradilla → chips → claim) y la pieza grande a la derecha en un BrowserFrame plano.
- **Web.** Contenedor de 1748 px; columna de texto 4/12 y pieza 8/12; por debajo de 900 px se apila. La página recorta el desborde horizontal para que la línea del titular pueda nacer en el borde.
- **Documentación.** Menú lateral por sección (SideNav), fichas de formato con orden fijo (FormatSheet), tarjetas de navegación en portadas (NavCard), pivot fijo para saltar entre secciones de una página.

## Espaciado

- Base 4 px: `space-1` 4 … `space-9` 96.

## Movimiento

- Entra deprisa y frena (`ease-out`). Duraciones: `motion-fast` 120 ms (estados), `motion-base` 240 ms (bloques, línea), `motion-slow` 400 ms (secciones, paneles). Escalonado de 40 ms (`motion-stagger`). En interfaz nada pasa de 400 ms.
- Coreografía de entrada: el titular entra en lateral, la línea verde se dibuja de izquierda a derecha y los bloques suben 16 px, escalonados. El texto gigante, con un fundido lento.
- Entre páginas: el contenido se funde al fondo, el elemento pulsado rebota y la página nueva entra con una transición de vista; las hijas de una sección recién abierta entran en cascada.
- Bloques de destino: al pasar, el verde sube desde la línea hasta llenar el bloque en `motion-slow` con `ease-in-out`; el texto cambia de color de una vez cuando el verde llega a su altura; la flecha avanza 4 px, el icono de descarga baja 3 px y el de galería crece un 15 %.
- Galerías densas: rejilla nativa y `content-visibility`; al filtrar, solo las 12 primeras piezas entran en cascada; nada anima la posición de cada elemento.
- En slides: Empujar al cambiar de sección y Desvanecer dentro de una sección; la línea del titular con barrido desde la izquierda y los bloques con fundido escalonado.
- Con movimiento reducido: solo fundidos o nada.
- En JavaScript, las duraciones se leen de los tokens (`wemass-motion.js`), no se escriben a mano.

## Estados interactivos

En pantalla, **todo elemento con el que se puede interactuar responde a pasar el ratón, al foco de teclado y al pulsar**. Si algo es pulsable y no cambia en alguno de los tres, está incompleto.

| Estado | Qué cambia | Cómo |
| --- | --- | --- |
| Pasar | Color, fondo o línea; nunca solo el cursor | Bloques: `surface-strong` → `divider`, o el verde sube desde la línea hasta llenarlos. Texto: pasa a tinta o el subrayado se mueve. Imágenes: suben, amplían o se atenúan. |
| Foco | Contorno visible, solo con teclado (`:focus-visible`) | 2 px en tinta con 2 px de separación. Campos: línea verde de 2 px con brillo leve. Casillas y radios: halo verde. |
| Pulsar | Respuesta inmediata al clic o al toque | Bloques: se hunden (escala 0,97) y los verdes se oscurecen. Texto y palabras: bajan 1 px y pasan a tinta. |
| Desactivado | Se ve que no responde | Atenuado al 50 % y sin respuesta a pasar ni pulsar. |

- El foco nunca se quita sin poner otro en su lugar.
- En pantallas táctiles no hay «pasar»: pulsar y foco tienen que bastar por sí solos.
- Con movimiento reducido, pulsar solo cambia el color.
- Lo que no es pulsable (chips que solo describen, etiquetas, tags técnicos) no cambia al pasar.

## Iconografía

- Librería: **Lucide** (lucide.dev), fijada en `lucide-static@1.52.0`. Trazo 1,5, `currentColor`, 24/20/16 px.
- Un icono nunca ocupa una línea solo: va al lado del texto al que acompaña.
- En web puede usarse como máscara CSS (`05_ui/iconos-lucide/icons.css`, `--icon-start` / `--icon-end`).
- Nada de otros sets, emoji ni iconos rellenos.

## Imágenes

- Capturas y maquetas dentro de un BrowserFrame plano, sin línea verde debajo: ninguna imagen lleva línea (D-43); si va en tarjeta, la línea es de la tarjeta entera.
- **Imagen de apoyo en slides** (D-39): la imagen que acompaña al contenido sin ser un objeto concreto (portada, divisorias, imagen lateral) va **a sangre**: de arriba abajo y hasta el borde de su lado, **sin línea verde**, detrás de todo. Un degradado de `bg` por encima la funde con la página por el lado del contenido; con cabecera y pie, también arriba (por debajo del bloque titular) y abajo, para que el marco quede sobre fondo liso. Las imágenes dentro de tarjetas (formato, catálogo) siguen con su marco y su línea.
- En documentación, las skins se muestran a todo el ancho (1920×1000) y el resto de piezas a su tamaño real.
- El arte de las campañas de ejemplo no forma parte de la paleta de marca.
- Logos de publishers y canales en monocromo.

## Temas claro y oscuro

- **Claro** (`data-theme="light"`): estilo general de la marca. Web, showroom de formatos, propuestas, informes, documentación, UI.
- **Oscuro** (`data-theme="dark"`): piezas comerciales de alto impacto: mediakit, pitch, eventos, redes.
- Una pieza puede alternar por secciones (portada oscura + interior claro); dentro de un bloque no se mezclan.
- **Plataformas e interfaces**: el tema lo elige quien las usa con el selector Sistema · Claro · Oscuro (ThemePicker), con Sistema por defecto. Toda pantalla funciona en los dos temas.

## Componentes

- **Estructura**: PageHeader, PageFooter, SlideNav, ShowroomLayout, SlideLayout, Pattern, BrowserFrame.
- **Navegación**: SideNav, Pivot, SectionIndex, NavCard, ThemePicker.
- **Contenido**: Headline, Claim, Tag, Button, ActionBlock, Card, ChannelCard, FormatCard, NumberedCard, OfferList, StudyCard, ContactCard, LogoPanel, ChannelTiles.
- **Documentación**: FormatSheet, Support.
- **Datos**: Stat, AudienceGrid, FunnelMatrix, PhaseTimeline.
- **Presentaciones**: SlideElements (los 17 elementos visuales de las slides del mediakit).
- **Formularios**: Field, Choice, Facet.
- **Marca**: Logo, BrandIcon, AccentBar.
- **Iconografía**: Icon.

Cada componente tiene su ficha en `01_marca/componentes/`.

## Plantillas PowerPoint

- 16:9, tema claro y oscuro con la misma estructura (SlideLayout). Tipos: portada, divisoria, contenido (columnas, datos, formatos, logos, rejilla 2×2, línea de tiempo) y cierre.
- Tema de Office: Oscuro 1 #24333D, Claro 1 #F7F9F7, Oscuro 2 #051726, Claro 2 #FFFFFF, Énfasis 1 #A0D618, Énfasis 2 #59666D, Énfasis 3 #D9EFA3, Énfasis 4 #00AD58. Fuente de cuerpo Titillium Web Light; números en Montserrat.
- Referencia: la muestra del mediakit (no se publica).
