// Estiliza cualquier presentación con el motor WEMASS.
// Lee el contenido que saca extraer.py (WEMASS_ORIGEN=<carpeta con contenido.json>) y elige para cada slide la maqueta
// que mejor le encaja. Primero el catálogo (maquetas.js, las de la v7 del mediakit) si el contenido encaja y cabe;
// si no, las maquetas propias del estilizador: lista, lista numerada, columnas, cifras, texto con imagen, imágenes,
// tabla, gráfico y posicional. En plan.json, las del catálogo van como «catalogo:<maqueta>». No inventa texto: solo reordena el de origen (quita el punto final de los
// titulares, pasa a minúsculas los que vienen en mayúsculas y parte en otra slide lo que no cabe).
// Uso: node estilizar.js salida.pptx   (lo llama construir.ps1 -Origen deck.pptx)
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const crear = require('./motor');

const DIR = process.env.WEMASS_ORIGEN;
if (!DIR) throw new Error('Falta WEMASS_ORIGEN (carpeta con contenido.json de extraer.py)');
const D = JSON.parse(fs.readFileSync(path.join(DIR, 'contenido.json'), 'utf8'));
const SL = D.slides;
const RASTER = /\.(png|jpe?g|gif|bmp|tiff?)$/i;
const avisos = [...D.avisos];
// plan de maquetas: plan.json (slide → maqueta) se escribe en cada construcción; si existe WEMASS_PLAN, manda
const PLAN = {};
const FORZAR = process.env.WEMASS_PLAN && fs.existsSync(process.env.WEMASS_PLAN) ? JSON.parse(fs.readFileSync(process.env.WEMASS_PLAN, 'utf8')) : {};
// slide de ensayo: mide sin dibujar, para partir antes de crear la slide real
const ENSAYO = { addText() {}, addShape() {}, addImage() {}, addTable() {}, addChart() {}, addNotes() {} };

// ---------- texto ----------
const plain = (b) => b.paras.map(p => p.text).join(' ');
const words = (t) => t.split(/\s+/).filter(Boolean).length;
// también el hueco de una cifra aún sin dato («+ MM», «XX %»): se maqueta igual que las demás
const CIFRA = /^[<>~≈+\-−]?\s?([\d.,]+|X{1,3}|x{1,3})\s?(%|[kKmM]{1,2}\s?[€$]?|€|\$|×|x)?\+?$|^[+~]?\s?(MM|M|K)\s?[€$]?$/;
// palabras que van en mayúsculas en algún texto que no es todo mayúsculas (siglas, marcas): se respetan
const SIGLAS = new Set();
for (const s of SL) for (const b of s.blocks) for (const p of b.paras) if (p.text !== p.text.toUpperCase())
  for (const w of p.text.match(/\b[A-ZÁÉÍÓÚÑ0-9+]{2,}\b/g) || []) SIGLAS.add(w);
['WEMASS', 'CTV', 'DOOH', 'IA', 'AI', 'KPI', 'CPM', 'ROI', 'VTR', 'BD'].forEach(w => SIGLAS.add(w));
function sentence(t) {
  if (/[.!?]\s/.test(t)) return t.split(/(?<=[.!?])\s+/).map(sentence).join(' ');   // frase a frase
  if (t !== t.toUpperCase() || !/[A-ZÁÉÍÓÚÑ]{3}/.test(t)) return t;
  const low = t.toLowerCase().replace(/\S+/g, w => (SIGLAS.has(w.toUpperCase().replace(/[^\wÁÉÍÓÚÑ+]/g, '')) ? w.toUpperCase() : w));
  return low.replace(/(^|[.!?:]\s+)(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
}
const titulo = (t) => sentence(t.trim()).replace(/(?<!\.)\.$/, '');   // titulares sin punto final (no toca «…»)

// ---------- medición por lotes (las TTF reales, con measure.py) ----------
const MC = {};
function measureAll(items) {   // items: [texto, fuente, pt]
  const need = items.filter(([t, f, pt]) => !([t, f, pt].join('|') in MC));
  if (need.length) {
    const r = spawnSync('python', [path.join(__dirname, 'measure.py')], { input: JSON.stringify(need.map(([t, f, pt]) => [t, f, pt, 0])) });
    if (r.status !== 0) throw new Error(r.stderr.toString());
    JSON.parse(r.stdout.toString()).forEach((w, i) => { MC[need[i].join('|')] = w; });
  }
  return items.map(i => MC[i.join('|')]);
}
// alto estimado de unos párrafos en una caja de ancho w
function alto(paras, w, pt, font, gap = 0.1) {
  const ws = measureAll(paras.map(p => [p, font, pt]));
  return ws.reduce((h, wd) => h + Math.max(1, Math.ceil(wd / (w * 0.96))) * pt / 72 * 1.22 + gap, 0);
}

// ---------- secciones del pie ----------
const DIV = (s, i) => i > 0 && i < SL.length - 1 && s.title && /^SECCI[OÓ]N\b/i.test(s.eyebrow || '') || i > 0 && i < SL.length - 1 && !s.images.length && !s.tables.length && !s.charts.length && s.title &&
  (/^SECCI[OÓ]N\b/i.test(s.eyebrow || '') || (s.blocks.length <= 2 && words(s.blocks.map(plain).join(' ')) <= 30 && words(s.title) <= 6));
const isDiv = SL.map(DIV);
// secciones: por los antetítulos numerados de origen («01 / BALANCE») si hay dos o más; si no, por las divisorias
const NUMSEC = /^(\d{1,2})\s*[/·.|-]\s*(.+)$/;
const grupos = [...new Set(SL.map(s => (NUMSEC.exec(s.eyebrow || '') || [])[1]).filter(Boolean))];
let nombres = [], secDe;
if (grupos.length >= 2 && isDiv.filter(Boolean).length < 2) {   // las divisorias mandan si hay dos o más
  const nom = {}; SL.forEach(s => { const m = NUMSEC.exec(s.eyebrow || ''); if (m && !nom[m[1]]) nom[m[1]] = m[2]; });
  nombres = grupos.map(g => nom[g]);
  let k = 0; secDe = SL.map(s => { const m = NUMSEC.exec(s.eyebrow || ''); if (m) k = grupos.indexOf(m[1]); return k; });
} else {
  nombres = SL.filter((s, i) => isDiv[i]).map(s => s.title);
  let k = 0; secDe = SL.map((s, i) => { if (isDiv[i]) k = nombres.indexOf(s.title); return Math.max(0, k); });
}
if (!nombres.length) nombres = [titulo(SL[0].title).slice(0, 24) || 'PRESENTACIÓN'];
nombres = nombres.slice(0, 7).map(n => sentence(n).toUpperCase());
secDe = secDe.map(k => Math.min(k, nombres.length - 1));
// si el pie no cabe, cada sección se queda con su primera palabra
const anchoPie = () => measureAll(nombres.map(n => [n, 'Titillium Web SemiBold', 8])).reduce((a, b) => a + b, 0) + 0.39 * (nombres.length - 1);
if (anchoPie() > 13.333 - 2 * 0.61 - 1.4) nombres = nombres.map(n => n.split(/\s+/)[0]);

const api = crear({
  titulo: titulo(SL[0].title || 'Presentación'),
  descriptor: ((titulo(SL[0].title || '').split(/[.:·—-]/)[0] || 'PRESENTACIÓN').toUpperCase().match(/^.{1,34}(?=\s|$)/) || ['PRESENTACIÓN'])[0],
  secciones: nombres,
  notas: [],
  imagenes: DIR,
});
const { F, M, W, H, T, background, chrome, content, divider, eyebrow, headline, imageSlot, kpi, logo, newSlide, rect, ruled, sep, tagged, txt } = api;
const mq = require('./maquetas')(api);
const BOT = 6.62;                    // límite inferior del contenido (el pie empieza en 6,9″)
const CW = W - 2 * M;
const bullet = () => ({ text: '■  ', options: { color: T.accent, fontFace: 'Arial', fontSize: 8, charSpacing: 0 } });
const notas = (s, src) => { if (src.notes) s.addNotes(src.notes); };

// titular en una línea; si no cabe ni a 31 pt, en dos líneas a 30 pt
function titular(t, w = CW, pt = 42, min = 31) {
  const [one] = measureAll([[t, F.light, min]]);
  if (one <= w) return { text: t, hl: { pt, minPt: min } };
  const ws = t.split(/\s+/); let best = null;
  for (let i = 1; i < ws.length; i++) {
    const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' ');
    const m = Math.max(...measureAll([[a, F.light, 30], [b, F.light, 30]]));
    if (!best || m < best.m) best = { m, text: a + '\n' + b };
  }
  if (best.m > w) avisos.push(`titular demasiado largo, revisar: «${t}»`);
  return { text: best.text, hl: { pt: 30, minPt: 22 } };
}

// ---------- maquetas de contenido ----------
function filas(blocks) {   // agrupa bloques por altura: celdas de una misma fila
  const rows = [];
  for (const b of [...blocks].sort((a, c) => a.y - c.y || a.x - c.x)) {
    const r = rows.find(r => Math.abs(r.y - b.y) < 0.035);
    if (r) r.cells.push(b); else rows.push({ y: b.y, cells: [b] });
  }
  rows.forEach(r => r.cells.sort((a, c) => a.x - c.x));
  return rows;
}
function columnas(blocks) {   // agrupa por x: devuelve columnas si el contenido está en rejilla
  const cols = [];
  for (const b of [...blocks].sort((a, c) => a.x - c.x)) {
    const c = cols.find(c => Math.abs(c.x - b.x) < 0.06);
    if (c) c.items.push(b); else cols.push({ x: b.x, items: [b] });
  }
  cols.forEach(c => c.items.sort((a, d) => a.y - d.y));
  return cols;
}

function lista(s, paras, x, y, w, maxH) {   // viñetas cuadradas; baja el cuerpo hasta que cabe
  for (const pt of [18, 16, 15, 14]) {   // mínimo de cuerpo: 14 pt; si no cabe, se parte la slide
    const gap = pt * 0.45 / 72;   // media línea entre viñetas
    if (alto(paras.map(p => p.text), w - 0.25, pt, F.light, gap) <= maxH) {
      txt(s, paras.map((p, i) => ({ text: p.text, options: { bullet: false, breakLine: i < paras.length - 1, paraSpaceAfter: gap * 72, indentLevel: Math.min(p.level, 2) } }))
        .flatMap((r, i) => [{ ...bullet(), options: { ...bullet().options, ...(paras[i].level ? { color: T.muted } : {}) } }, r]),
      { x, y, w, h: maxH, fontSize: pt, valign: 'top' });
      return true;
    }
  }
  return false;
}

// ---------- catálogo (maquetas.js) ----------
// Devuelve [maqueta, datos] si el contenido encaja en una maqueta del catálogo y cabe en sus huecos; si no, null.
// Mismo orden de decisión que cuerpo(). No reparte texto: lo que no cabe va a las maquetas propias.
const cabe = (ts, w, pt, h, font = F.light, gap = 0) => alto(ts.filter(Boolean), w, pt, font, gap) <= h;
const una = (t, w, pt, font = F.semi) => measureAll([[t, font, pt]])[0] <= w * 0.96;
function catalogo(src, paras, rows, cols, imgs, force) {
  const quiere = (k) => !force || force === 'catalogo:' + k;
  if (force && !force.startsWith('catalogo:')) return null;
  const tx = (ps) => ps.map(p => p.text);
  if (src.tables.length) return quiere('tabla') && src.tables[0].length >= 2 && src.tables[0].length <= 12 && src.tables.length === 1 ? ['tabla', { filas: src.tables[0] }] : null;
  if (src.charts.length) {
    const c = src.charts[0], tipo = /pie|doughnut/.test(c.type) ? 'doughnut' : /line/.test(c.type) ? 'line' : /bar/.test(c.type) && !/col/.test(c.type) ? 'bar' : 'col';
    const texto = tx(paras).join('\n');
    return quiere('grafico') && src.charts.length === 1 && (!texto || cabe(tx(paras), CW * 0.38 - 0.4, 16, 3)) ?
      ['grafico', { tipo, categorias: c.categories, series: c.series.map(se => ({ nombre: se.name, valores: se.values })), texto: texto || undefined }] : null;
  }
  // filas numeradas: «01» + título + texto (en celdas o en párrafos)
  const filasOk = (items) => items.length >= 2 && items.length <= 4 && items.every(([t, b]) => t && una(t, 6.74, 16) && (!b || cabe([b], 6.74, 14, 0.5)));
  const num = rows.filter(r => r.cells.length >= 2 && /^\d{1,2}[.)]?$/.test(plain(r.cells[0])));
  if (num.length >= 2 && num.length === rows.length) {
    const items = num.map(r => { const t = r.cells.slice(1).map(plain); return [t[0], t.slice(1).join(' ')]; });
    return quiere('filas') && filasOk(items) ? ['filas', { items }] : null;
  }
  const cifras = cols.filter(c => c.items.length >= 1 && CIFRA.test(plain(c.items[0]).trim()));
  if (cifras.length >= 2 && cifras.length <= 5 && cifras.length >= cols.length - 1 && !imgs.length) {
    const n = cifras.length, cw = (CW - (n - 1) * 0.45) / n;
    const items = cifras.map(c => { const r = c.items.slice(1).map(plain); return [plain(c.items[0]).trim(), (r[0] || '').slice(0, 40), r.slice(1).join(' ')]; });
    return quiere('cifras') && n <= 4 && cifras.length === cols.length && items.every(([, , t]) => !t || cabe([t], cw, 14, 1.1)) ? ['cifras', { cifras: items }] : null;
  }
  const marcas = paras.map((p, i) => /^\d{1,2}[.)]?$/.test(p.text) ? i : -1).filter(i => i >= 0);
  if (marcas.length >= 2 && marcas[0] <= 2 && !imgs.length && marcas.every((m, k) => k === marcas.length - 1 ? m < paras.length - 1 : marcas[k + 1] - m >= 2)) {
    const items = marcas.map((m, k) => { const t = tx(paras.slice(m + 1, marcas[k + 1] ?? paras.length)); return [t[0], t.slice(1).join(' ')]; });
    return quiere('filas') && marcas[0] === 0 && filasOk(items) ? ['filas', { items }] : null;
  }
  if ((src.blocks.length >= 5 || (imgs.length >= 2 && src.blocks.length >= 3)) && !solapa(src.blocks, imgs)) return null;   // posicional
  if (imgs.length && paras.length) {   // texto con la imagen a sangre a la derecha
    return quiere('textoImagen') && imgs.length === 1 && paras.every(p => !p.level) && cabe(tx(paras), 6.2, 18, 1.6, F.light, 0.1) ? ['textoImagen', { texto: tx(paras).join('\n'), imagen: imgs[0].file }] : null;
  }
  if (imgs.length) return null;   // solo imágenes: rejilla propia
  if (cols.length >= 2 && cols.length <= 4 && rows.length <= 6 && cols.some(c => c.items.length >= 2)) {
    const n = cols.length, cw = (CW - (n - 1) * 0.5) / n, pt = n > 3 ? 14 : 16;
    const items = cols.map(c => { const t = c.items.flatMap(b => b.paras).map(p => p.text); return [null, t[0], t.slice(1).join(' ')]; });
    return quiere('columnas') && items.every(([, t, b]) => una(t, cw, n > 3 ? 18 : 21) && (!b || cabe([b], cw, pt, 1.1))) ? ['columnas', { items }] : null;
  }
  const pt = paras.length > 6 ? 16 : 18;
  return quiere('lista') && paras.length >= 2 && paras.length <= 8 && cabe(tx(paras), 9.3, pt, 4.2, F.light, 10 / 72) ?
    ['lista', { items: paras.map(p => [p.text, Math.min(p.level, 2)]) }] : null;
}

async function cuerpo(src, s, y0, paras, rows, cols, force, blocks = src.blocks) {
  const es = (k, cond) => (force ? force === k : cond) && (PLAN[src.n] = k);
  const imgs = src.images.filter(i => RASTER.test(i.file));
  src.images.filter(i => !RASTER.test(i.file)).forEach(i => avisos.push(`slide ${src.n}: imagen ${i.file} en formato vectorial, no se incluye`));
  const maxH = BOT - y0;
  // tabla
  if (es('tabla', src.tables.length)) {
    const t = src.tables[0];
    const pt = t.length > 9 ? 10 : 12;
    const head = t[0].map(c => ({ text: c.toUpperCase(), options: { fontFace: F.semi, fontSize: pt - 1, charSpacing: 1, color: T.ink, border: [{ type: 'none' }, { type: 'none' }, { pt: 1.5, color: T.accent }, { type: 'none' }] } }));
    const body = t.slice(1).map(r => r.map(c => ({ text: c, options: { fontSize: pt, color: T.ink, border: [{ type: 'none' }, { type: 'none' }, { pt: 0.75, color: T.divider }, { type: 'none' }] } })));
    s.addTable([head, ...body], { x: M, y: y0 + 0.1, w: CW, fontFace: F.light, valign: 'middle', margin: [0.06, 0.1, 0.06, 0], autoPage: false });
    if (src.tables.length > 1) avisos.push(`slide ${src.n}: solo se maqueta la primera tabla`);
    return;
  }
  // gráfico nativo con los colores de la marca
  if (es('grafico', src.charts.length)) {
    const c = src.charts[0];
    const type = /pie|doughnut/.test(c.type) ? 'doughnut' : /line/.test(c.type) ? 'line' : 'bar';
    const data = c.series.map(se => ({ name: se.name, labels: c.categories, values: se.values }));
    const w = paras.length ? CW * 0.62 : CW;
    s.addChart(type, data, { x: M, y: y0 + 0.1, w, h: maxH - 0.1, barDir: /bar/.test(c.type) && !/col/.test(c.type) ? 'bar' : 'col',
      chartColors: [T.accent, T.ink, T.muted, T.divider], catAxisLabelColor: T.muted, valAxisLabelColor: T.muted, catAxisLabelFontFace: F.light, valAxisLabelFontFace: F.light,
      catAxisLabelFontSize: 11, valAxisLabelFontSize: 10, valGridLine: { color: T.divider, size: 0.5 }, catGridLine: { style: 'none' },
      showValue: true, dataLabelColor: T.ink, dataLabelFontFace: F.num, dataLabelFontSize: 10, showLegend: c.series.length > 1, legendColor: T.muted, legendFontFace: F.light,
      holeSize: 62, showTitle: false });
    if (paras.length) lista(s, paras, M + w + 0.4, y0 + 0.3, CW - w - 0.4, maxH - 0.3);
    return;
  }
  // lista numerada: filas que empiezan con un número suelto («01», «2.»)
  const num = rows.filter(r => r.cells.length >= 2 && /^\d{1,2}[.)]?$/.test(plain(r.cells[0])));
  if (es('numerada', num.length >= 2 && num.length === rows.length)) {
    const rh = Math.min(1.1, maxH / num.length);
    num.forEach((r, i) => {
      const yy = y0 + 0.1 + i * rh, t = r.cells.slice(1).map(plain);
      if (i) sep(s, M, yy - 0.12, CW, T.divider, 0.75);
      txt(s, plain(r.cells[0]).replace(/[.)]$/, '').padStart(2, '0'), { x: M, y: yy, w: 0.9, h: 0.5, fontFace: F.num, fontSize: 28, color: T.accentText });
      txt(s, t[0], { x: M + 1.1, y: yy + 0.06, w: 3.6, h: 0.4, fontFace: F.semi, fontSize: 16 });
      if (t.length > 1) txt(s, t.slice(1).join(' '), { x: M + 4.9, y: yy + 0.06, w: CW - 4.9, h: rh - 0.2, fontSize: 14, color: T.muted });
    });
    return;
  }
  // cifras: bloques que son solo una cifra, con su etiqueta debajo
  const cifras = cols.filter(c => c.items.length >= 1 && CIFRA.test(plain(c.items[0]).trim()));
  if (es('cifras', cifras.length >= 2 && cifras.length <= 5 && cifras.length >= cols.length - 1 && !imgs.length)) {
    const n = cifras.length, cw = (CW - (n - 1) * 0.4) / n;
    cifras.forEach((c, i) => {
      const x = M + i * (cw + 0.4), rest = c.items.slice(1).map(plain);
      const ky = kpi(s, plain(c.items[0]).trim(), (rest[0] || '').toUpperCase().slice(0, 40), x, y0 + 0.4, cw, 40);
      if (rest.length > 1) txt(s, rest.slice(1).join(' '), { x, y: ky + 0.1, w: cw, h: BOT - ky - 0.1, fontSize: 13, color: T.muted });
    });
    const resto = cols.filter(c => !cifras.includes(c)).flatMap(c => c.items.flatMap(b => b.paras));
    if (resto.length) lista(s, resto, M, BOT - 0.6, CW, 0.6);
    return;
  }
  // lista numerada a partir de párrafos: «01» suelto seguido de su título y su texto
  const marcas = paras.map((p, i) => /^\d{1,2}[.)]?$/.test(p.text) ? i : -1).filter(i => i >= 0);
  if (es('numerada', marcas.length >= 2 && marcas[0] <= 2 && !imgs.length && marcas.every((m, k) => k === marcas.length - 1 ? m < paras.length - 1 : marcas[k + 1] - m >= 2))) {
    const items = marcas.map((m, k) => ({ n: paras[m].text.replace(/[.)]$/, ''), t: paras.slice(m + 1, marcas[k + 1] ?? paras.length).map(p => p.text) }));
    const antes = paras.slice(0, marcas[0]).map(p => p.text).join(' ');
    let yy = y0 + 0.1;
    if (antes) { txt(s, antes, { x: M, y: yy, w: CW, h: 0.4, fontSize: 16 }); yy += 0.5; }
    const rh = Math.min(1.0, (BOT - yy) / items.length);
    items.forEach((it, i) => {
      const y = yy + i * rh;
      if (i) sep(s, M, y - 0.1, CW, T.divider, 0.75);
      txt(s, it.n.padStart(2, '0'), { x: M, y, w: 0.9, h: 0.5, fontFace: F.num, fontSize: 26, color: T.accentText });
      txt(s, it.t[0] || '', { x: M + 1.1, y: y + 0.06, w: 3.6, h: 0.4, fontFace: F.semi, fontSize: 16 });
      if (it.t.length > 1) txt(s, it.t.slice(1).join(' '), { x: M + 4.9, y: y + 0.06, w: CW - 4.9, h: rh - 0.15, fontSize: 14, color: T.muted });
    });
    return;
  }
  // posicional: composiciones con muchos bloques (diagramas, rejillas): se conserva la colocación de origen,
  // escalada al área de contenido, con la tipografía del sistema según la jerarquía de tamaños de origen
  if (es('posicional', (blocks.length >= 5 || (imgs.length >= 2 && blocks.length >= 3)) && !solapa(blocks, imgs))) return posicional(s, blocks, imgs, y0);
  // texto con imagen: texto a la izquierda, imagen a ras a la derecha (sin línea debajo)
  if (es('texto-imagen', imgs.length && paras.length)) {
    const tw = 6.0, ix = M + tw + 0.5, iw = W - M - ix;
    if (imgs.length === 1) {
      const r = imgs[0].w / imgs[0].h, ih = Math.min(maxH - 0.1, iw / r), w2 = Math.min(iw, ih * r);
      await imageSlot(s, ix + (iw - w2), y0 + 0.1, w2, ih, imgs[0].file, imgs[0].alt || 'Imagen', { fija: true });
    } else await rejilla(s, imgs.slice(0, 4), ix, y0 + 0.1, iw, maxH - 0.1);
    if (imgs.length > 4) avisos.push(`slide ${src.n}: ${imgs.length - 4} imágenes no caben y no se incluyen`);
    if (!lista(s, paras, M, y0 + 0.1, tw, maxH - 0.1)) return 'partir';
    return;
  }
  // solo imágenes
  if (es('imagenes', imgs.length)) {
    if (imgs.length === 1) {
      const r = imgs[0].w / imgs[0].h, ih = Math.min(maxH - 0.1, CW / r), w2 = ih * r;
      await imageSlot(s, M + (CW - w2) / 2, y0 + 0.1, w2, ih, imgs[0].file, imgs[0].alt || 'Imagen', { fija: true });
    } else await rejilla(s, imgs.slice(0, 6), M, y0 + 0.1, CW, maxH - 0.1);
    if (imgs.length > 6) avisos.push(`slide ${src.n}: ${imgs.length - 6} imágenes no caben y no se incluyen`);
    return;
  }
  // columnas: 2–4 columnas con varios bloques cada una (título + texto)
  if (es('columnas', cols.length >= 2 && cols.length <= 4 && rows.length <= 6 && cols.some(c => c.items.length >= 2))) {
    const n = cols.length, cw = (CW - (n - 1) * 0.5) / n;
    for (const [i, c] of cols.entries()) {
      const x = M + i * (cw + 0.5), ps = c.items.flatMap(b => b.paras);
      const [t0, ...rest] = ps;
      txt(s, t0.text, { x, y: y0 + 0.2, w: cw, h: 0.6, fontFace: F.semi, fontSize: 16 });
      const [th] = [alto([t0.text], cw, 16, F.semi, 0)];
      if (rest.length && !lista(s, rest, x, y0 + 0.3 + th, cw, BOT - y0 - 0.3 - th)) return 'partir';
    }
    return;
  }
  // lista de viñetas: en dos columnas si es larga
  PLAN[src.n] = 'lista';
  if (!paras.length) return;
  if (paras.length > 7 && alto(paras.map(p => p.text), CW, 14, F.light) > maxH) {
    const half = Math.ceil(paras.length / 2), cw = (CW - 0.6) / 2;
    const ok = lista(s, paras.slice(0, half), M, y0 + 0.1, cw, maxH - 0.1) && lista(s, paras.slice(half), M + cw + 0.6, y0 + 0.1, cw, maxH - 0.1);
    return ok ? undefined : 'partir';
  }
  if (!lista(s, paras, M, y0 + 0.1, Math.min(CW, 10.5), maxH - 0.1)) return 'partir';
}

// ¿algún texto de origen pisa a medias una imagen? (texto dentro de una imagen, como en una tarjeta, sí vale)
function solapa(blocks, imgs) {
  const e = 0.01;
  return blocks.some(b => imgs.some(i => {
    const bh = b.h || 0.05;
    const corta = b.x < i.x + i.wf - e && i.x < b.x + b.w - e && b.y < i.y + i.hf - e && i.y < b.y + bh - e;
    const dentro = b.x >= i.x - e && b.x + b.w <= i.x + i.wf + e && b.y >= i.y - e && b.y + bh <= i.y + i.hf + e;
    return corta && !dentro;
  }));
}

async function posicional(s, blocks, imgs, y0) {
  const els = [...blocks.map(b => ({ b, x: b.x, y: b.y, w: Math.max(b.w, 0.04), h: Math.max(b.h || 0.05, 0.03) })),
    ...imgs.map(i => ({ i, x: i.x, y: i.y, w: i.wf, h: i.hf }))];
  const x0 = Math.min(...els.map(e => e.x)), x1 = Math.max(...els.map(e => e.x + e.w));
  const ya = Math.min(...els.map(e => e.y)), yb = Math.max(...els.map(e => e.y + e.h));
  const boxH = BOT - y0 - 0.1;
  const k = Math.min(CW / ((x1 - x0) * W), boxH / ((yb - ya) * H));   // escala uniforme: la composición no se deforma
  const ox = M, oy = y0 + 0.1;
  const P = (e) => ({ x: ox + (e.x - x0) * W * k, y: oy + (e.y - ya) * H * k, w: e.w * W * k, h: e.h * H * k });
  // jerarquía: tamaños de origen ordenados → 3 niveles del sistema
  const sizes = [...new Set(blocks.map(b => b.size || 0))].sort((a, c) => c - a);
  const nivel = (b) => (sizes.length < 2 ? 2 : b.size >= sizes[0] ? 0 : b.size >= sizes[Math.min(1, sizes.length - 1)] ? 1 : 2);
  for (const e of els.filter(e => e.i)) { const r = P(e); await imageSlot(s, r.x, r.y, r.w, r.h, e.i.file, e.i.alt || 'Imagen', { fija: true }); }
  for (const e of els.filter(e => e.b)) {
    const r = P(e), t = e.b.paras.map(p => p.text);
    const cifra = CIFRA.test(t.join(' ').trim());
    const sobre = imgs.some(i => e.x >= i.x - 0.01 && e.x + e.w <= i.x + i.wf + 0.01 && e.y >= i.y - 0.01 && e.y + e.h <= i.y + i.hf + 0.01);
    const lv = nivel(e.b);
    const font = cifra ? F.num : lv < 2 ? F.semi : F.light;
    let pt = cifra ? 28 : [20, 15, 12][lv];
    const w = Math.min(r.w + 0.15, W - M - r.x);   // las cajas de origen suelen ir justas
    while (pt > 10 && alto(t, w, pt, font, 0) > Math.max(r.h, pt / 72 * 1.3 * t.length) * 1.15) pt--;
    txt(s, t.map((p, j) => ({ text: p, options: { breakLine: j < t.length - 1 } })), { x: r.x, y: r.y, w, h: Math.max(r.h, pt / 72 * 1.3), fontFace: font, fontSize: pt,
      // sobre una imagen (tarjeta): siempre blanco, también en claro; el verde solo para cifras
      color: sobre ? (cifra ? T.accent : 'FFFFFF') : cifra ? T.accentText : lv === 2 ? T.muted : T.ink, valign: 'top' });
  }
}

async function rejilla(s, imgs, x, y, w, h) {   // imágenes iguales, a ras, sin línea
  const n = imgs.length, c = n <= 2 ? n : n <= 4 ? 2 : 3, r = Math.ceil(n / c), g = 0.2;
  const cw = (w - (c - 1) * g) / c, ch = Math.min((h - (r - 1) * g) / r, cw * 0.75);
  for (const [i, im] of imgs.entries()) await imageSlot(s, x + (i % c) * (cw + g), y + Math.floor(i / c) * (ch + g), cw, ch, im.file, im.alt || 'Imagen', { fija: true });
}

// ---------- recorrido ----------
async function main() {
  if (api.TECH) await api.makeBackgrounds();   // sin esto, en Tech las slides salían sin fondo
  const last = SL.length - 1;
  const cierre = last > 0 && !SL[last].images.length && !SL[last].tables.length && words(SL[last].blocks.map(plain).join(' ')) <= 30;
  for (const [i, src] of SL.entries()) {
    const sec = secDe[i];
    const textoLibre = src.blocks.map(plain).filter(Boolean);
    if (i === 0 || (i === last && cierre)) {   // portada y cierre: sin cabecera, pie ni número
      const tp = titulo(src.title || textoLibre[0] || '');
      const lp = [src.subtitle, ...(src.title ? textoLibre : textoLibre.slice(1))].filter(Boolean).join('\n');
      const lineas = []; let cc = '';
      for (const w of tp.split(/\s+/)) { const tr = cc ? cc + ' ' + w : w; if (measureAll([[tr, F.light, 60]])[0] > 9.5 && cc) { lineas.push(cc); cc = w; } else cc = tr; }
      if (cc) lineas.push(cc);
      // catálogo si el titular va en 3 líneas como mucho y la entradilla en 2
      if (tp && lineas.length <= 3 && (!lp || cabe(lp.split('\n'), 7, 16, 0.6))) {
        const d = { ante: i === 0 ? src.eyebrow : '', titulo: lineas.join('\n'), entradilla: lp };
        notas(i === 0 ? await mq.portada(d) : await mq.cierre(sec, d), src);
        PLAN[src.n] = 'catalogo:' + (i === 0 ? 'portada' : 'cierre');
        continue;
      }
      const s = newSlide(sec);
      api.pageNo++;
      background(s, 'cover');
      logo(s, M, 0.55, 1.94);
      if (i === 0 && src.eyebrow) eyebrow(s, src.eyebrow.toUpperCase(), M, 1.85);
      const t = titulo(src.title || textoLibre.shift() || '');
      const lines = []; let cur = '';
      for (const w of t.split(/\s+/)) { const tr = cur ? cur + ' ' + w : w; if (measureAll([[tr, F.light, 54]])[0] > 9.5 && cur) { lines.push(cur); cur = w; } else cur = tr; }
      if (cur) lines.push(cur);
      const { dy } = headline(s, lines.slice(0, 4).join('\n'), { base: i === 0 ? 5.0 : 4.4, pt: lines.length > 3 ? 44 : 54, minPt: 30, words: true, lineAt: 7.04 });
      const lead = [src.subtitle, ...textoLibre].filter(Boolean).join('\n');
      if (lead) txt(s, lead, { x: M, y: (i === 0 ? 5.4 : 4.8) + dy, w: 8.5, h: 1.0, fontSize: 16, valign: 'top' });
      notas(s, src);
      continue;
    }
    if (isDiv[i]) {
      const n = String(nombres.indexOf(sentence(src.title).toUpperCase()) + 1 || sec + 1).padStart(2, '0');
      const s = await mq.divisoria(sec, { num: n, titulo: titulo(src.title), entradilla: [src.subtitle, ...textoLibre].filter(Boolean).join(' ') });
      PLAN[src.n] = 'catalogo:divisoria';
      notas(s, src);
      continue;
    }
    // contenido: la entradilla es el subtítulo o un texto corto justo bajo el titular
    let blocks = src.blocks.slice(), lead = src.subtitle;
    const first = blocks[0];
    if (!lead && first && first.y < 0.34 && first.paras.length === 1 && !CIFRA.test(first.paras[0].text) && !/^\d{1,2}[.)]?$/.test(first.paras[0].text) && measureAll([[first.paras[0].text, F.light, 14]])[0] < 11) { lead = first.paras[0].text; blocks = blocks.slice(1); }
    if (lead && measureAll([[lead, F.light, 14]])[0] > 11.5) { blocks.unshift({ x: 0, y: 0, w: 1, paras: [{ text: lead, level: 0 }] }); lead = ''; }
    let tt = titulo(src.title || ' ');
    const frases = tt.split(/(?<=[.!?])\s+/);
    if (frases.length > 1 && measureAll([[tt, F.light, 31]])[0] > CW) { tt = titulo(frases[0]); const r = frases.slice(1).join(' '); if (!lead) lead = r; else blocks.unshift({ x: 0, y: 0, w: 1, paras: [{ text: r, level: 0 }] }); }
    const { text, hl } = titular(tt);
    const meta = (src.eyebrow || nombres[sec]).toUpperCase();
    // une las frases que el origen parte en líneas sueltas («No solo importa» + «qué conseguimos.»)
    const paras = [];
    for (const p of blocks.flatMap(b => b.paras)) {
      const prev = paras[paras.length - 1];
      if (prev && prev.level === p.level && !/[.:;!?…]$/.test(prev.text) && /^\p{Ll}/u.test(p.text)) prev.text += ' ' + p.text;
      else paras.push({ ...p, text: words(p.text) > 3 ? sentence(p.text) : p.text });
    }
    const force = FORZAR[src.n];
    const elegida = catalogo(src, paras, filas(blocks), columnas(blocks), src.images.filter(im => RASTER.test(im.file)), force);
    if (elegida) {
      const [k, d] = elegida;
      try {
        notas(await mq[k](sec, { ante: meta, titulo: text, entradilla: lead, hl }, d), src);
        PLAN[src.n] = 'catalogo:' + k;
        continue;
      } catch (err) {   // la maqueta rechaza los datos (rango) antes de crear la slide: va a las propias
        avisos.push(`slide ${src.n}: catalogo:${k} no admite el contenido (${err.message}); se usa una maqueta propia`);
      }
    }
    const yEns = 1.9 + (lead ? 0.32 : 0) + 0.3 + (hl.pt === 30 ? 0 : 0);
    let partes = [paras];
    if (await cuerpo(src, ENSAYO, yEns, paras, filas(blocks), columnas(blocks), force, blocks) === 'partir') {
      // no cabe ni a 14 pt: se reparte en slides de continuación con el mismo titular, sin cambiar el texto
      partes = []; let cur = [];
      for (const p of paras) { if (cur.length && alto([...cur, p].map(q => q.text), 10.3, 14, F.light, 14 * 0.45 / 72) > BOT - yEns - 0.1) { partes.push(cur); cur = []; } cur.push(p); }
      partes.push(cur);
      avisos.push(`slide ${src.n}: el texto no cabía a 14 pt y se reparte en ${partes.length} slides`);
    }
    for (const [k, part] of partes.entries()) {
      const { s, y } = content(sec, meta, text, lead, hl);
      if (!k) notas(s, src);
      if (partes.length === 1) await cuerpo(src, s, y, part, filas(blocks), columnas(blocks), force, blocks);
      else lista(s, part, M, y + 0.1, Math.min(CW, 10.5), BOT - y - 0.1);
    }
  }
  await api.terminar();
  fs.writeFileSync(path.join(DIR, 'plan.json'), JSON.stringify(PLAN, null, 1));
  const log = path.join(DIR, 'avisos.txt');
  fs.writeFileSync(log, avisos.join('\n'));
  console.log(`plan de maquetas: ${path.join(DIR, 'plan.json')} · ${avisos.length} avisos${avisos.length ? ' (' + log + ')' : ''}`);
}
main().catch((e) => { console.error(e); process.exit(1); });
