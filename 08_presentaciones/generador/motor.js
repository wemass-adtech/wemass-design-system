// Motor del generador de presentaciones WEMASS: tokens, medición de texto, iconos, primitivas (titular, línea verde, pastillas,
// cifras, imágenes a sangre…), cabecera y pie, fondos. No lleva contenido: se le da con crear({ titulo, secciones, notas, imagenes }).
// Variables de entorno: WEMASS_CLARO=1 (tema claro), WEMASS_TECH=1 y WEMASS_BORDES (variaciones de exploración).
const pptxgen = require('pptxgenjs');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');


module.exports = function crear(CFG) {
const DS = path.resolve(__dirname, '../..');   // raíz del sistema de diseño
const IMG = CFG.imagenes;                                   // carpeta de imágenes del contenido
const OUT = process.argv[2] || path.join(process.cwd(), 'presentacion.pptx');
const NOTES = CFG.notas || [];                              // notas del orador por diapositiva

// Tokens de 02_tokens/tokens.json (fuente única; los alias «{otro-token}» se resuelven por tema)
const LIGHT = process.env.WEMASS_CLARO === '1';
const TOKENS = JSON.parse(fs.readFileSync(path.join(DS, '02_tokens/tokens.json'), 'utf8')).color.tokens;
const tok = (name) => {
  const t = TOKENS.find((x) => x.name === name);
  if (!t) throw new Error(`token desconocido: ${name}`);
  const v = t.value[LIGHT ? 'light' : 'dark'], ref = /^\{(.+)\}$/.exec(v);
  return ref ? tok(ref[1]) : v;
};
const hex = (name) => tok(name).replace('#', '').toUpperCase();
const T = {
  bg: hex('bg'), surface: hex('surface'), strong: hex('surface-strong'), ink: hex('ink'), muted: hex('ink-muted'),
  border: hex('border'), divider: hex('divider'), accent: hex('accent'), onAccent: hex('on-accent'), ghost: hex('ghost'),
};
T.accentText = LIGHT ? T.ink : T.accent;
const ON = hex('on-gradient');   // texto sobre el degradado D-38, en los dos temas
const [G1, G2] = [...tok('gradient').matchAll(/#([0-9A-Fa-f]{6})/g)].map((m) => m[1].toUpperCase());   // azul y violeta del degradado D-38
const F = { light: 'Titillium Web Light', semi: 'Titillium Web SemiBold', num: 'Montserrat SemiBold' };
const W = 13.333, H = 7.5, PX = 1 / 144; // 1920 px = 13,333″
const M = 88 * PX;                         // margen lateral
const HEAD_Y = 76 * PX, FOOT_Y = 994 * PX;
const LINE = 1.5;                          // línea verde en slides, pt

// ---------- variación «dark tech» (WEMASS_TECH=1) ----------
// Fondo con rejilla, halos D-38 y esquinas; tarjetas de cristal. Exploración: no es el sistema aprobado.
const TECH = process.env.WEMASS_TECH === '1';
// bordes de las tarjetas, para comparar: '' (borde y luz verde arriba), 'uniforme' (solo borde) o 'sin' (ninguno)
const BORDER = process.env.WEMASS_BORDES || '';
// 'abierto': sin cajas salvo formatos, oferta y destacados; el resto se resuelve con rejilla, líneas e hilos
const OPEN = BORDER === 'abierto';
const BGS = {};
async function makeBackgrounds() {
  const halo = (id, cx, cy, r, color, o) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${color}" stop-opacity="${o}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  for (const [kind, halos] of Object.entries({
    content: [[1500, 200, 1150, `#${G1}`, 0.42], [120, 1060, 620, `#${G2}`, 0.24]],
    divider: [[420, 780, 760, `#${G2}`, 0.42], [900, 120, 1050, `#${G1}`, 0.42]],
    cover: [[1420, 380, 1050, `#${G1}`, 0.52], [200, 1060, 640, `#${G2}`, 0.34]],
  })) {
    // oscuro (v9): base rozando el negro; los halos azul y morado se quedan como matiz
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><defs>${halos.map(([cx, cy, r, c, o], i) => halo('h' + i, cx, cy, r, c, LIGHT ? o * 0.16 : o * 0.45)).join('')}`
      + halo('top', 960, -220, 1200, LIGHT ? '#FFFFFF' : '#0B1A3A', LIGHT ? 0.75 : 0.4)
      + '</defs>'
      + `<rect width="1920" height="1080" fill="#${LIGHT ? T.bg : '05060E'}"/><rect width="1920" height="1080" fill="url(#top)"/>`
      + halos.map((h, i) => `<rect width="1920" height="1080" fill="url(#h${i})"/>`).join('')
      + '</svg>';
    BGS[kind] = 'image/png;base64,' + (await sharp(Buffer.from(svg)).png().toBuffer()).toString('base64');
  }
}
const background = (s, kind) => { s.background = TECH ? { data: BGS[kind] } : { color: T.bg }; };

// ---------- medición de texto con las TTF reales ----------
const mcache = {};
function measure(text, font, pt, sp = 0) {
  const k = [text, font, pt, sp].join('|');
  if (!(k in mcache)) {
    const r = spawnSync('python', [path.join(__dirname, 'measure.py')], { input: JSON.stringify([[text, font, pt, sp]]) });
    if (r.status !== 0) throw new Error(r.stderr.toString());
    mcache[k] = JSON.parse(r.stdout.toString())[0];
  }
  return mcache[k];
}

// ---------- iconos Lucide (trazo 1,5) ----------
const icache = {};
async function icon(name, color = T.accent) {
  const k = name + color;
  if (!icache[k]) {
    let svg = fs.readFileSync(path.join(__dirname, 'node_modules/lucide-static/icons', name + '.svg'), 'utf8');
    svg = svg.replace(/stroke="currentColor"/g, `stroke="#${color}"`).replace(/stroke-width="[\d.]+"/, 'stroke-width="1.5"')
      .replace(/width="24"/, 'width="256"').replace(/height="24"/, 'height="256"');
    icache[k] = 'image/png;base64,' + (await sharp(Buffer.from(svg)).png().toBuffer()).toString('base64');
  }
  return icache[k];
}

// recorte a proporción exacta (las capturas van a 16:9 o 4:3, sin deformar)
async function crop(file, ratio) {
  const img = sharp(path.join(IMG, file));
  const { width, height } = await img.metadata();
  let w = width, h = Math.round(width / ratio);
  if (h > height) { h = height; w = Math.round(height * ratio); }
  const buf = await img.extract({ left: Math.round((width - w) / 2), top: Math.round((height - h) / 2), width: w, height: h })
    .jpeg({ quality: 86 }).toBuffer();
  return 'image/jpeg;base64,' + buf.toString('base64');
}

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.title = CFG.titulo;
pres.company = 'WEMASS';
pres.theme = { headFontFace: F.light, bodyFontFace: F.light };

const SECTIONS = CFG.secciones;
const opened = new Set();
const FIRSTS = []; let slideCount = 0;   // divisorias: transitions.py no las centra y su titular emerge más despacio
function newSlide(sec) {
  slideCount++;
  if (!opened.has(sec)) { pres.addSection({ title: SECTIONS[sec] }); opened.add(sec); }
  const s = pres.addSlide({ sectionTitle: SECTIONS[sec] });
  SLIDES.push(s);
  s._tag = 'c';
  const wrap = (m, i) => { const f = s[m].bind(s); s[m] = (...a) => { const o = a[i]; if (o && !o.objectName) o.objectName = s._tag; return f(...a); }; };
  wrap('addText', 1); wrap('addShape', 1); wrap('addImage', 0);
  return s;
}
const tagged = (s, tag, fn) => { const prev = s._tag; s._tag = tag; const r = fn(); s._tag = prev; return r; };
// Marca en vectorial, con la proporción de su viewBox (nunca deformada)
const LOGO = { path: path.join(DS, '03_logos/svg/wemass-' + (LIGHT ? 'fondosclaros' : 'fondososcuros') + '.svg'), r: 792 / 130.21 };
const WPLUS = { path: path.join(DS, '03_iconos-marca/svg/W+' + (LIGHT ? 'fondosclaros' : 'fondososcuros') + '.svg'), r: 457.14 / 252.69 };
const logo = (s, x, y, w) => s.addImage({ path: LOGO.path, x, y, w, h: w / LOGO.r, altText: 'WEMASS' });
// Titillium Web Light: ascendente 1,133 em, descendente 0,388 em, altura de mayúscula 0,695 em
const DESC_GLYPH = 0.237;  // trazo más bajo (la «g») de Titillium Web Light, en em, medido en el TTF
const LINE_GAP = 1 * PX;  // la línea arranca 1 px por debajo de ese trazo (posición por defecto)
const FM = { desc: 0.388, cap: 0.695 };
// Degradado azul-púrpura de los cuadros de icono: experimental, aún no es token del sistema
const GRAD = 'wm-x-grad';

// ---------- primitivas ----------
const txt = (s, text, o) => s.addText(text, { isTextBox: true, margin: 0, fontFace: F.light, color: T.ink, valign: 'top', ...o });
const rect = (s, x, y, w, h, fill) => s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { type: 'none' } });
const hline = (s, x, y, w, color = T.accent, pt = LINE) => s._tag === '!!line'
  ? s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color, width: pt } }) : rect(s, x, y - pt / 144, w, pt / 72, color);

const bullet = () => ({ text: '■  ', options: { color: T.accent, fontFace: 'Arial', fontSize: 8, charSpacing: 0 } });
function eyebrow(s, text, x, y, color = T.muted) {
  // barra corta 28×3 px delante del antetítulo
  const o = { x, y, w: 8, h: 0.18, fontFace: F.semi, fontSize: 9, charSpacing: 1.4, color };
  if (TECH) return txt(s, [bullet(), { text }], o);
  rect(s, x, y + 0.055, 28 * PX, 3 * PX, T.accent);
  txt(s, text, { ...o, x: x + 40 * PX });
}

// Titular: anclado por abajo en `base`; línea verde desde el corte izquierdo hasta el final de su línea más larga
// «WEMASS» dentro del titular se sustituye por el logotipo vectorial, apoyado en la línea base y a la altura de mayúscula.
// Si el titular no cabe en una línea, baja el cuerpo hasta minPt en vez de reescribir el texto.
// La línea se llama !!line para que Transformar la lleve de un titular al siguiente.
// words: titular de varias líneas (portada y cierre) que emerge línea a línea, de abajo arriba.
function headline(s, text, { x = M, base, pt = 42, minPt = 31, color = T.ink, w = W - 2 * M, words = false, line = true, lineAt = null, lastColor = null }) {
  const lines = text.split('\n').length;
  const parts = lines === 1 && text.includes('WEMASS') ? text.split('WEMASS') : null;
  const width = p => {
    if (!parts) return Math.max(...text.split('\n').map(l => measure(l, F.light, p)));
    const sp = 0.22 * p / 72;
    return measure(parts[0] || ' ', F.light, p) * !!parts[0] + FM.cap * p / 72 * LOGO.r + measure(parts[1] || ' ', F.light, p) * !!parts[1] + sp * 0.4;
  };
  while (width(pt) > w && pt > minPt) pt -= 1;
  const tw = width(pt);
  if (tw > w) throw new Error(`Titular demasiado largo (${tw.toFixed(2)}″ > ${w.toFixed(2)}″): ${text}`);
  const lh = pt / 72 * 1.2;
  const box = { y: base - lh * lines, h: lh * lines, fontSize: pt, color, valign: 'bottom', lineSpacingMultiple: 0.95, fit: 'none', wrap: false };
  const prevTag = s._tag;
  // la línea se dibuja antes que el texto para quedar detrás; su borde superior va 1 px bajo el trazo más bajo
  s._tag = '!!line';
  const lineY = base - (FM.desc - DESC_GLYPH) * pt / 72 + LINE_GAP + LINE / 144;
  // portada, portadillas y cierre van sin línea bajo el titular: la línea se aparca a ancho casi nulo o baja al pie (lineAt)
  if (lineAt) hline(s, -0.08, lineAt, W - M + 0.08); else hline(s, 0, lineY, line ? x + tw : 0.01);
  s._tag = words ? 'anim-title-l' : 'anim-title';
  if (!parts && lastColor) {   // la última línea en otro color (portada: acento en oscuro)
    const ls = text.split('\n');
    txt(s, ls.map((l, i) => ({ text: l, options: i < ls.length - 1 ? { breakLine: true } : { color: lastColor } })), { x, w, ...box });
  } else if (!parts) txt(s, text, { x, w, ...box });
  else {
    let cx = x;
    if (parts[0]) { const pw = measure(parts[0], F.light, pt); txt(s, parts[0], { x: cx, w: pw + 0.3, ...box }); cx += pw; }
    const lh2 = FM.cap * pt / 72, lw = lh2 * LOGO.r, baseline = base - (FM.desc - 0.088) * pt / 72;
    logo(s, cx, baseline - lh2, lw); cx += lw;
    if (parts[1]) txt(s, parts[1], { x: cx, w: measure(parts[1], F.light, pt) + 0.3, ...box });
  }
  s._tag = prevTag;
  // dy: cuánto sube la línea respecto a la posición antigua; lo que va debajo del titular sube lo mismo
  return { pt, top: base - lh * lines, lineY, dy: lineY - (base + pt / 72 * 0.18) };
}

// línea separadora: solo cuando los bloques no tienen contenedor
const sep = (...a) => { if (!TECH || OPEN) hline(...a); };
// línea (no rectángulo): así Transformar no la empareja con el guion del antetítulo de la portada
const vline = (s, x, y, h) => s.addShape(pres.shapes.LINE, { x, y, w: 0, h, line: { color: T.divider, width: 0.75 } });
const station = (s, x, y) => rect(s, x, y - 0.06, 0.12, 0.12, T.accent);   // estación cuadrada sobre el hilo verde

// Mensaje secundario importante: texto con la línea verde que nace en el borde izquierdo
function ruled(s, text, x, y, pt = 20, font = F.semi) {
  txt(s, text, { x, y, w: W - x - M, h: pt / 72 * 1.3, fontFace: font, fontSize: pt });
  hline(s, 0, y + pt / 72 * 1.45, x + measure(text, font, pt));
}

// Cuadro de icono con degradado (se aplica en postproceso por su nombre) e icono blanco al 62 %
async function iconTile(s, name, x, y, size = 48 * PX) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w: size, h: size, fill: { color: '3A3FE0' }, line: { type: 'none' }, objectName: GRAD });
  const i = size * 0.62;
  s.addImage({ data: await icon(name, 'FFFFFF'), x: x + (size - i) / 2, y: y + (size - i) / 2, w: i, h: i, altText: '' });
}
// Icono en la misma línea que su texto, con el cuadro a la altura de la línea
async function iconText(s, ic, text, x, y, w, { pt = 15, font = F.semi, color = T.ink, nowrap = false, bare = false } = {}) {
  if (bare) color = ON;   // bare = dentro de un bloque en degradado
  const lh = pt / 72 * 1.25, size = Math.max(bare ? 0.16 : 0.24, pt / 72 * (bare ? 0.75 : 1.15)), gap = bare ? 0.12 : size * 0.4, avail = w - size - gap;
  const n = nowrap ? 1 : Math.ceil(measure(text, font, pt) * 1.04 / avail);
  if (bare) s.addImage({ data: await icon(ic, 'FFFFFF'), x, y: y + (lh - size) / 2, w: size, h: size, altText: '' });
  else await iconTile(s, ic, x, y + (lh - size) / 2, size);
  txt(s, text, { x: x + size + gap, y, w: nowrap ? avail + 2 : avail, h: lh * n, fontFace: font, fontSize: pt, color, valign: 'top', wrap: !nowrap, lineSpacingMultiple: 1.0 });
  return y + lh * n;
}

// Tarjeta de cristal (dark tech): degradado D-38 translúcido, borde fino y luz verde arriba. Sin efecto fuera de TECH.
// Los rellenos 3A3FE1 y 3A3FE2 los convierte transitions.py en degradados.
const card = (s, x, y, w, h) => { if (!OPEN) glass(s, x, y, w, h); };
function glass(s, x, y, w, h) {
  if (!TECH) return;
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: LIGHT ? T.surface : '3A3FE1' }, line: BORDER === 'sin' || OPEN ? { type: 'none' } : { color: '2B477A', width: 0.75 } });
  if (!BORDER) s.addShape(pres.shapes.RECTANGLE, { x: x + 0.14, y: y - 0.006, w: w - 0.28, h: 0.014, fill: { color: '3A3FE2' }, line: { type: 'none' } });
}
const panel = (s, x, y, w, h) => TECH ? glass(s, x, y, w, h) : rect(s, x, y, w, h, T.surface);

// Bloque destacado D-38: todo el bloque en degradado (gradient); dentro, iconos con bare: true
const gradBlock = (s, x, y, w, h) => s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: '3A3FE0' }, line: { type: 'none' } });

const sub = (s, text, x, y, w, pt = 11) => txt(s, text, { x, y, w, h: pt / 72 * 1.4, fontFace: F.semi, fontSize: pt, charSpacing: 1.4 });
// pastillas y antetítulo de bloque pegados a la entradilla: no bajan con el centrado del contenido
const kicker = (s, label, list, y) => tagged(s, 'anim-lead', () => { sub(s, label, M, y - 0.08, 6); chips(s, list, M, y + 0.24, { pt: 11 }); });

function chip(s, text, x, y, { accent = false, pt = 9.5 } = {}) {
  const w = measure(text, F.semi, pt) + 0.28, h = pt > 10 ? 0.33 : 0.27;
  rect(s, x, y, w, h, accent ? T.accent : '3A3FE0');   // 3A3FE0: degradado D-38, lo pone transitions.py
  txt(s, text, { x, y, w, h, fontFace: F.semi, fontSize: pt, color: accent ? T.onAccent : ON, align: 'center', valign: 'middle' });
  return w;
}
function chips(s, list, x, y, opts = {}) {
  const x0 = x;
  for (const c of list) {
    const t = typeof c === 'string' ? c : c.t;
    if (opts.maxW && x > x0 && x + measure(t, F.semi, opts.pt || 9.5) + 0.28 > x0 + opts.maxW) { x = x0; y += 0.35; }
    x += chip(s, t, x, y, { ...opts, accent: typeof c !== 'string' && c.accent }) + 9 * PX;
  }
  return y + 0.27;
}

// Degradado del color de fondo, opaco en el lado del contenido y transparente hacia la imagen; con cabecera y pie,
// también arriba y abajo para que las líneas y textos del marco queden sobre fondo liso.
async function fadePng(w, side, fade, chrome, top = [0.55, 1.25]) {
  const px = 100, sm = t => t * t * (3 - 2 * t);
  const stops = (a, b, inv) => Array.from({ length: 9 }, (_, i) => { const t = i / 8; const o = 1 - sm(t); return `<stop offset="${a + (b - a) * t}" stop-color="#${T.bg}" stop-opacity="${inv ? 1 - o : o}"/>`; }).join('');
  const pad = 0.25 + 0.15;   // 0,25″ fuera de la imagen (cubre el zoom del Ken Burns) + 0,15″ de fondo liso
  const a = pad / w, b = (pad + fade) / w;
  const hz = side === 'right' ? `<linearGradient id="h" x1="0" x2="1" y1="0" y2="0">${stops(a, b)}</linearGradient>`
                              : `<linearGradient id="h" x1="1" x2="0" y1="0" y2="0">${stops(a, b)}</linearGradient>`;
  // dark tech: [opacidad, hasta dónde se mantiene, dónde desaparece]
  const [a1, y1, y2] = top.length === 3 ? top : [0.6, 0.55, 1.5];
  const veil = (id, list) => `<linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1">${list.map(([at, o]) => `<stop offset="${at / H}" stop-color="#${T.bg}" stop-opacity="${o}"/>`).join('')}</linearGradient>`;
  // en claro, cabecera y menú son tinta sobre foto oscura: velo casi opaco donde caen
  const bottom = LIGHT ? [[6.2, 0], [6.8, 0.96], [H, 0.98]] : [[6.2, 0], [H, 0.85]];
  const head = LIGHT && top.length !== 3 ? [[0, 0.98], [0.5, 0.95], [1.15, 0]] : [[0, a1], [y1, a1], [y2, 0]];
  const v = !chrome ? '' : TECH ? veil('t', head) + veil('b', bottom)
    : `<linearGradient id="t" x1="0" x2="0" y1="0" y2="1">${stops(top[0] / H, top[1] / H)}</linearGradient>`
      + `<linearGradient id="b" x1="0" x2="0" y1="0" y2="1">${stops(6.2 / H, 6.95 / H, true)}</linearGradient>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w * px)}" height="${H * px}"><defs>${hz}${v}</defs>`
            + `<rect width="100%" height="100%" fill="url(#h)"/>` + (chrome ? `<rect width="100%" height="100%" fill="url(#t)"/><rect width="100%" height="100%" fill="url(#b)"/>` : '') + '</svg>';
  return 'image/png;base64,' + (await sharp(Buffer.from(svg)).png().toBuffer()).toString('base64');
}

// Imagen de apoyo a sangre: llega al borde de la página por su lado y de arriba abajo, sin línea verde; edge es el
// borde que da al contenido. El fundido va encima (el posproceso manda imagen y fundido al fondo de la pila).
// top: dónde acaba el fondo liso de arriba y dónde termina el fundido; en contenido pasa por debajo del titular.
async function bleedImage(s, side, edge, file, hint, { fade = 1.4, chrome = true, top = [1.85, 2.55] } = {}) {
  if (LIGHT) { fade *= 0.65; if (top.length === 3) top = [1, 1.95, 2.45]; }
  const x = side === 'right' ? edge : 0, w = side === 'right' ? W - edge : edge;
  const ow = w + 0.25;
  if (TECH) {
    const pw = Math.round(w * 144), ph = Math.round(H * 144);
    const veil = await sharp(Buffer.from((await fadePng(ow, side, fade, chrome, top)).split(',')[1], 'base64'))
      .resize(Math.round(ow * 144), ph, { fit: 'fill' }).extract({ left: side === 'right' ? 36 : 0, top: 0, width: pw, height: ph }).png().toBuffer();
    const art = await sharp(Buffer.from((await crop(file, w / H)).split(',')[1], 'base64')).resize(pw, ph, { fit: 'fill' }).ensureAlpha()
      .composite([{ input: veil, blend: 'dest-out' }]).png().toBuffer();
    s.addImage({ data: 'image/png;base64,' + art.toString('base64'), x, y: 0, w, h: H, altText: hint, objectName: 'kb-img' });
    return;
  }
  s.addImage({ data: await crop(file, w / H), x, y: 0, w, h: H, altText: hint, objectName: 'kb-img' });
  s.addImage({ data: await fadePng(ow, side, fade, chrome, top), x: side === 'right' ? x - 0.25 : 0, y: 0, w: ow, h: H, altText: '', objectName: 'mask' });
}

// Imagen dentro de una tarjeta (no es de apoyo): marco plano con la línea verde debajo
// shade: oscurece la mitad de abajo para poner texto encima
// fija: imagen de contenido (sin zoom ni máscaras), se mueve con el centrado como el texto
async function imageSlot(s, x, y, w, h, file, hint, { shade = false, fija = TECH } = {}) {
  let data = await crop(file, w / h);
  if (shade) {
    const img = Buffer.from(data.split(',')[1], 'base64'), { width, height } = await sharp(img).metadata();
    const veil = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0.35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.72"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`;
    data = 'image/jpeg;base64,' + (await sharp(img).composite([{ input: Buffer.from(veil) }]).jpeg({ quality: 86 }).toBuffer()).toString('base64');
  }
  s.addImage({ data, x, y, w, h, altText: hint, objectName: fija ? 'c' : 'kb-img' });
  const b = 0.15;  // margen de la máscara: cubre el 4 % de zoom en huecos de hasta 7,5″
  for (const [mx, my, mw, mh] of [[x - b, y - b, w + 2 * b, b], [x - b, y + h, w + 2 * b, b], [x - b, y, b, h], [x + w, y, b, h]])
    if (!fija) s.addShape(pres.shapes.RECTANGLE, { x: mx, y: my, w: mw, h: mh, fill: { color: T.bg }, line: { type: 'none' }, objectName: 'mask' });
}

// Conector fino entre dos puntos (gris: la línea verde nunca va en diagonal ni en vertical)
function link(s, x1, y1, x2, y2) {
  if (x2 < x1) [x1, y1, x2, y2] = [x2, y2, x1, y1];
  s.addShape(pres.shapes.LINE, { x: x1, y: Math.min(y1, y2), w: x2 - x1, h: Math.abs(y2 - y1), flipV: y2 < y1, line: { color: T.divider, width: 1 } });
}

function kpi(s, value, label, x, y, w = 2.4, pt = 34) {
  const [, sg, num] = /^([+<>~±]*)(.*)$/.exec(value);   // cifra en blanco/tinta; el signo (+, >) en acento
  txt(s, sg ? [{ text: sg, options: { color: T.accentText } }, { text: num }] : value, { x, y, w, h: pt / 72 * 1.15, fontFace: F.num, fontSize: pt, color: T.ink });
  const yb = y + pt / 72 * 1.2;
  rect(s, x, yb, 28 * PX, 3 * PX, T.accent);
  txt(s, label, { x, y: yb + 0.1, w, h: 0.2, fontFace: F.semi, fontSize: pt > 40 ? 11 : 9, charSpacing: 1.2 });
  return yb + 0.36;
}

// Cabecera compacta y pie con SlideNav
function chrome(s, sec, n, kind = 'content', meta = SECTIONS[sec]) {
  background(s, kind);
  logo(s, M, 0.2, 0.972);
  vline(s, M + 1.1, 0.18, 0.2);
  txt(s, CFG.descriptor, { x: M + 1.22, y: 0.2, w: 3, h: 0.16, fontFace: F.semi, fontSize: 8, charSpacing: 1.2, color: T.muted, valign: 'middle' });
  txt(s, [bullet(), { text: meta }], { x: W - M - 6, y: 0.2, w: 6, h: 0.16, fontFace: F.semi, fontSize: 8, charSpacing: 1.2, color: T.ink, align: 'right', valign: 'middle' });   // viñeta verde, texto en tinta
  txt(s, String(n), { x: W - M - 1, y: FOOT_Y + 0.12, w: 1, h: 0.18, fontFace: F.num, fontSize: 8, color: T.muted, align: 'right' });
  hline(s, M, HEAD_Y, W - 2 * M, T.border, 0.75);
  // pie
  hline(s, M, FOOT_Y, W - 2 * M, T.border, 0.75);
  const gap = 56 * PX;
  const ws = SECTIONS.map(t => measure(t, F.semi, 8, 1.2));
  let x = (W - ws.reduce((a, b) => a + b, 0) - gap * (SECTIONS.length - 1)) / 2;
  SECTIONS.forEach((t, i) => {
    if (i === sec) s.addShape(pres.shapes.RECTANGLE, { x, y: FOOT_Y - 1.5 * PX, w: ws[i], h: 3 * PX, fill: { color: T.accent }, line: { type: 'none' }, objectName: '!!navbar' });
    txt(s, t, { x: x - 0.05, y: FOOT_Y + 0.12, w: ws[i] + 0.1, h: 0.18, fontFace: F.semi, fontSize: 8, charSpacing: 1.2,
      color: i === sec ? T.ink : T.muted, align: 'center', wrap: false });
    x += ws[i] + gap;
  });
}

// Slide de contenido: cabecera, bloque titular y pie. Devuelve la y donde empieza el contenido.
let pageNo = 0;
function content(sec, eyebrowText, title, lead, hl = {}) {   // hl: opciones del titular (pt, minPt…)
  const s = newSlide(sec);
  pageNo++;
  tagged(s, 'static', () => chrome(s, sec, pageNo, 'content', eyebrowText || SECTIONS[sec]));
  const { dy } = headline(s, title, { base: 1.68, ...hl });
  let y = 1.9 + dy;
  if (lead) { tagged(s, 'anim-lead', () => txt(s, lead, { x: M, y, w: 9.5, h: 0.3, fontSize: 14, color: T.muted })); y += 0.32; }
  if (NOTES[slideCount - 1]) s.addNotes(NOTES[slideCount - 1]);
  return { s, y: y + 0.3 };
}

// Titular a la izquierda y contenido a la derecha (v9, experimental). Devuelve la columna de contenido.
// El contenido no se recentra (marca !!side): lo coloca quien llama entre y e yEnd.
function contentSide(sec, eyebrowText, title, lead, { tw = 4.6, pt = 40, minPt = 30 } = {}) {
  const s = newSlide(sec);
  pageNo++;
  tagged(s, 'static', () => chrome(s, sec, pageNo, 'content', eyebrowText || SECTIONS[sec]));
  const lines = title.split('\n').length, top = 1.45;
  const { lineY } = headline(s, title, { base: top + pt / 72 * 1.2 * lines, pt, minPt, w: tw });
  if (lead) tagged(s, 'anim-lead', () => txt(s, lead, { x: M, y: lineY + 0.25, w: tw, h: 1.0, fontSize: 14, color: T.muted, valign: 'top' }));
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.01, h: 0.01, fill: { type: 'none' }, line: { type: 'none' }, objectName: '!!side' });
  if (NOTES[slideCount - 1]) s.addNotes(NOTES[slideCount - 1]);
  const x = M + tw + 0.8;
  return { s, x, w: W - M - x, y: top + 0.1, yEnd: 6.3 };
}

// Números gigantes (!!ghost01…): TODAS las diapositivas llevan todos, aparcados fuera del encuadre salvo en la suya.
// Si uno aparece o desaparece entre dos diapositivas, Transformar no lleva la línea del titular: la funde desde cero.
// Al pasar por su divisoria cruza de derecha a izquierda, más despacio que el resto (parallax).
const SLIDES = [], GHOSTS = [];
const GHOST = { fontFace: F.num, ...(TECH ? { color: T.ink, transparency: 93 } : { color: T.ghost }) };
const ghostBox = (s, g, x) => { const h = g.pt / 72; txt(s, g.text, { x, y: g.yBottom - h, w: W * 1.5, h, fontSize: g.pt, ...GHOST, valign: 'bottom', fit: 'none', wrap: false, objectName: '!!ghost' + g.key }); };
function ghost(s, text, pt, x, yBottom) {
  const g = { key: String(GHOSTS.length).padStart(2, '0'), text, pt, yBottom, at: SLIDES.indexOf(s) };
  GHOSTS.push(g);
  ghostBox(s, g, x);
}
const parkGhosts = () => SLIDES.forEach((s, i) => GHOSTS.forEach(g => { if (i !== g.at) ghostBox(s, g, i < g.at ? W + 0.5 : -W * 1.5 - 0.5); }));

async function divider(sec, num, title, lead, foot, kpis) {
  const s = newSlide(sec);
  pageNo++;
  FIRSTS.push(slideCount);
  tagged(s, 'static', () => chrome(s, sec, pageNo, 'divider', `SECCIÓN ${+num}`));
  tagged(s, 'static', () => ghost(s, num, 380, 6.4, FOOT_Y + 0.55));
  const { dy } = headline(s, title, { base: 3.25, pt: 66, line: false });
  tagged(s, 'anim-lead', () => txt(s, lead, { x: M, y: 3.55 + dy, w: 6.2, h: 0.7, fontSize: 18 }));
  if (kpis) kpis.forEach(([v, l], i) => card(s, M + i * 1.9 - 0.15, 4.53 + dy, 1.75, 1.1));
  if (kpis) kpis.forEach(([v, l], i) => kpi(s, v, l, M + i * 1.9, 4.65 + dy, 1.8, 32));
  if (foot) txt(s, foot, { x: M, y: (kpis ? 5.95 : 4.6) + dy, w: 8, h: 0.25, fontSize: kpis ? 11 : 13, color: kpis ? T.muted : T.ink });
  if (NOTES[slideCount - 1]) s.addNotes(NOTES[slideCount - 1]);
  return s;
}

// Columna sin caja: icono en cuadrado al lado del título y texto debajo
async function iconItem(s, ic, title, body, x, y, w, lines = 1, { pt = 15, bodyPt = 12 } = {}) {
  // sin icono (ic = null): solo el título; menos iconos por slide
  const yb = Math.max(ic ? await iconText(s, ic, title, x, y, w, { pt }) : (txt(s, title, { x, y, w, h: pt / 72 * 1.25 * lines, fontFace: F.semi, fontSize: pt }), y), y + pt / 72 * 1.25 * lines);
  if (body) txt(s, body, { x, y: yb + 0.12, w, h: bodyPt > 12 ? 1.1 : 0.7, fontSize: bodyPt, color: T.muted });
}

  async function terminar() {
    parkGhosts();
    fs.writeFileSync(OUT.replace(/\.pptx$/, '') + '.secciones.txt', FIRSTS.join(','));  // para transitions.py
    await pres.writeFile({ fileName: OUT });
    console.log('OK', OUT, slideCount, 'slides');
  }
  const api = { PX, H, F, FIRSTS, LIGHT, M, NOTES, ON, OPEN, SLIDES, T, TECH, W, WPLUS, background, bleedImage, card, chip, chips, chrome, content, contentSide, crop, divider, eyebrow, ghost, glass, gradBlock, headline, hline, icon, iconItem, iconText, iconTile, imageSlot, kicker, kpi, logo, makeBackgrounds, measure, newSlide, panel, parkGhosts, pres, rect, ruled, sep, station, sub, tagged, txt, vline, terminar };
  Object.defineProperty(api, 'pageNo', { get: () => pageNo, set: (v) => { pageNo = v; } });
  return api;
};
