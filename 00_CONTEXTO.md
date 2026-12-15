# WEMASS · Contexto del sistema de diseño

> Pega este documento en las instrucciones de un Proyecto de Claude (o adjúntalo) para que cualquier conversación arranque con este contexto.

## Qué es

WEMASS es un marketplace de publicidad premium: web, mobile, audio y CTV desde una única activación (claim: «Web + Mobile + Audio + CTV desde una única activación»). Este sistema de diseño define sus piezas comerciales, presentaciones e interfaces, con tema **claro** y **oscuro**.

- Repositorio: `wemass-adtech/wemass-design-system`.

## Dónde está cada cosa

- **Reglas**: `01_marca/brand-book.md`. Es la referencia completa: principios, color, tipografía, elementos gráficos, superficies, maquetación, movimiento, estados interactivos y temas.
- **Componentes**: `01_marca/componentes/<Componente>.md`, una ficha por componente.
- **Tokens**: `02_tokens/tokens.json` (fuente) y `tokens.css` (variables; tema con `<html data-theme="light|dark">`).
- **Logos e iconos de marca**: `03_logos/` (solo el logotipo) y `03_iconos-marca/` (W+, favicon, icono circular).
- **Fondos**: `03_fondos/LEEME.md`.
- **Tipografías**: `04_tipografias/` (Titillium Web y Montserrat, TTF y WOFF2, licencia OFL).
- **Interfaz**: `05_ui/wemass.css` (componentes), `wemass-theme.js`, `wemass-pivot.js`, `wemass-facet.js`, `wemass-motion.js`, `componentes.html` (catálogo) e `iconos-lucide/` (iconos e `icons.css`).
- **Presentaciones**: reglas en `01_marca/componentes/SlideLayout.md` y `SlideElements.md`; generador en `08_presentaciones/generador/` (motor y presentación de ejemplo). Los archivos del mediakit no se publican.
- **Reglas en vigor y propuestas**: `09_decisiones/` (índice, flujo, plantilla y propuestas de las plataformas).
- **Plataformas**: `INSTRUCCIONES_PLATAFORMAS.md`.

## Lo esencial

- Verde #A0D618 como único acento, nunca más de ~30 % de la composición. Texto sobre verde en azul noche, nunca blanco.
- Fondos planos, sin imágenes; sin radios; sin bordes; contenido sin caja.
- Titulares en Titillium Web Light, grandes, con la línea verde de 2 px que nace en el borde izquierdo de la página.
- Titillium Web para todo el texto; Montserrat para números y elementos especiales.
- Iconos Lucide de trazo 1,5, siempre junto a texto; en cuadrado en las entradas de bloque.
- Todo lo pulsable responde a pasar, foco y pulsar.
- Tema claro: estilo general. Tema oscuro: piezas comerciales. Las plataformas ofrecen Sistema · Claro · Oscuro.
