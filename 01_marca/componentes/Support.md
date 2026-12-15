# Support

Panel de compatibilidad al final de cada ficha: **tags aceptados** y **dispositivos soportados**.

**Forma.** Panel informativo: `surface`, línea verde de 2 px abajo. Dos columnas que pasan a una en móvil.

**Tags.** Etiquetas `surface-strong` con el texto en Montserrat SemiBold de 14 px: los tags técnicos cuentan como «elementos especiales» de Montserrat. Vocabulario cerrado, escrito siempre igual:
- `1x1`
- `CC (ClickCommand)/Redirect`
- `VAST`
- `VPAID JS`
Debajo, el aviso «Todos los tags deben ser SSL» con el icono `shield-check`.

**Dispositivos.** Casillas cuadradas `surface-strong` de al menos 6,5 rem con el icono (28 px, `accent-text`) y el nombre en mayúsculas: Desktop (`monitor`), Tablet (`tablet`), Mobile (`smartphone`). Solo se muestran los soportados.

**Lo que aporta el consumidor.** `section.wm-support` con dos bloques: `h3.wm-support__title` + `ul.wm-support__tags` + `p.wm-support__note`, y `h3.wm-support__title` + `.wm-support__devices` (un `span` con SVG y texto por dispositivo).
