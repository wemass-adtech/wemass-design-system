# BrowserFrame

Marco de navegador que presenta un formato o una pantalla: barra con tres controles, dirección y etiqueta a la derecha.

**Uso.** Pieza protagonista de slides y landings que muestran producto (skins, formatos, demos de UI). A 1920 px: 1224×728, barra de 54 px. La etiqueta («Pieza de ejemplo», «Ejemplo ilustrativo · Skin classic») aclara que el contenido es ficticio.

**Forma.** Plano: sin borde, sin sombra y sin radio. La barra va en `surface-strong`, los controles son cuadrados y la vista lleva la **línea verde de 2 px** en su borde inferior, como toda imagen. El marco se distingue del fondo por el color de la barra, no por un contorno.

**Lo que aporta el consumidor.** `.wm-browser` > `.wm-browser__chrome` (3 × `i.wm-browser__ctl`, `.wm-browser__url`, `.wm-browser__label`) + `.wm-browser__view` con la captura o la maqueta. Dentro, colores planos; sin degradados de relleno.

**En documentación.** Dos variantes para especificaciones y fichas técnicas, donde la pieza se tiene que ver completa en cualquier ancho y sin falsear su tamaño:
- `wm-browser--fluid` (skins): la vista ocupa todo el ancho disponible, con margen, en proporción 1920×1000.
- `wm-browser--fixed` (intext 640×480, intext-wide 640×360, robapáginas 300×600, megabanner 980×250): la pieza (`.wm-browser__unit`) se muestra a su tamaño real sobre `surface-strong` y solo se escala si no cabe. Pasa `--w`, `--w-n` y `--h-n` (p. ej. `--w: 300px; --w-n: 300; --h-n: 600`).
La dirección (`a.wm-browser__url`) es un enlace que abre la demo en otra pestaña, y los iframes llevan `loading="lazy"`. La medida 1224×728 a 1920 queda para slides y showroom.

**Tokens.** `surface`, `surface-strong`, `divider`, `accent` (línea inferior), `line-accent`.

**Movimiento.** Entra con `wm-anim-in` tras el bloque de texto.

**No.** Sin reflejos, sombras ni marcos de dispositivo realistas; el arte de campaña dentro del marco no forma parte de la paleta de marca.
