# FunnelMatrix

Matriz de soluciones full funnel: etapas (Awareness, Consideration, Conversion), filas por canal o tipo de solución y chips de formato. Incluye la leyenda de tipos.

**Uso.** Una por documento, como mapa de la oferta. Los tipos de chip:
- `wm-fchip`: formato estándar, bloque `surface-strong` sin borde.
- `wm-fchip--exclusive` con la insignia W+ (`.wm-wbadge`, cuadrado recto): formato exclusivo de Wemass.
- `wm-fchip--strategy`: estrategia de planificación.
- `wm-fchip--study`: estudio de medición, sin fondo y con una línea inferior gris (sustituye al borde discontinuo).

**Forma.** Filas y celdas sin caja; chips sin borde ni radio. Las etapas siguen siendo bloques de color plano.

**Lo que aporta el consumidor.** `.wm-funnel` (4 columnas: etiqueta de fila + 3 etapas) con 3 `.wm-stage` en la primera fila y, por cada fila, `.wm-funnel__row` + 3 `.wm-funnel__cells` (pueden ir vacías). Los chips en mayúsculas cortas, con icono Lucide de 18 px opcional y subtítulo en `<small>`. Añade la `.wm-legend` encima.

**Tokens.** `surface-strong` (etapas y chips), `divider` (línea de estudio), `accent` (exclusivos e insignia), `on-accent` (W+ de la insignia).
