# Sistema de diseño WEMASS

Reglas de marca, tokens, CSS, componentes, logos y tipografías de WEMASS, en tema claro y oscuro. Versión 2027.0.9 (2026-12-17); cambios en [CHANGELOG.md](CHANGELOG.md).

**Sitio:** https://wemass-adtech.github.io/wemass-design-system/ · **Para asistentes de IA:** [llms.txt](llms.txt)

**Ver el estilo:** [Tokens y componentes](https://wemass-adtech.github.io/wemass-design-system/05_ui/exposicion.html) · [Catálogo de componentes](https://wemass-adtech.github.io/wemass-design-system/05_ui/componentes.html) · [Página principal](https://wemass-adtech.github.io/wemass-design-system/)

## Ficha

**Versión pública del sistema de diseño, pensada para usarse con asistentes de IA (LLM).** Se genera desde la base privada de WEMASS, así que los cambios no se hacen aquí.

- **URL:** [wemass-adtech.github.io/wemass-design-system/](https://wemass-adtech.github.io/wemass-design-system/) · [llms.txt](https://raw.githubusercontent.com/wemass-adtech/wemass-design-system/main/llms.txt)
- **Versión:** 2027.0.8
- **Changelog:** [Ver cambios](https://github.com/wemass-adtech/wemass-design-system/blob/main/CHANGELOG.md)
- **Tipo:** Librería y web estática
- **Estado:** En uso
- **Responsable:** Maxx
- **Actualizado:** 16/12/2026

## Features

### Para asistentes de IA
- `llms.txt` con las reglas esenciales y enlaces a cada archivo
- `00_CONTEXTO.md` para pegar en un proyecto

### Sistema
- Brand book, 41 fichas de componentes y catálogo visual
- Tokens (JSON y CSS) en tema claro y oscuro
- CSS y JS de interfaz, iconos Lucide, logos y tipografías

### Utilidades
- Generador de presentaciones (motor y ejemplo) y comprobador de `.pptx`
- Sincronización de la copia `ds/` de cada plataforma
- Versiones con CHANGELOG y releases

## Stack

- **Interfaz:** HTML, CSS y JavaScript sin framework
- **Tokens:** JSON y variables CSS
- **Presentaciones:** Node, Python y PowerShell
- **Publicación:** GitHub Pages

## Por dónde empezar

| Si vas a… | Lee |
| --- | --- |
| Entender el sistema | [00_CONTEXTO.md](00_CONTEXTO.md) y [brand-book.md](01_marca/brand-book.md) |
| Ver las reglas en vigor | [09_decisiones/INDICE.md](09_decisiones/INDICE.md) |
| Maquetar una plataforma | [INSTRUCCIONES_PLATAFORMAS.md](INSTRUCCIONES_PLATAFORMAS.md) |
| Usar un componente | [01_marca/componentes/](01_marca/componentes/) y [exposición](https://wemass-adtech.github.io/wemass-design-system/05_ui/exposicion.html) |
| Usar tokens y CSS | [02_tokens/](02_tokens/) y [05_ui/](05_ui/) |
| Crear una presentación | [08_presentaciones/generador/](08_presentaciones/generador/LEEME.md) |
| Comprobar que un .pptx es plano (sin sombras) | [scripts/comprobar-pptx.py](scripts/comprobar-pptx.py) |
| Sincronizar la copia de una plataforma | [scripts/sincronizar-plataforma.py](scripts/sincronizar-plataforma.py) |

## Versión y estado

| | |
| --- | --- |
| Versión actual | **2027.0.9** (2026-12-17), archivo [VERSION](VERSION) |
| Qué cambió | [CHANGELOG.md](CHANGELOG.md), la entrada más reciente va arriba |
| Versiones anteriores | [Releases](https://github.com/wemass-adtech/wemass-design-system/releases), una por versión con su etiqueta `v<versión>` |

**Si usas una copia del sistema** (una plataforma, una plantilla), mira el archivo `VERSION-DS.txt` de tu carpeta `ds/`: si su versión es anterior a la actual, lee las entradas del CHANGELOG entre las dos y actualiza con `python scripts/sincronizar-plataforma.py <tu carpeta ds> --aplicar`. Si tu versión coincide, no hay nada que hacer.

**Si eres un asistente de IA,** cita siempre la versión con la que trabajas y, si el usuario te pasa una copia antigua, avísale de las diferencias del CHANGELOG antes de aplicar nada.

## Con un asistente de IA

Dale la dirección `https://raw.githubusercontent.com/wemass-adtech/wemass-design-system/main/llms.txt`. Es un índice corto con las reglas esenciales y los enlaces a cada archivo.

## Contenido

`00_CONTEXTO.md` el sistema en un archivo · `01_marca` brand book y fichas de componentes · `02_tokens` tokens · `03_*` logos, iconos de marca y fondos · `04_tipografias` Titillium Web y Montserrat · `05_ui` CSS, JS, catálogo de componentes e iconos Lucide · `08_presentaciones/generador` generador de presentaciones (motor y ejemplo) · `09_decisiones` reglas en vigor y flujo de propuestas · `scripts` utilidades.

Licencias y derechos: [NOTICE.md](NOTICE.md).
