# Facet

Desplegable de barra para filtros y orden, sobre `<details name="…">`. El sistema no tenía desplegable.

**Disparador.** Bloque `surface-strong` sin borde, con chevrón. Si hay selección, contador cuadrado en `accent` con la cifra en Montserrat (`.wm-facet__count`). Abierto: línea verde de 2 px abajo.

**Panel.** `surface`, sin borde ni radio, con la línea verde abajo y la sombra de lo que flota (`shadow-md`). Va **a todo el ancho del contenido**, en columnas (`.wm-facet__cols`), así que nunca se sale de pantalla. El de orden es estrecho, va alineado a la derecha (`wm-facet--narrow`) y usa radios (Choice) en lugar del `select` nativo. Altura máxima `min(60vh, 520px)` con scroll propio.

**Comportamiento** (`05_ui/wemass-facet.js`).
- Solo uno abierto a la vez (mismo `name` en todos los `details`).
- Escape cierra y devuelve el foco al disparador; pulsar fuera también cierra.
- **Se descubre de arriba abajo en cada apertura** (`motion-slow`, `ease-out`) y las columnas bajan escalonadas 40 ms. Una animación CSS dentro de `<details>` solo se ejecuta la primera vez: por eso se lanza con WAAPI en cada evento `toggle`, escuchado en captura porque no burbujea.
- Nada con movimiento reducido.

**Verificar.** Abre cada panel varias veces seguidas: la animación tiene que repetirse.

**Lo que aporta el consumidor.** `.wm-facetbar` con un `details.wm-facet` por faceta: `summary` (texto y `.wm-facet__count`) y `.wm-facet__panel` con `.wm-facet__cols` de Choice.
