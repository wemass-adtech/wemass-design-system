# Generador de presentaciones WEMASS

Construye presentaciones `.pptx` en tema claro y oscuro a partir de código, con los tokens, logos, iconos y tipografías de este sistema. Las reglas que aplica están en [SlideLayout](../../01_marca/componentes/SlideLayout.md), [SlideElements](../../01_marca/componentes/SlideElements.md) y las decisiones D-38 a D-40 de [INDICE](../../09_decisiones/INDICE.md).

## Piezas

| Archivo | Qué hace |
| --- | --- |
| `motor.js` | El motor: tokens (lee `02_tokens/tokens.json`), medición de texto con las TTF reales, iconos Lucide, titular con línea verde, pastillas, cifras, imagen a sangre, cabecera y pie. No lleva contenido. |
| `ejemplo.js` | Presentación de ejemplo de 7 diapositivas con contenido ficticio. Cópiala para hacer la tuya. |
| `transitions.py`, `anim.py`, `layout.py` | Posproceso: transición Transformar en todo el archivo y animaciones de entrada, según el nombre de cada forma (`!!line`, `anim-lead`…). No los cambies a mano en PowerPoint. |
| `extraer.py`, `estilizar.js` | Estilizan cualquier `.pptx` de origen con las maquetas del sistema (ver abajo). |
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

## Estilizar cualquier presentación

El generador no depende de que el origen sea el mediakit: cualquier `.pptx` se convierte al sistema.

```powershell
.\construir.ps1 -Origen ruta\presentacion.pptx                  # oscuro
.\construir.ps1 -Origen ruta\presentacion.pptx -Claro           # claro
.\construir.ps1 -Origen ruta\presentacion.pptx -Plan plan.json  # con las maquetas corregidas a mano
```

1. `extraer.py` lee el origen (python-pptx) y deja `contenido.json` y las imágenes: por slide, titular, antetítulo, entradilla, bloques de texto con su posición y tamaño, imágenes, tablas, datos de gráficos y notas. Quita cabeceras y pies repetidos y los números de página.
2. `estilizar.js` elige una maqueta del sistema para cada slide y la construye con el motor: portada, divisorias (por antetítulo «SECCIÓN» o slides con poco texto), cierre, `tabla` y `grafico` nativos, `numerada`, `cifras`, `texto-imagen`, `imagenes` (rejilla a ras), `columnas`, `lista` y `posicional` (diagramas y rejillas de tarjetas: conserva la composición de origen, reescalada, con la tipografía del sistema). El pie de navegación sale de las divisorias o de los antetítulos numerados («01 / BALANCE»).
3. Junto al origen extraído (`%TEMP%\wemass-origen\<nombre>`) quedan `plan.json`, la maqueta elegida para cada slide, y `avisos.txt`, lo que hay que revisar: texto que no cabía a 14 pt y se reparte en varias slides («continuación»), imágenes que no caben o vectoriales, tablas de más. Se edita `plan.json` y se vuelve a construir con `-Plan`.

Reglas: no se inventa ni se reescribe texto (solo se pasan a minúsculas los titulares en mayúsculas, se quita el punto final y se unen frases partidas); cuerpo mínimo 14 pt; viñetas cuadradas. Revisa siempre el resultado y pasa `scripts/comprobar-pptx.py`. Las ideas vienen de [PowerPoint Template Applier](https://github.com/microsoft/cat-agent-skills) (plan por slide editable, mínimos de tamaño, partir en continuaciones, avisos de lo que no se traslada).

## Tu propio contenido

Crea un archivo como `ejemplo.js`: llama a `crear({ titulo, descriptor, secciones, notas, imagenes })` y usa las funciones que devuelve (`content`, `divider`, `headline`, `iconItem`, `kpi`, `chips`, `gradBlock`, `bleedImage`…). Cada diapositiva es un bloque con su contenido; la maquetación la pone el motor. Las imágenes van en la carpeta que indiques en `imagenes`.

**Antes de entregar cualquier `.pptx`** (hecho con este generador o con otra herramienta), ejecuta `python scripts/comprobar-pptx.py archivo.pptx`: detecta las sombras que las librerías heredan del tema en líneas y formas y las esquinas redondeadas; `--arreglar salida.pptx` quita las sombras.

Reglas que no se saltan: no se inventa contenido, el texto se acorta solo con aviso, sin cajas ni radios, y el verde nunca como texto en tema claro.
