# SectionIndex

Índice de secciones con línea verde y nodos: la agenda o divisoria del mediakit (01–08), reutilizable como stepper o navegación de documento.

**Uso.** Slide de agenda y divisorias de sección (el nodo relleno marca la sección actual); en UI, como stepper de proceso. Máximo 8 elementos.

**Forma.** Nodos **cuadrados**, sin cajas por columna.

**Lo que aporta el consumidor.** `<nav class="wm-index">` con un `.wm-index__item` por sección (`.wm-index__num` de dos dígitos + `.wm-index__label`); `aria-current="true"` en el activo.

**Tokens.** Línea y nodos en `accent` (huecos con fondo `bg`, el activo relleno); números `ink-strong`; etiqueta `ink-muted`, la activa en `ink-strong` seminegrita.

**Divisoria del mediakit.** El resaltado de la sección es el nodo verde relleno; en las slides divisorias, el número de sección puede ir además como texto gigante de fondo.

**Dentro de una página.** Para saltar entre los subcontenidos de una misma página (fichas de formato, formularios largos) se usa el componente Pivot, no este índice.

**Tipografía.** Los números van en Montserrat (`index-num`); las etiquetas, en Titillium Web.
