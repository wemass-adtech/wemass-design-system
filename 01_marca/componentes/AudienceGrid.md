# AudienceGrid

Mapa de audiencias: un eje (Sociodemo), las fuentes de datos destacadas y una rejilla de segmentos con su volumen y una barra proporcional. Es la slide «Making audiences in real time».

**Uso.** Rejilla de 4 columnas con 8 a 12 segmentos. La barra es proporcional al segmento más grande (100 %). Una fila final a todo el ancho para «Clusters ad hoc» u otra oferta a medida.

**Forma.** Sin cajas: eje, fuentes y segmentos van sobre el fondo plano y se separan con aire. Lo único con color es la barra de volumen. Las fuentes destacadas se marcan con el texto en `--wm-text-accent`, no con un recuadro.

**Lo que aporta el consumidor.**
- `.wm-audience` con `.wm-audience__axis`, `.wm-audience__sources` (2–3 `.wm-source`) y `.wm-segments`.
- Cada `.wm-segment` lleva nombre, valor («42 MM Unique Devices», con la cifra en `<b>`) y `.wm-bar > i` con `width` en %.

**Tokens.** Barras en `accent` sobre `surface-strong`, esquinas rectas. Nombres en `ink-strong`, valores en `ink-muted`.

**Movimiento.** Los segmentos entran escalonados (`wm-stagger`); las barras pueden crecer desde la izquierda.
