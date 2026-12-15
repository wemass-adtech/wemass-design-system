# Flujo de decisiones

El sistema de diseño es la única fuente de verdad. Las plataformas (Creative Studio, especificaciones, Ad Gallery y las que vengan) **no deciden: proponen**. Lo aceptado entra en el sistema y de ahí baja a todas.

## El ciclo

1. **Leer.** Al empezar una sesión, cada plataforma lee `00_CONTEXTO.md`, `CHANGELOG.md` y `09_decisiones/INDICE.md`.
2. **Usar tokens.** Solo valores de `02_tokens/tokens.css` y clases de `05_ui/wemass.css`. Nada de colores, radios, tamaños ni duraciones escritos a mano.
3. **Proponer.** Si una pantalla necesita algo que el sistema no tiene:
   - se usa una variable experimental `--wm-x-…`, definida en la propia plataforma (nunca en el sistema);
   - se crea una propuesta en `09_decisiones/propuestas/` copiando `PLANTILLA.md`, con nombre `AAAA-MM-DD_plataforma_tema.md`;
   - se añade una fila «Propuesta» al final de `INDICE.md` con el siguiente ID libre.
4. **Revisar.** El responsable del sistema revisa las propuestas con cadencia fija.
   - **Aceptada**: entra en tokens, CSS, brand book y fichas; se anota en `CHANGELOG.md`; la ficha de la propuesta se borra (queda en el historial de git).
   - **En prueba**: se aplica y se sigue observando.
   - **Descartada**: se anota el motivo en la propuesta.
5. **Bajar.** En su siguiente sesión, cada plataforma lee el CHANGELOG, cambia cada `--wm-x-…` aceptado por su token definitivo y quita los descartados.

## Reglas

- Las plataformas solo escriben en `09_decisiones/propuestas/` y en filas nuevas de `INDICE.md`. El resto de la carpeta solo lo modifica la sesión del sistema.
- Una propuesta por tema. Si dos plataformas proponen lo mismo, se une en una sola.
- Toda propuesta lleva una captura o un enlace a la pantalla donde surgió.
- Primero se propone y después se publica.
