// Catálogo de maquetas de presentación WEMASS: las de la v7 del mediakit convertidas en funciones que reciben datos.
// Solo usan componentes del sistema (motor.js): titular con línea, cifras, pastillas, columnas, tarjetas de formato,
// imagen a sangre, divisoria… Ninguna copia geometría de otra presentación: el contenido se encaja en la maqueta.
// Uso: const mq = require('./maquetas')(api);  await mq.columnas(sec, { ante, titulo, entradilla }, { items, nota });
// Cada maqueta documenta cuántos elementos admite; fuera de ese rango lanza un error (lo recoge quien llama).

module.exports = function maquetas(api) {
  const { PX, H, F, LIGHT, M, OPEN, T, TECH, W, WPLUS, background, bleedImage, card, chip, content, crop, divider, ghost,
    headline, hline, icon, iconItem, iconText, imageSlot, kicker, kpi, logo, measure, newSlide, panel, rect, sep, station, sub,
    tagged, txt, vline } = api;
  const CW = W - 2 * M;
  const rango = (n, a, b, que) => { if (n < a || n > b) throw new Error(`${que}: admite de ${a} a ${b}, llegan ${n}`); };
  const cab = (sec, c) => content(sec, c.ante || null, c.titulo, c.entradilla || null, c.hl);   // hl: tamaño del titular (lo fija el estilizador)
  const nota = (s, t) => t && txt(s, t, { x: M, y: 6.45, w: CW, h: 0.22, fontSize: 9.5, color: T.muted });
  const img = async (s, x, y, w, h, file, alt, o = {}) => imageSlot(s, x, y, w, h, file, alt || '', o);

  // ---- portada · { ante, titulo (líneas con \n), entradilla, web } ----
  async function portada(d) {
    const s = newSlide(0);
    api.pageNo++;
    background(s, 'cover');
    tagged(s, 'static', () => d.fondo && ghost(s, d.fondo, 250, 4.42, H + 0.24));
    logo(s, M, 0.55, 1.94);
    if (d.ante) txt(s, d.ante.toUpperCase(), { x: M, y: 1.85, w: 8, h: 0.18, fontFace: F.semi, fontSize: 9, charSpacing: 1.4 });   // v9: en portada, nada pequeño en verde
    const { dy } = headline(s, d.titulo, { base: 5.0, pt: 60, minPt: 40, words: true, lineAt: 7.04 });
    if (d.entradilla) txt(s, d.entradilla, { x: M, y: 5.4 + dy, w: 7, h: 0.6, fontSize: 16 });
    if (d.web) txt(s, d.web.toUpperCase(), { x: W - M - 3, y: 6.65, w: 3, h: 0.2, fontFace: F.semi, fontSize: 9, charSpacing: 1.5, color: T.muted, align: 'right' });
    return s;
  }

  // ---- divisoria · { num '02', titulo, entradilla, pie, cifras: [[valor, etiqueta]] 0–3 } ----
  async function divisoria(sec, d) {
    rango((d.cifras || []).length, 0, 3, 'divisoria.cifras');
    return divider(sec, d.num, d.titulo, d.entradilla, d.pie, d.cifras && d.cifras.length ? d.cifras : null);
  }

  // ---- cierre · { titulo (\n), entradilla, web } ----
  async function cierre(sec, d) {
    const s = newSlide(sec);
    api.pageNo++;
    background(s, 'cover');
    logo(s, M, 0.55, 1.94);
    const { dy } = headline(s, d.titulo, { base: 4.6, pt: 54, minPt: 40, words: true, lineAt: 7.04 });
    if (d.entradilla) txt(s, d.entradilla, { x: M, y: 5.0 + dy, w: 7, h: 0.6, fontSize: 16, color: T.accentText });
    if (d.web) txt(s, d.web.toUpperCase(), { x: M, y: 6.65, w: 3, h: 0.2, fontFace: F.semi, fontSize: 9, charSpacing: 1.5, color: T.muted });
    return s;
  }

  // ---- filas numeradas (v7 · 2) · { items: [[titulo, texto]] 2–4, conclusion } ----
  async function filas(sec, c, d) {
    rango(d.items.length, 2, 4, 'filas.items');
    const { s, y } = cab(sec, c);
    const lw = 7.5, rh = d.items.length > 3 ? 0.82 : 0.98;
    d.items.forEach(([t, b], i) => {
      const ry = y + i * rh;
      if (i) hline(s, M, ry - 0.17, lw, T.divider, 0.75);
      txt(s, String(i + 1), { x: M + 0.1, y: ry - 0.11, w: 0.8, h: 0.5, fontFace: F.num, fontSize: 40, color: T.accentText });
      txt(s, t, { x: M + 0.76, y: ry, w: lw - 0.76, h: 0.28, fontFace: F.semi, fontSize: 16 });
      if (b) txt(s, b, { x: M + 0.76, y: ry + 0.32, w: lw - 0.76, h: 0.45, fontSize: 14, color: T.muted });
    });
    if (d.conclusion) txt(s, d.conclusion, { x: M, y: 6.04, w: CW, h: 0.36, fontFace: F.semi, fontSize: 20, align: 'center' });
    nota(s, d.nota);
    return s;
  }

  // ---- columnas (v7 · 17) · { items: [[icono|null, titulo, texto]] 2–4, nota } ----
  async function columnas(sec, c, d) {
    rango(d.items.length, 2, 4, 'columnas.items');
    const { s, y } = cab(sec, c);
    const n = d.items.length, g = 0.5, cw = (CW - (n - 1) * g) / n, cy = y + 0.5;
    d.items.forEach((_, i) => card(s, M + i * (cw + g) - 0.18, cy - 0.18, cw + 0.36, 1.75));
    for (const [i, [ic, t, b]] of d.items.entries()) await iconItem(s, ic, t, b, M + i * (cw + g), cy, cw, 1, { pt: n > 3 ? 18 : 21, bodyPt: n > 3 ? 14 : 16 });
    nota(s, d.nota);
    return s;
  }

  // ---- filas con etiqueta (v7 · 3) · { filas: [[etiqueta, [[icono, titulo, texto]] 2–3]] 1–2 } ----
  async function filasEtiqueta(sec, c, d) {
    rango(d.filas.length, 1, 2, 'filasEtiqueta.filas');
    const { s, y } = cab(sec, c);
    for (const [r, [label, its]] of d.filas.entries()) {
      rango(its.length, 2, 3, 'filasEtiqueta.items');
      const n = its.length, cw = (CW - 3.0 - (n - 1) * 0.4) / n, ry = y + 0.15 + r * 1.95;
      txt(s, label.toUpperCase(), { x: M, y: ry, w: 2.65, h: 0.8, fontFace: F.semi, fontSize: 14, charSpacing: 0.8 });
      its.forEach((_, i) => card(s, M + 2.85 + i * (cw + 0.4), ry - 0.18, cw + 0.3, 1.5));
      for (const [i, [ic, t, b]] of its.entries()) await iconItem(s, ic, t, b, M + 3.0 + i * (cw + 0.4), ry, cw, 1, { bodyPt: 14 });
      if (r === 0 && d.filas.length > 1) sep(s, M, ry + 1.55, CW, T.divider, 0.75);
    }
    return s;
  }

  // ---- cifras con pastillas (v7 · 14, 19, 20) · { etiqueta, pastillas [], cifras: [[valor, etiqueta, texto]] 1–4, items: [[titulo, texto]] } ----
  // cifras + items = 4 columnas como máximo
  async function cifras(sec, c, d) {
    const its = d.items || [], n = d.cifras.length + its.length;
    rango(d.cifras.length, 1, 4, 'cifras.cifras'); rango(n, 2, 4, 'cifras.columnas');
    const { s, y } = cab(sec, c);
    if (d.pastillas && d.pastillas.length) kicker(s, (d.etiqueta || '').toUpperCase(), d.pastillas, y);
    const cy = y + (d.pastillas && d.pastillas.length ? 1.2 : 0.4), g = 0.45, cw = (CW - (n - 1) * g) / n;
    for (let i = 0; i < n; i++) card(s, M + i * (cw + g) - 0.15, cy - 0.12, cw + 0.3, 2.1);
    d.cifras.forEach(([v, l, t], i) => {
      const x = M + i * (cw + g), ky = kpi(s, v, (l || '').toUpperCase(), x, cy, cw, 54);
      if (t) txt(s, t, { x, y: ky + 0.1, w: cw, h: 1.1, fontSize: 14, color: T.muted });
    });
    for (const [k, [t, b]] of its.entries()) await iconItem(s, null, t, b, M + (d.cifras.length + k) * (cw + g), cy + 0.12, cw, 2, { pt: 19, bodyPt: 14 });
    nota(s, d.nota);
    return s;
  }

  // ---- cifras sobre hilo (v7 · 8) · { hilo, cols: [[icono, etiqueta, valor, etiquetaCifra, texto, fuente]] 3–5, nota } ----
  async function entornos(sec, c, d) {
    rango(d.cols.length, 3, 5, 'entornos.cols');
    const { s, y } = cab(sec, c);
    const n = d.cols.length, g = 0.35, cw = (CW - (n - 1) * g) / n, ly = y + 0.32;
    if (d.hilo) txt(s, d.hilo.toUpperCase(), { x: M, y: ly - 0.3, w: CW, h: 0.2, fontFace: F.semi, fontSize: 9, charSpacing: 1.8, color: T.accentText });
    hline(s, M, ly, CW, T.accent, 1.5);
    for (let i = 0; i < n; i++) station(s, M + i * (cw + g), ly);
    for (const [i, [ic, lab, v, kl, t, src]] of d.cols.entries()) {
      const x = M + i * (cw + g), cy = ly + 0.25;
      if (ic) s.addImage({ data: await icon(ic, T.ink), x, y: cy - 0.03, w: 0.22, h: 0.22, altText: '' });
      txt(s, lab.toUpperCase(), { x: x + (ic ? 0.3 : 0), y: cy, w: cw - 0.3, h: 0.19, fontFace: F.semi, fontSize: 11 });
      const ky = kpi(s, v, (kl || '').toUpperCase(), x, cy + 0.38, cw, n > 4 ? 44 : 50);
      if (t) txt(s, t, { x, y: ky + 0.1, w: cw, h: 0.9, fontSize: 12, color: T.muted });
      if (src) txt(s, src, { x, y: ky + 1.0, w: cw, h: 0.4, fontSize: 9.5, color: T.muted, italic: true });
    }
    nota(s, d.nota);
    return s;
  }

  // ---- dos columnas (v7 · 5) · { izq: [[etiqueta, icono, titulo, texto]] 1–2, pastilla, der: { etiqueta, items: [[titulo, texto]] 2–4 }, franja } ----
  async function dosColumnas(sec, c, d) {
    rango(d.izq.length, 1, 2, 'dosColumnas.izq'); rango(d.der.items.length, 2, 4, 'dosColumnas.der');
    const { s, y } = cab(sec, c);
    const half = (CW - 0.7) / 2, rx = M + half + 0.7;
    for (const [i, [lab, ic, t, b]] of d.izq.entries()) {
      const my = y + i * 1.95;
      if (lab) txt(s, lab.toUpperCase(), { x: M, y: my, w: 3, h: 0.19, fontFace: F.semi, fontSize: 10, charSpacing: 1.4, color: T.accentText });
      if (ic) await iconText(s, ic, t, M, my + 0.34, half, { pt: 24, font: F.light });
      else txt(s, t, { x: M, y: my + 0.34, w: half, h: 0.45, fontSize: 24 });
      if (b) txt(s, b, { x: M, y: my + 0.85, w: half, h: 0.3, fontSize: 14, color: T.muted });
      if (!i && d.pastilla) chip(s, d.pastilla, M, my + 1.27, { accent: true, pt: 10 });
    }
    vline(s, rx - 0.35, y, 3.3);
    txt(s, (d.der.etiqueta || '').toUpperCase(), { x: rx, y, w: 4, h: 0.21, fontFace: F.semi, fontSize: 11, charSpacing: 1.4, color: T.accentText });
    d.der.items.forEach(([t, b], i) => {
      const my = y + 0.45 + i * 0.95;
      txt(s, t, { x: rx, y: my, w: half, h: 0.3, fontFace: F.semi, fontSize: 15 });
      if (b) txt(s, b, { x: rx, y: my + 0.34, w: half, h: 0.3, fontSize: 14, color: T.muted });
    });
    if (d.franja) {
      hline(s, M, 6.16, CW, T.divider, 0.75);
      txt(s, d.franja.toUpperCase(), { x: M, y: 6.22, w: CW, h: 0.34, fontFace: F.semi, fontSize: 10, charSpacing: 1.4, color: T.accentText, align: 'center', valign: 'middle' });
    }
    return s;
  }

  // ---- cuadrante 2×2 (v7 · 10) · { items: [[etiqueta, frase, texto]] 4, nota } ----
  async function cuadrante(sec, c, d) {
    rango(d.items.length, 4, 4, 'cuadrante.items');
    const { s, y } = cab(sec, c);
    const cw = (CW - 0.6) / 2;
    d.items.forEach(([lab, t, b], i) => {
      const x = M + (i % 2) * (cw + 0.6), ry = y + 0.1 + Math.floor(i / 2) * 1.7;
      card(s, x - 0.18, ry - 0.15, cw + 0.36, 1.6);
      sub(s, lab.toUpperCase(), x, ry + 0.02, cw, 10);
      txt(s, t, { x, y: ry + 0.45, w: cw, h: 0.45, fontSize: 26 });
      if (b) txt(s, b, { x, y: ry + 0.98, w: cw, h: 0.45, fontSize: 14, color: T.muted });
      if (OPEN && !i) { hline(s, M, ry + 1.55, CW, T.divider, 0.75); vline(s, W / 2, ry, 3.15); }
      else if (!OPEN && i < 2) sep(s, x, ry + 1.52, cw, T.divider, 0.75);
    });
    nota(s, d.nota);
    return s;
  }

  // ---- pasos (v7 · 13) · { items: [[titulo, texto]] 3–4, nota } ----
  async function pasos(sec, c, d) {
    rango(d.items.length, 3, 4, 'pasos.items');
    const { s, y } = cab(sec, c);
    const n = d.items.length, g = 0.7, cw = (CW - (n - 1) * g) / n;
    for (const [i, [t, b]] of d.items.entries()) {
      const x = M + i * (cw + g);
      card(s, x - 0.15, y + 0.15, cw + 0.3, 2.35);
      if (OPEN && !i) hline(s, M, y + 0.12, CW);
      if (OPEN) station(s, x, y + 0.12);
      txt(s, '0' + (i + 1), { x, y: y + 0.3, w: 1, h: 0.6, fontFace: F.num, fontSize: 34, color: T.accentText });
      txt(s, t.toUpperCase(), { x, y: y + 1.1, w: cw, h: 0.3, fontFace: F.semi, fontSize: 16 });
      if (b) txt(s, b, { x, y: y + 1.55, w: cw, h: 0.8, fontSize: 14, color: T.muted });
      if (i < n - 1) s.addImage({ data: await icon('arrow-right', T.accent), x: x + cw + 0.2, y: y + 0.42, w: 0.3, h: 0.3, altText: '' });
    }
    nota(s, d.nota);
    return s;
  }

  // ---- rejilla de formatos (v7 · 15) · { items: [[imagen, titulo, texto]] 4–8, pie } ----
  async function formatos(sec, c, d) {
    rango(d.items.length, 4, 8, 'formatos.items');
    const { s, y } = cab(sec, c);
    const cols = 4, cw = (CW - 3 * 0.3) / cols, ih = cw * 9 / 16 * 0.62, ch = ih + 0.85;
    for (const [i, [f, t, b]] of d.items.entries()) {
      const x = M + (i % cols) * (cw + 0.3), cy = y - 0.05 + Math.floor(i / cols) * (ch + 0.22);
      panel(s, x, cy, cw, ch);   // FormatCard: superficie plana; la imagen no lleva línea (D-43)
      await img(s, x, cy, cw, ih, f, t, { fija: true });
      txt(s, t, { x: x + 0.14, y: cy + ih + 0.1, w: cw - 0.28, h: 0.3, fontSize: 16 });
      if (b) txt(s, b, { x: x + 0.14, y: cy + ih + 0.42, w: cw - 0.28, h: 0.45, fontSize: 10.5, color: T.muted });
    }
    nota(s, d.pie);
    return s;
  }

  // ---- destacados con imagen (v7 · 16) · { items: [[imagen, titulo, texto, metrica, exclusivo]] 2–3 } ----
  async function destacados(sec, c, d) {
    rango(d.items.length, 2, 3, 'destacados.items');
    const { s, y } = cab(sec, c);
    const n = d.items.length, cw = (CW - (n - 1) * 0.35) / n, ih = Math.min(cw * 9 / 16, 2.3), ch = ih + 1.91;
    for (const [i, [f, t, b, m, ex]] of d.items.entries()) {
      const x = M + i * (cw + 0.35), top = y - 0.12, cy = top + 0.46;
      panel(s, x, cy, cw, ch - 0.46);
      await img(s, x, cy, cw, ih, f, t, { fija: true });
      if (ex) {   // insignia W+: en la esquina de la tarjeta, montada en el borde y por encima de todo
        rect(s, x + cw - 0.3, cy - 0.12, 0.45, 0.44, T.accent);
        s.addImage({ path: WPLUS.path.replace(/fondos(claros|oscuros)/, 'tinta-dark'), x: x + cw - 0.27, y: cy + 0.1 - 0.4 / WPLUS.r / 2, w: 0.4, h: 0.4 / WPLUS.r, altText: 'Exclusivo WEMASS' });
      }
      txt(s, t, { x: x + 0.18, y: cy + ih + 0.14, w: cw - 0.36, h: 0.45, fontSize: 24 });
      if (b) txt(s, b, { x: x + 0.18, y: cy + ih + 0.62, w: cw - 0.36, h: 0.45, fontSize: 14, color: T.muted });
      if (m) txt(s, m.toUpperCase(), { x: x + 0.18, y: cy + ih + 1.15, w: cw - 0.36, h: 0.2, fontFace: F.num, fontSize: 9, charSpacing: 0.8, color: T.accentText });
    }
    return s;
  }

  // ---- tarjetas con imagen 2×2 (v7 · 22B) · { items: [[imagen, titulo, texto, pastillas [], etiqueta, valor]] 2–4 } ----
  async function tarjetasImagen(sec, c, d) {
    rango(d.items.length, 2, 4, 'tarjetasImagen.items');
    const { s, y } = cab(sec, c);
    const cw = (CW - 0.45) / 2, ch = 1.88, iw = 2.45;
    for (const [i, [f, t, b, pills, lab, val]] of d.items.entries()) {
      const x = M + (i % 2) * (cw + 0.45), cy = y + Math.floor(i / 2) * (ch + 0.25);
      card(s, x - 0.1, cy - 0.1, cw + 0.2, ch + 0.2);
      await img(s, x - 0.1, cy - 0.1, iw + 0.1, ch + 0.2, f, t, { fija: true });
      const tx = x + iw + 0.25, tw = cw - iw - 0.25;
      rect(s, tx, cy, 0.3, 0.3, T.accent);
      txt(s, '0' + (i + 1), { x: tx, y: cy, w: 0.3, h: 0.3, fontFace: F.num, fontSize: 10, color: T.onAccent, align: 'center', valign: 'middle' });
      const dos = measure(t, F.light, 14) > tw;   // titular a dos líneas: el texto baja una línea
      txt(s, t, { x: tx, y: cy + 0.36, w: tw, h: dos ? 0.5 : 0.28, fontSize: 14 });
      if (b) txt(s, b, { x: tx, y: cy + (dos ? 0.86 : 0.68), w: tw, h: dos ? 0.3 : 0.45, fontSize: 10.5, color: T.muted, fit: 'shrink' });
      let cx = tx;
      for (const p of pills || []) { const w = measure(p, F.light, 10) + 0.3; rect(s, cx, cy + 1.16, w, 0.3, T.strong); txt(s, p, { x: cx, y: cy + 1.16, w, h: 0.3, fontSize: 10, align: 'center', valign: 'middle' }); cx += w + 0.08; }
      if (val) txt(s, [{ text: (lab || '').toUpperCase() + '   ', options: { fontFace: F.semi, fontSize: 9, charSpacing: 1.4, color: T.muted } }, { text: val, options: { fontSize: 13, color: T.accentText } }],
        { x: tx, y: cy + 1.58, w: tw, h: 0.3, valign: 'middle' });
    }
    return s;
  }

  // ---- antes → después (v7 · 25-28) · { antes: [etiqueta, titulo, texto], despues: [etiqueta, titulo, texto], mezcla [], etiqueta, valor, cierre: [etiqueta, texto] } ----
  async function comparativa(sec, c, d) {
    const { s, y } = cab(sec, c);
    const lw = 4.0, gx = M + lw + 0.9, gw = W - M - gx;
    const [la, ta, ba] = d.antes, [ld, td, bd] = d.despues;
    card(s, M - 0.18, y, lw + 0.36, 1.95);
    sub(s, la.toUpperCase(), M, y + 0.18, lw);
    txt(s, ta, { x: M, y: y + 0.5, w: lw, h: 0.6, fontSize: 18 });
    if (ba) txt(s, ba, { x: M, y: y + 1.2, w: lw, h: 0.6, fontSize: 14, color: T.muted });
    s.addImage({ data: await icon('arrow-right', T.accent), x: M + lw + 0.3, y: y + 0.85, w: 0.32, h: 0.32, altText: '' });
    txt(s, ld.toUpperCase(), { x: gx, y: y + 0.18, w: gw, h: 0.2, fontFace: F.semi, fontSize: 9, charSpacing: 1.4, color: T.accentText });
    txt(s, td, { x: gx, y: y + 0.5, w: gw, h: 0.6, fontSize: 26 });
    if (bd) txt(s, bd, { x: gx, y: y + 1.2, w: gw, h: 0.6, fontSize: 14 });
    const my = y + 2.35;
    if (d.mezcla || d.valor) sep(s, M, my - 0.15, CW, T.divider, 0.75);
    if (d.mezcla) txt(s, d.mezcla.join('  ·  '), { x: M, y: my + 0.28, w: 7, h: 0.4, fontSize: 18 });
    if (d.valor) {
      const pw = 3.3, px = W - M - pw;
      sub(s, (d.etiqueta || '').toUpperCase(), px, my, pw, 10);
      txt(s, d.valor, { x: px, y: my + 0.28, w: pw, h: 0.4, fontSize: 18, color: T.accentText });
    }
    if (d.cierre) {   // línea de texto bajo un filete, sin caja ni barra lateral
      sep(s, M, 6.12, CW, T.divider, 0.75);
      txt(s, [{ text: d.cierre[0] + ': ', options: { fontFace: F.semi, color: T.accentText } }, { text: d.cierre[1] }], { x: M, y: 6.22, w: CW, h: 0.45, fontSize: 14, valign: 'middle' });
    }
    return s;
  }

  // ---- momentos con foto (v7 · 7) · { etiqueta, fotos: [[imagen, frase, canal]] 3–5, subtitulo, pasos: [[titulo, texto]] 0–3, pie } ----
  async function momentos(sec, c, d) {
    rango(d.fotos.length, 3, 5, 'momentos.fotos'); rango((d.pasos || []).length, 0, 3, 'momentos.pasos');
    const { s, y } = cab(sec, c);
    if (d.etiqueta) txt(s, d.etiqueta, { x: M, y: y - 0.1, w: 7, h: 0.4, fontFace: F.semi, fontSize: 18, charSpacing: 1 });
    const n = d.fotos.length, cw = (CW - (n - 1) * 0.3) / n, ih = 1.3, iy = y + 0.48;
    for (const [i, [f, v, ch]] of d.fotos.entries()) {
      const x = M + i * (cw + 0.3);
      await img(s, x, iy, cw, ih, f, v, { shade: true, fija: true });
      txt(s, v, { x: x + 0.1, y: iy + ih - 0.58, w: cw - 0.2, h: 0.35, fontSize: 20, color: 'FFFFFF' });
      if (ch) txt(s, ch.toUpperCase(), { x: x + 0.1, y: iy + ih - 0.22, w: cw - 0.2, h: 0.18, fontFace: F.semi, fontSize: 9, charSpacing: 1.4, color: 'D5DCE1' });
    }
    if (d.pasos && d.pasos.length) {
      const sy = iy + ih + 0.75, sw = (CW - 2 * 0.5) / 3;
      if (d.subtitulo) txt(s, d.subtitulo, { x: M, y: sy - 0.5, w: 6, h: 0.3, fontFace: F.semi, fontSize: 13 });
      d.pasos.forEach(([t, b], i) => {
        const x = M + i * (sw + 0.5);
        txt(s, String(i + 1), { x: x + 0.05, y: sy - 0.06, w: 0.6, h: 0.55, fontFace: F.num, fontSize: 40, color: T.accentText });
        txt(s, t, { x: x + 0.6, y: sy, w: sw - 0.6, h: 0.3, fontFace: F.semi, fontSize: 15 });
        if (b) txt(s, b, { x: x + 0.6, y: sy + 0.31, w: sw - 0.6, h: 0.3, fontSize: 14, color: T.muted });
      });
    }
    nota(s, d.pie);
    return s;
  }

  // ---- columnas con viñetas (v7 · 29) · { items: [[icono, titulo, frase, viñetas [] 0–3]] 2–3, nota } ----
  async function columnasVinetas(sec, c, d) {
    rango(d.items.length, 2, 3, 'columnasVinetas.items');
    const { s, y } = cab(sec, c);
    const n = d.items.length, cw = (CW - (n - 1) * 0.5) / n;
    for (const [i, [ic, t, claim, bullets]] of d.items.entries()) {
      const x = M + i * (cw + 0.5);
      card(s, x - 0.18, y - 0.1, cw + 0.36, 3.65);
      if (ic) await iconText(s, ic, t, x, y + 0.1, cw, { pt: 20 }); else txt(s, t, { x, y: y + 0.1, w: cw, h: 0.4, fontFace: F.semi, fontSize: 20 });
      if (claim) txt(s, claim, { x, y: y + 0.65, w: cw, h: 0.5, fontFace: F.semi, fontSize: 14, color: T.accentText });
      (bullets || []).forEach((b, k) => {
        rect(s, x, y + 1.47 + k * 0.7, 4 * PX, 4 * PX, T.accent);   // viñeta cuadrada
        txt(s, b, { x: x + 0.18, y: y + 1.4 + k * 0.7, w: cw - 0.18, h: 0.55, fontSize: 14, color: T.muted });
      });
    }
    nota(s, d.nota);
    return s;
  }

  // ---- texto con imagen a sangre · { texto, frase, imagen } ----
  async function textoImagen(sec, c, d) {
    const { s, y } = cab(sec, c);
    await bleedImage(s, 'right', 7.4, d.imagen, c.titulo, TECH ? { top: [0.86, 1.9, 3.0] } : {});
    txt(s, d.texto, { x: M, y: y + 0.4, w: 6.2, h: 1.6, fontSize: 18 });
    if (d.frase) api.ruled(s, d.frase, M, 5.2, 18);
    return s;
  }

  // ---- lista · { items: [texto | [texto, nivel]] 2–8, nota } ----
  async function lista(sec, c, d) {
    rango(d.items.length, 2, 8, 'lista.items');
    const { s, y } = cab(sec, c);
    const pt = d.items.length > 6 ? 16 : 18;
    const runs = d.items.map((it, i) => {
      const [t, lv] = Array.isArray(it) ? it : [it, 0];
      return [{ text: '■  ', options: { color: T.accent, fontFace: 'Arial', fontSize: 9 } },
        { text: t, options: { fontSize: lv ? pt - 2 : pt, color: lv ? T.muted : T.ink, breakLine: i < d.items.length - 1, indentLevel: lv } }];
    }).flat();
    txt(s, runs, { x: M, y: y + 0.2, w: 9.5, h: 4.2, paraSpaceAfter: 10 });
    nota(s, d.nota);
    return s;
  }

  // ---- tabla nativa · { filas: [[celda]] (la primera es la cabecera) 2–12, nota } ----
  async function tabla(sec, c, d) {
    rango(d.filas.length, 2, 12, 'tabla.filas');
    const { s, y } = cab(sec, c);
    const pt = d.filas.length > 9 ? 11 : 13;
    const head = d.filas[0].map(t => ({ text: String(t).toUpperCase(), options: { fontFace: F.semi, fontSize: pt - 2, charSpacing: 1, color: T.ink, border: [{ type: 'none' }, { type: 'none' }, { pt: 1.5, color: T.accent }, { type: 'none' }] } }));
    const body = d.filas.slice(1).map(r => r.map(t => ({ text: String(t), options: { fontSize: pt, color: T.ink, border: [{ type: 'none' }, { type: 'none' }, { pt: 0.75, color: T.divider }, { type: 'none' }] } })));
    s.addTable([head, ...body], { x: M, y: y + 0.1, w: CW, fontFace: F.light, valign: 'middle', margin: [0.06, 0.1, 0.06, 0], autoPage: false });
    nota(s, d.nota);
    return s;
  }

  // ---- gráfico nativo · { tipo: 'bar'|'col'|'line'|'doughnut', categorias, series: [{ nombre, valores }], texto, nota } ----
  async function grafico(sec, c, d) {
    const { s, y } = cab(sec, c);
    const w = d.texto ? CW * 0.62 : CW, type = d.tipo === 'line' ? 'line' : d.tipo === 'doughnut' ? 'doughnut' : 'bar';
    s.addChart(type, d.series.map(se => ({ name: se.nombre, labels: d.categorias, values: se.valores })), {
      x: M, y: y + 0.1, w, h: 6.3 - y, barDir: d.tipo === 'bar' ? 'bar' : 'col',
      chartColors: d.series.length === 1 ? [T.accent] : [T.accent, T.ink, T.muted, T.divider], valAxisMinVal: 0, catAxisLabelColor: T.muted, valAxisLabelColor: T.muted,
      catAxisLabelFontFace: F.light, valAxisLabelFontFace: F.light, catAxisLabelFontSize: 12, valAxisLabelFontSize: 11,
      valGridLine: { color: T.divider, size: 0.5 }, catGridLine: { style: 'none' }, showLegend: d.series.length > 1, legendPos: 'b',
      legendColor: T.muted, legendFontFace: F.light, dataLabelColor: T.ink, showValue: d.series.length === 1, dataLabelFontSize: 11 });
    if (d.texto) txt(s, d.texto, { x: M + w + 0.4, y: y + 0.4, w: CW - w - 0.4, h: 3, fontSize: 16 });
    nota(s, d.nota);
    return s;
  }

  return { portada, divisoria, cierre, filas, columnas, filasEtiqueta, cifras, entornos, dosColumnas, cuadrante, pasos,
    formatos, destacados, tarjetasImagen, comparativa, momentos, columnasVinetas, textoImagen, lista, tabla, grafico };
};
