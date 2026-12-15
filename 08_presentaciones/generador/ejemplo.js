// Presentación de ejemplo con el motor WEMASS: una diapositiva de cada elemento principal, con contenido ficticio.
// Sirve de plantilla: copia este archivo, cambia las secciones y los textos, y ejecuta  node ejemplo.js salida.pptx
// Tema claro: WEMASS_CLARO=1. Las imágenes son marcadores de posición generados aquí (sin fotos).
const fs = require('fs');
const os = require('os');
const path = require('path');
const sharp = require('sharp');
const crear = require('./motor');

const IMGDIR = path.join(os.tmpdir(), 'wemass-ejemplo-img');
fs.mkdirSync(IMGDIR, { recursive: true });
const marcador = (file, a, b) => sharp(Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
  `<stop offset="0" stop-color="#${a}"/><stop offset="1" stop-color="#${b}"/></linearGradient></defs><rect width="1600" height="1200" fill="url(#g)"/></svg>`))
  .jpeg({ quality: 85 }).toFile(path.join(IMGDIR, file));

const api = crear({
  titulo: 'Presentación de ejemplo · WEMASS',
  descriptor: 'PRESENTACIÓN DE EJEMPLO',
  secciones: ['INTRODUCCIÓN', 'CONTENIDO', 'CIERRE'],
  notas: [],
  imagenes: IMGDIR,
});
const { F, M, W, H, T, TECH, background, bleedImage, chrome, content, divider, eyebrow, ghost, gradBlock, headline, iconItem,
  kicker, kpi, logo, newSlide, ruled, station, tagged, txt } = api;

async function main() {
  await Promise.all([marcador('p1.jpg', '0E2CC2', '051726'), marcador('p2.jpg', '560BB5', '0F2231'), marcador('r03_0.jpg', '0E2CC2', '560BB5')]);
  if (TECH) await api.makeBackgrounds();

  // 1 · Portada
  {
    const s = newSlide(0);
    api.pageNo++;
    background(s, 'cover');
    tagged(s, 'static', () => ghost(s, '2027', 250, 0.3, H + 0.6));
    await bleedImage(s, 'right', 7.0, 'p1.jpg', 'Imagen de apoyo', { fade: 2.2, chrome: false, top: [0, 0] });
    logo(s, M, 0.55, 1.94);
    eyebrow(s, 'TÍTULO DE LA PRESENTACIÓN · 2027', M, 1.85);
    const { dy } = headline(s, 'Un titular claro.\nDos ideas.\nUna línea verde.', { base: 5.0, pt: 60, words: true });
    txt(s, 'Una entradilla breve que explica de qué trata la presentación.\nSe lee en dos líneas como máximo.', { x: M, y: 5.4 + dy, w: 7, h: 0.6, fontSize: 16 });
    txt(s, 'WEMASS.COM', { x: M, y: 6.75, w: 3, h: 0.2, fontFace: F.semi, fontSize: 9, charSpacing: 1.5, color: T.muted });
  }

  // 2 · Columnas con icono
  {
    const { s, y } = content(0, '01 · CONTEXTO', 'Tres ideas en columnas sin caja', 'Cada columna lleva un icono, un título y un texto corto.');
    const cw = (W - 2 * M - 0.8) / 3;
    const its = [['globe', 'Primera idea', 'Texto de ejemplo de dos líneas que desarrolla la primera idea.'],
      ['layers', 'Segunda idea', 'Texto de ejemplo de dos líneas que desarrolla la segunda idea.'],
      ['chart-pie', 'Tercera idea', 'Texto de ejemplo de dos líneas que desarrolla la tercera idea.']];
    for (const [i, [ic, t, b]] of its.entries()) await iconItem(s, ic, t, b, M + i * (cw + 0.4), y + 0.3, cw, 2);
    ruled(s, 'Un mensaje secundario importante, con la línea verde en el borde izquierdo.', M, 5.7);
  }

  // 3 · Divisoria
  await divider(1, '02', 'Título de sección', 'Una frase que presenta la sección en una o dos líneas.', 'Texto de apoyo de la divisoria.', [['12', 'ETIQUETA A'], ['3×', 'ETIQUETA B']]);

  // 4 · Cifras sobre eje
  {
    const { s, y } = content(1, '2.1 · DATOS', 'Cuatro cifras sobre un eje', 'Cada cifra con su etiqueta y una descripción.');
    const cw = (W - 2 * M - 1.2) / 4;
    const kp = [['120K', 'ETIQUETA A', 'Descripción corta del dato.'], ['85%', 'ETIQUETA B', 'Descripción corta del dato.'],
      ['3,4M', 'ETIQUETA C', 'Descripción corta del dato.'], ['+25', 'ETIQUETA D', 'Descripción corta del dato.']];
    kp.forEach(([v, l, d], i) => {
      const x = M + i * (cw + 0.4);
      station(s, x, y + 0.25);
      const ky = kpi(s, v, l, x, y + 0.5, cw, 40);
      txt(s, d, { x, y: ky + 0.1, w: cw, h: 0.6, fontSize: 12, color: T.muted });
    });
  }

  // 5 · Pastillas y bloque destacado
  {
    const { s, y } = content(1, '2.2 · ATRIBUTOS', 'Pastillas y un bloque destacado', 'Las pastillas se rellenan con el degradado; el bloque destaca una frase.');
    kicker(s, 'ETIQUETAS', ['Primera', 'Segunda', 'Tercera', 'Cuarta', 'Quinta'], y + 0.3);
    gradBlock(s, M, y + 1.8, W - 2 * M, 0.9);
    txt(s, 'Una frase destacada sobre el degradado de marca, con texto blanco.', { x: M + 0.4, y: y + 2.0, w: W - 2 * M - 0.8, h: 0.5, fontFace: F.semi, fontSize: 20, color: api.ON });
  }

  // 6 · Imagen de apoyo a sangre
  {
    const { s, y } = content(1, '2.3 · IMAGEN', 'Una imagen que llega al borde');
    await bleedImage(s, 'right', 7.4, 'p2.jpg', 'Imagen de apoyo', TECH ? { top: [0.86, 1.9, 3.0] } : {});
    txt(s, 'La imagen de apoyo va a sangre por el lado de la página, se funde con el fondo y no lleva línea.', { x: M, y: y + 0.4, w: 6.2, h: 1.2, fontSize: 18 });
    ruled(s, 'Una frase final con la línea verde.', M, 5.2, 18);
  }

  // 7 · Cierre
  {
    const s = newSlide(2);
    api.pageNo++;
    background(s, 'cover');
    logo(s, M, 0.55, 1.94);
    const { dy } = headline(s, 'Gracias.', { base: 4.2, pt: 66 });
    txt(s, 'WEMASS.COM', { x: M, y: 4.6 + dy, w: 4, h: 0.3, fontFace: F.semi, fontSize: 12, charSpacing: 1.5 });
  }

  await api.terminar();
}
main().catch((e) => { console.error(e); process.exit(1); });
