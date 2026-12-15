# StudyCard

Bloque de estudio o servicio con título, icono, frase de valor destacada y detalle en párrafos. Son los «Estudios post-campaña cualitativos» del mediakit.

**Uso.** De 2 a 4 en fila. La frase de valor responde a «para qué sirve» en una línea. Los párrafos pueden empezar con un término en negrita («**Recuerdo:** …»): es negrita dentro del párrafo y está permitida.

**Forma.** Sin caja. Título en Light, 32 px a 1920, con el icono en su cuadrado (`wm-icontile`).

**Lo que aporta el consumidor.** `article.wm-study` con `.wm-study__head` (icono + `h3.wm-study__title`), `p.wm-study__lead` y 2–4 `<p>`.

**Tokens.** Frase de valor con barra de acento horizontal encima (28×3) y color `--wm-text-accent`. Detalle en `ink-muted`.
