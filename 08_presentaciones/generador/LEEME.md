# Generador de presentaciones WEMASS

Construye presentaciones `.pptx` en tema claro y oscuro a partir de código, con los tokens, logos, iconos y tipografías de este sistema. Las reglas que aplica están en [SlideLayout](../../01_marca/componentes/SlideLayout.md), [SlideElements](../../01_marca/componentes/SlideElements.md) y las decisiones D-38 a D-40 de [INDICE](../../09_decisiones/INDICE.md).

## Piezas

| Archivo | Qué hace |
| --- | --- |
| `motor.js` | El motor: tokens (lee `02_tokens/tokens.json`), medición de texto con las TTF reales, iconos Lucide, titular con línea verde, pastillas, cifras, imagen a sangre, cabecera y pie. No lleva contenido. |
| `ejemplo.js` | Presentación de ejemplo de 7 diapositivas con contenido ficticio. Cópiala para hacer la tuya. |
| `transitions.py`, `anim.py`, `layout.py` | Posproceso: transición Transformar en todo el archivo y animaciones de entrada, según el nombre de cada forma (`!!line`, `anim-lead`…). No los cambies a mano en PowerPoint. |
| `measure.py` | Comprueba que ningún texto se sale de su caja. |
| `construir.ps1`, `render.ps1` | Construyen el `.pptx` con las fuentes incrustadas y lo exportan a PNG (Windows y PowerPoint). |

## Hacer una presentación

```
cd 08_presentaciones/generador
npm install
node ejemplo.js salida.pptx                      # tema oscuro, sin posproceso
WEMASS_CLARO=1 node ejemplo.js salida_clara.pptx  # tema claro
```

Para el resultado completo (transiciones, animaciones y fuentes incrustadas), en Windows con PowerPoint, Node y Python con Pillow:

```
.\construir.ps1 -Contenido ejemplo.js -Tech -Bordes abierto            # oscuro
.\construir.ps1 -Contenido ejemplo.js -Tech -Bordes abierto -Claro      # claro
```

Sin PowerPoint puedes ejecutar `node` y después `python transitions.py base.pptx final.pptx <diapositivas de sección>`; el archivo sale igual, pero quien lo abra necesita Titillium Web y Montserrat instaladas (están en `04_tipografias/`, licencia OFL).

## Tu propio contenido

Crea un archivo como `ejemplo.js`: llama a `crear({ titulo, descriptor, secciones, notas, imagenes })` y usa las funciones que devuelve (`content`, `divider`, `headline`, `iconItem`, `kpi`, `chips`, `gradBlock`, `bleedImage`…). Cada diapositiva es un bloque con su contenido; la maquetación la pone el motor. Las imágenes van en la carpeta que indiques en `imagenes`.

**Antes de entregar cualquier `.pptx`** (hecho con este generador o con otra herramienta), ejecuta `python scripts/comprobar-pptx.py archivo.pptx`: detecta las sombras que las librerías heredan del tema en líneas y formas y las esquinas redondeadas; `--arreglar salida.pptx` quita las sombras.

Reglas que no se saltan: no se inventa contenido, el texto se acorta solo con aviso, sin cajas ni radios, y el verde nunca como texto en tema claro.
