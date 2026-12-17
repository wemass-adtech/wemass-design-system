"""Extrae el contenido de cualquier .pptx a un modelo neutro (JSON + imágenes) para estilizarlo con el motor WEMASS.
Uso:  python extraer.py origen.pptx carpeta-salida
Escribe carpeta-salida/contenido.json y las imágenes. No interpreta el diseño de origen: solo texto, jerarquía,
imágenes, tablas, gráficos y notas. Lo que no sabe convertir lo anota en «avisos» para no perder nada en silencio."""
import json, os, re, sys
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE, PP_PLACEHOLDER
from pptx.util import Emu

TITULOS = {PP_PLACEHOLDER.TITLE, PP_PLACEHOLDER.CENTER_TITLE, PP_PLACEHOLDER.VERTICAL_TITLE}
IGNORAR = {PP_PLACEHOLDER.SLIDE_NUMBER, PP_PLACEHOLDER.FOOTER, PP_PLACEHOLDER.DATE, PP_PLACEHOLDER.HEADER}


def formas(shapes, dx=0, dy=0):
    """Recorre grupos: devuelve (forma, x, y) con la posición absoluta aproximada."""
    for sh in shapes:
        if sh.shape_type == MSO_SHAPE_TYPE.GROUP:
            yield from formas(sh.shapes, dx, dy)
        else:
            yield sh, (sh.left or 0) + dx, (sh.top or 0) + dy


def tam_letra(tf):
    """Cuerpo mayor del texto: de las letras, o del estilo del cuadro si lo heredan (sz en centésimas de punto)."""
    sizes = [r.font.size.pt for p in tf.paragraphs for r in p.runs if r.font.size]
    sizes += [int(v) / 100 for v in tf._txBody.xpath('.//a:rPr/@sz | .//a:defRPr/@sz | .//a:endParaRPr/@sz')]
    return max(sizes) if sizes else 0


def parrafos(tf):
    out = []
    for p in tf.paragraphs:
        t = p.text.replace('\v', ' ').strip()   # \v = salto de línea dentro del párrafo
        if t:
            out.append({'text': ' '.join(t.split()), 'level': p.level,
                        'bold': any(r.font.bold for r in p.runs)})
    return out


def extraer(origen, dest):
    prs = Presentation(origen)
    SW, SH = prs.slide_width, prs.slide_height
    os.makedirs(dest, exist_ok=True)
    slides, avisos = [], []
    for n, slide in enumerate(prs.slides, 1):
        s = {'n': n, 'layout': slide.slide_layout.name, 'title': '', 'subtitle': '', 'blocks': [], 'images': [],
             'tables': [], 'charts': [], 'notes': ''}
        textos = []
        for sh, x, y in formas(slide.shapes):
            ph = sh.placeholder_format.type if sh.is_placeholder else None
            if ph in IGNORAR:
                continue
            if sh.shape_type == MSO_SHAPE_TYPE.PICTURE or (ph and hasattr(sh, 'image')):
                try:
                    img = sh.image
                except Exception:
                    continue
                area = (sh.width or 0) * (sh.height or 0) / (SW * SH)
                if area < 0.012:          # logos, iconos y adornos: no son contenido
                    continue
                f = f's{n:02d}_{len(s["images"])}.{img.ext}'
                with open(os.path.join(dest, f), 'wb') as fh:
                    fh.write(img.blob)
                s['images'].append({'file': f, 'w': sh.width, 'h': sh.height, 'x': x / SW, 'y': y / SH, 'wf': (sh.width or 0) / SW, 'hf': (sh.height or 0) / SH, 'area': round(area, 3),
                                    'alt': sh._element.xpath('./*[1]/p:cNvPr/@descr')[0] if sh._element.xpath('./*[1]/p:cNvPr/@descr') else ''})
            elif sh.has_table if hasattr(sh, 'has_table') else False:
                s['tables'].append([[' '.join(c.text.split()) for c in r.cells] for r in sh.table.rows])
            elif getattr(sh, 'has_chart', False) and sh.has_chart:
                ch = sh.chart
                try:
                    cats = [str(c) for c in ch.plots[0].categories]
                    series = [{'name': se.name, 'values': [v if v is not None else 0 for v in se.values]} for se in ch.plots[0].series]
                    s['charts'].append({'type': str(ch.chart_type).split('.')[-1].split(' ')[0].lower(), 'categories': cats, 'series': series,
                                        'title': ch.chart_title.text_frame.text if ch.has_title else ''})
                except Exception as e:
                    avisos.append(f'slide {n}: gráfico no leído ({e})')
            elif sh.has_text_frame and sh.text_frame.text.strip():
                textos.append({'ph': ph, 'x': x, 'y': y, 'w': sh.width or 0, 'h': sh.height or 0, 'size': tam_letra(sh.text_frame), 'paras': parrafos(sh.text_frame)})
            elif sh.shape_type in (MSO_SHAPE_TYPE.MEDIA, MSO_SHAPE_TYPE.EMBEDDED_OLE_OBJECT):
                avisos.append(f'slide {n}: {sh.shape_type} no se convierte (se deja anotado en las notas)')
        s['_textos'] = textos
        if slide.has_notes_slide:
            s['notes'] = slide.notes_slide.notes_text_frame.text.strip()
        slides.append(s)
    # cabecera y pie de la plantilla de origen: textos que se repiten arriba o abajo en muchas slides, y números de página
    from collections import Counter
    clave = lambda t: ' '.join(p['text'] for p in t['paras']).lower()
    borde = lambda t: t['y'] < SH * 0.1 or t['y'] > SH * 0.86
    rep = Counter(k for s in slides for k in {clave(t) for t in s['_textos'] if borde(t)})
    minimo = max(2, len(slides) // 4)
    for s in slides:
        textos = [t for t in s.pop('_textos') if not (borde(t) and (rep[clave(t)] >= minimo or clave(t).replace('/', '').strip().isdigit()))]
        # titular: el marcador de título; si no hay, el texto más grande de la mitad superior
        tit = next((t for t in textos if t['ph'] in TITULOS), None)
        if not tit and textos:
            # una cifra suelta («34M», «01») no es un titular aunque sea el texto más grande
            cifra = lambda t: re.fullmatch(r'[\d\s.,:%+×x€$/·<>~≈-]+[A-Za-z%]{0,3}', ' '.join(p['text'] for p in t['paras']))
            arriba = [t for t in textos if t['y'] < SH * 0.5 and len(' '.join(p['text'] for p in t['paras'])) < 140 and not cifra(t)]
            tit = max(arriba, key=lambda t: (t['size'], -t['y']), default=None)
        if tit:
            textos.remove(tit)
            s['title'] = ' '.join(p['text'] for p in tit['paras'])
            # antetítulo de origen (p. ej. «01 / BALANCE»): texto corto encima del titular; pasa a la sección de la cabecera
            sobre = [t for t in textos if t['y'] < tit['y'] and len(' '.join(p['text'] for p in t['paras']).split()) <= 6]
            if sobre:
                eb = min(sobre, key=lambda t: tit['y'] - t['y'])
                textos.remove(eb)
                s['eyebrow'] = ' '.join(p['text'] for p in eb['paras'])
        sub = next((t for t in textos if t['ph'] == PP_PLACEHOLDER.SUBTITLE), None)
        if sub:
            textos.remove(sub)
            s['subtitle'] = ' '.join(p['text'] for p in sub['paras'])
        # bloques de texto en orden de lectura: por filas (y) y, dentro de la fila, de izquierda a derecha
        fila = SH * 0.06
        for t in sorted(textos, key=lambda t: (round(t['y'] / fila), t['x'])):
            s['blocks'].append({'x': t['x'] / SW, 'y': t['y'] / SH, 'w': t['w'] / SW, 'h': t['h'] / SH, 'size': t['size'], 'paras': t['paras']})
    datos = {'origen': os.path.basename(origen), 'ratio': SW / SH, 'slides': slides, 'avisos': avisos}
    with open(os.path.join(dest, 'contenido.json'), 'w', encoding='utf-8') as fh:
        json.dump(datos, fh, ensure_ascii=False, indent=1)
    print(f'{len(slides)} slides, {sum(len(s["images"]) for s in slides)} imágenes, {len(avisos)} avisos -> {dest}')


if __name__ == '__main__':
    extraer(sys.argv[1], sys.argv[2])
