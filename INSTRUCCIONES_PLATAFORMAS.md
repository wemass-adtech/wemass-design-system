# Instrucciones para las sesiones de plataforma

Pega el bloque de abajo en el `CLAUDE.md` de cada repositorio (Creative Studio, especificaciones, Ad Gallery…) o al inicio de cada sesión. Sustituye `<PLATAFORMA>` por su nombre.

---

```markdown
## Sistema de diseño WEMASS

Plataforma: <PLATAFORMA>
Sistema de diseño: repositorio `wemass-adtech/wemass-design-system`.

El sistema de diseño es la única fuente de verdad. Esta plataforma no decide estilos: los consume y, si necesita algo nuevo, lo propone.

Al empezar cada sesión:
1. Lee `00_CONTEXTO.md`, `01_marca/brand-book.md`, `CHANGELOG.md` y `09_decisiones/INDICE.md`.
2. Si el CHANGELOG trae cambios desde tu última sesión, aplícalos: sustituye cada `--wm-x-…` aceptado por su token definitivo y quita los descartados.

Mientras trabajas:
- Usa solo tokens de `02_tokens/tokens.css` y clases de `05_ui/wemass.css`. Nada de colores, radios, sombras, tamaños ni duraciones escritos a mano.
- Las reglas «Aceptada» y «En prueba» del índice se aplican. Las «Propuesta» no se aplican fuera del prototipo donde surgieron.
- Si necesitas algo que el sistema no tiene:
  1. Define una variable experimental `--wm-x-<nombre>` en esta plataforma (nunca en el sistema) y úsala.
  2. Crea la propuesta en `09_decisiones/propuestas/` copiando `09_decisiones/PLANTILLA.md`, con nombre `AAAA-MM-DD_<plataforma>_<tema>.md` y una captura en `propuestas/img/`.
  3. Añade su fila con estado «Propuesta» al final de la tabla de `09_decisiones/INDICE.md`, con el siguiente ID libre.
- Trabaja en tu propia rama: `propuesta/<plataforma>-<tema>`.
- No modifiques nada más de la carpeta del sistema: ni tokens, ni CSS, ni brand book.

Al cerrar la sesión, resume qué propuestas has creado y qué variables `--wm-x-` siguen en uso.
```

---

## Cómo consumir el sistema

1. **Copia con la misma estructura**: `ds/02_tokens`, `ds/04_tipografias` (con `woff2/`), `ds/05_ui` y los logos. Así las rutas relativas funcionan sin editar nada. Para crearla o actualizarla: `python scripts/sincronizar-plataforma.py <tu carpeta ds> [--aplicar]` (sin `--aplicar` solo lista las diferencias; deja `VERSION-DS.txt` con la versión copiada).
2. **Clases**: usa las del sistema (`.wm-*`, y `.wm-type-*` para la escala tipográfica) y prefija las tuyas. No mantengas clases genéricas antiguas (`.tag`, `.meta`, `.label`, `.button`…).
3. **Superficies**: solo en los tres casos del brand book (objeto, destino o acción, panel técnico). Si tu plataforma tiene clases propias equivalentes, deben dar el mismo resultado que las del sistema.
4. **Estados**: todo lo pulsable responde a pasar, foco y pulsar, y se atenúa si está desactivado. Si tienes un reset antiguo con `button:focus { outline: none }`, declara `:focus-visible` después.
5. **Tema**: selector Sistema · Claro · Oscuro (ThemePicker) con `wemass-theme.js` en `<head>`, sin `defer`. Revisa que no queden `#fff` de fondo ni `brand-navy` como color de texto en estilos heredados.
6. **Verde en texto pequeño**: en claro, nunca por debajo de 24 px, tampoco en estados de menú.
7. **Fuentes e iconos**: WOFF2 de `04_tipografias/*/woff2/`; iconos con `05_ui/iconos-lucide/icons.css` o SVG Lucide a trazo 1,5.
8. **Movimiento en JavaScript**: no repitas duraciones; lee `WM.motion` y `WM.ease` de `wemass-motion.js` y comprueba `WM.reduced()`.
9. **Páginas largas**: pivot fijo que sigue el scroll (`.wm-pivot--sticky` + `wemass-pivot.js`); en galerías, pivot como filtro (`.wm-pivot--filter`).
10. **Verifica de verdad**: recorre la pantalla con el ratón, solo con el teclado (Tab, Intro, Espacio) y en móvil; abre cada desplegable varias veces; prueba los dos temas y el movimiento reducido.
