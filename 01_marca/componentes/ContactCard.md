# ContactCard

Tarjeta de contacto comercial para cierres de deck, firmas de propuesta y páginas de equipo.

**Uso.** En la slide de cierre («¡Gracias!»), sobre fondo plano, con el texto gigante de fondo si se quiere. Una tarjeta por persona.

**Forma.** Es una de las tres **tarjetas planas** del sistema: fondo `surface`, sin borde, sin sombra, sin radio y con la **línea verde de 2 px** en su borde inferior.

**Lo que aporta el consumidor.** `.wm-contact` con nombre (`.wm-contact__name`, en mayúsculas), cargo (`.wm-contact__role`) y `.wm-contact__rows` con una fila por dato: icono Lucide de 18 px (`mail`, `phone`, `globe`, `file-text`) y el valor. Los enlaces llevan `class="wm-link"`.

**Tokens.** `surface`, `accent`, `line-accent`. Enlaces con `--wm-text-accent` y subrayado `accent` de 2 px.
