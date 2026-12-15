# Logo

Logotipo WEMASS (solo la palabra). El símbolo W+, el favicon y el icono circular son **iconos de marca** y están aparte (componente BrandIcon, grupo de recursos "Iconos de marca").

**Archivos (grupo Logo › SVG/color).**
- Fondo claro (blanco, papel, `brand-gray`, `brand-green-light`): `wemass-fondosclaros.svg` (letras `brand-navy`, barras `brand-green`).
- Fondo oscuro (`brand-night`, `brand-navy`, fotos oscuras): `wemass-fondososcuros.svg` (letras blancas, barras verdes).
- Una tinta (sellos, grabados, fondos de color o foto con poco contraste): `wemass-tinta-dark.svg` (`brand-navy`) o `wemass-tinta-white.svg` (blanco).
- Los PNG equivalentes, para Office y correo.

**En UI con tema.** Dibuja el logotipo inline con las letras en `class="lg-ink"` y las barras en `class="lg-bar"`. bundle.css pinta las letras con `logo-ink` (#26343F en claro, blanco en oscuro) y las barras con `brand-green`, según el `data-theme` más cercano.

**Reglas del manual.** Zona de exclusión = altura de la "E" alrededor del logo. Ancho mínimo 100px. No estirar, no recolorear, sin contornos, sombras ni degradados, y no reescribir "wemass" en otra tipografía.
