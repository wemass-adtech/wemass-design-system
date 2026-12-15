# ThemePicker

Selector de tema de tres estados: **Sistema · Claro · Oscuro**, con Sistema por defecto. Se usa en todas las plataformas y sustituye a `wm-theme-toggle`.

**Forma.** Tres opciones con icono Lucide (`monitor`, `sun`, `moon`, 16 px) y texto, sobre `surface-strong`. La activa va en tinta con la línea verde de 2 px abajo; las demás en `ink-muted`. Foco: contorno de 2 px en tinta.

**Comportamiento** (`05_ui/wemass-theme.js`, en `<head>` **sin `defer`**, para que no haya destello).
- Son radios reales dentro de un `fieldset`: funciona con teclado.
- «Sistema» sigue la preferencia del equipo y no guarda nada; Claro y Oscuro se guardan en el navegador y se sincronizan entre pestañas.
- Aplica el tema en `<html data-theme>` y `color-scheme`.
- El cambio se funde con una transición de vista, salvo con movimiento reducido. Esa transición se aborta si cambia el tamaño de la ventana: el script ya lo controla.
- El logotipo cambia por tema: dos `<img>` con `wm-logo-light` y `wm-logo-dark`.

**Idiomas.** Los textos se leen de atributos del contenedor, con el español por defecto: `data-l-theme`, `data-l-system`, `data-l-light`, `data-l-dark`, `data-l-now-light` y `data-l-now-dark` (el aviso de la opción Sistema). Ejemplo en inglés: `<div data-theme-picker data-l-theme="Theme" data-l-system="System" data-l-light="Light" data-l-dark="Dark" data-l-now-light="Follows the system (now light)" data-l-now-dark="Follows the system (now dark)"></div>`.

**Solo iconos.** Cada opción lleva `title` y su texto en `.wm-theme-picker__label`. Con `data-icons-only` en el contenedor, o en pantallas de menos de 30 em, se muestran solo los iconos; el texto sigue disponible para lectores de pantalla.

**Durante el cambio**, `<html>` lleva `.wm-theme-switching`, para que las zonas con `view-transition-name` (cabecera, menú) cambien a la vez que el resto.

Un solo selector por página: las opciones comparten el nombre `wm-theme`.

**Lo que aporta el consumidor.** Un contenedor vacío con `data-theme-picker` en la cabecera; el script pinta el control.

**Móvil.** Puede ocupar una fila propia de la cabecera; si no cabe, solo iconos con `aria-label`.
