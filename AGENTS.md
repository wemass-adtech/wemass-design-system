# Instrucciones para agentes (ChatGPT, Codex, Gemini, Claude, Copilot, Cursor…)

Este repositorio es el sistema de diseño de WEMASS, versión 2027.0.9 (2026-12-17). Úsalo como fuente de verdad para cualquier pieza, interfaz o presentación de WEMASS.

1. **Lee primero** `00_CONTEXTO.md` (el sistema en un archivo) y, para el detalle, `01_marca/brand-book.md`.
2. **Manda** `09_decisiones/INDICE.md`: si algo lo contradice, gana el índice.
3. **Valores**: nunca escribas un color, tamaño o espaciado a mano; tómalo de `02_tokens/tokens.json` (o de las variables de `02_tokens/tokens.css`). En web, usa las clases `.wm-*` de `05_ui/wemass.css` y la ficha `.md` de cada componente en `01_marca/componentes/`.
4. **Presentaciones**: sigue `01_marca/componentes/SlideLayout.md` y `SlideElements.md`, construye con `08_presentaciones/generador/` (para restilizar un `.pptx` existente, `construir.ps1 -Origen`) y pasa siempre `scripts/comprobar-pptx.py` antes de entregar un `.pptx`.
5. **Cita la versión** (`VERSION`) con la que trabajas y revisa `CHANGELOG.md` si te pasan una copia antigua.
6. **No inventes contenido**: lo que no esté en la referencia, se consulta.

Índice para agentes: `llms.txt`.

## Reglas que más se rompen
- Verde #A0D618 como único acento; texto sobre verde en tinta, nunca blanco. En tema claro, el verde **nunca** va como texto: tinta con guion, marcador o subrayado verde.
- Todo plano: sin sombras (tampoco en líneas y formas de un `.pptx`), sin radios, sin bordes y sin cajas en el contenido. Sin barras laterales verdes.
- Viñetas siempre **cuadradas** y verdes.
- Titular en Titillium Web Light con la línea verde **detrás del texto**, a 1 px bajo el trazo más bajo de las letras. Ninguna imagen lleva línea debajo; en tarjeta, la línea es de la tarjeta entera.
- En slides, el número de página abajo a la derecha (portada y cierre, sin número); títulos sin punto final.
- Cifras: número en tinta (blanco en oscuro) y signo (+, >) en verde; números en Montserrat SemiBold, nunca en cursiva. En slides oscuras, fondo casi negro con matices azul y morado; en portada, nada de texto pequeño en verde.
- Titillium Web para el texto, Montserrat para los números. Tema con `<html data-theme="light|dark">`.
