# FormatSheet

Patrón de página de **ficha de formato** en especificaciones: orden fijo, requisitos comunes una sola vez, columnas por versión y un único «Qué enviar».

**Orden fijo.**
1. Vista previa (BrowserFrame en documentación).
2. Ver ejemplos y descargar plantilla (dos ActionBlock).
3. Descripción.
4. Requisitos comunes a todas las versiones.
5. Columnas por versión, Desktop y Mobile (`.wm-versions`).
6. Un único **«Qué enviar · Desktop y Mobile»** (`.wm-send`).
7. Tags y dispositivos (Support).

Las secciones 3 a 7 son las entradas del pivot fijo de la página (Pivot).

**Versiones.** Paneles informativos: `surface`, línea verde abajo, título en Light de 28 px. Rejilla automática (`min 20rem`): dos columnas en escritorio, una en móvil. Solo lo que cambia por versión; lo común va antes.

**Qué enviar.** Título en Light de 30 px. Convención de listas:
- **Lista numerada**: opciones, se elige una.
- **Lista con viñetas**: se envía todo.
Las cifras de la lista numerada van en Montserrat, en `accent-text` (en claro, tinta).

**Lo que aporta el consumidor.** `.wm-versions` con un `section.wm-versions__item` por versión (`h3.wm-versions__title`), y `section.wm-send` con `h2.wm-send__title` y la lista.
