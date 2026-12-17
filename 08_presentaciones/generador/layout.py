# Ajustes de maquetación sobre el XML de cada diapositiva, antes de las animaciones:
# - back(): la imagen de apoyo y su fundido (kb-img, mask) pasan al fondo de la pila, debajo del marco y del texto.
# - center(): en las diapositivas de contenido, el bloque de contenido se centra en vertical entre el titular
#   (o su entradilla) y el pie, para que no se acumule arriba. Las notas pegadas al pie se quedan donde están.
import re

EMU = 914400
FOOT_Y = 994 / 144
GAP = 0.3            # aire mínimo bajo el titular y sobre el pie
ROLES = ('static', 'mask', 'kb-img', 'kb-frame', '!!ghost', '!!line', '!!navbar')
TITLE = ('anim-title', 'anim-title-l', 'anim-eyebrow', 'anim-lead', '!!line')
SHAPE = re.compile(r'<p:(sp|pic|cxnSp)>.*?</p:\1>', re.S)

def _info(t):
    c = re.search(r'<p:cNvPr id="\d+" name="([^"]*)"', t)
    o = re.search(r'<a:off x="(-?\d+)" y="(-?\d+)"/>\s*<a:ext cx="(\d+)" cy="(\d+)"', t)   # pptxgenjs deja espacios en las imágenes
    if not (c and o): return None
    return c.group(1), int(o.group(2)) / EMU, int(o.group(4)) / EMU

def back(x):
    moved = [m.group(0) for m in SHAPE.finditer(x) if (i := _info(m.group(0))) and i[0] in ('kb-img', 'mask')]
    if not moved: return x
    for t in moved: x = x.replace(t, '', 1)
    i = x.index('</p:grpSpPr>') + len('</p:grpSpPr>')   # primer hijo del árbol de formas = el más profundo
    return x[:i] + ''.join(moved) + x[i:]

def center(x):
    if 'name="!!side"' in x: return x, 0   # titular a la izquierda: el contenido ya va colocado
    shapes = [(m.group(0), _info(m.group(0))) for m in SHAPE.finditer(x)]
    shapes = [(t, i) for t, i in shapes if i]
    title = [i for _, i in shapes if i[0] in TITLE]
    content = [(t, i) for t, i in shapes if i[0] not in ROLES and not i[0].startswith(('anim-', '!!ghost'))]
    if not title or not content: return x, 0
    # nota al pie: texto bajo (<0,45″) que empieza a partir de 6,2″; no se mueve y marca el límite inferior
    foot = [(t, i) for t, i in content if i[1] >= 6.2 and i[2] <= 0.45]
    body = [(t, i) for t, i in content if (t, i) not in foot]
    if not body: return x, 0
    top = max(i[1] + i[2] for i in title) + GAP
    bottom = min([i[1] for _, i in foot] + [FOOT_Y]) - GAP
    y0, y1 = min(i[1] for _, i in body), max(i[1] + i[2] for _, i in body)
    shift = top + (bottom - top - (y1 - y0)) / 2 - y0
    if shift < 0.05: return x, 0
    for t, _ in body:
        moved = re.sub(r'(<a:off x="-?\d+" y=")(-?\d+)', lambda m: m.group(1) + str(int(m.group(2)) + round(shift * EMU)), t, count=1)
        x = x.replace(t, moved, 1)
    return x, shift

if __name__ == '__main__':
    sp = lambda n, y, h, i: f'<p:sp><p:nvSpPr><p:cNvPr id="{i}" name="{n}"/></p:nvSpPr><a:off x="0" y="{int(y*EMU)}"/>  <a:ext cx="100" cy="{int(h*EMU)}"/></p:sp>'
    demo = '<p:grpSpPr></p:grpSpPr>' + sp('!!line', 1.6, 0, 2) + sp('anim-lead', 1.75, 0.3, 3) + sp('c', 2.35, 1.0, 4) + sp('c', 6.5, 0.22, 5) + sp('kb-img', 0, 7.5, 6)
    out, shift = center(back(demo))
    assert out.index('name="kb-img"') < out.index('name="!!line"')                      # imagen al fondo
    assert abs(shift - ((2.35 + (6.2 - 2.35 - 1.0) / 2) - 2.35)) < 1e-6                 # centrado hasta la nota al pie
    assert f'y="{int(6.5*EMU)}"' in out                                                  # la nota al pie no se mueve
    print('ok')
