# Movimiento con intención (inspirado en Metro): todo arranca solo al entrar en la diapositiva.
#   antetítulo (fundido) -> titular (barrido desde la izquierda) -> su línea verde (barrido) -> entradilla (sube)
#   -> contenido en ola de izquierda a derecha (sube y aparece; cada columna un poco después que la anterior)
#   imágenes: solo fundido. Nada dura más que la entrada: si algo sigue en marcha, el clic lo termina en vez de pasar
# Lee el nombre de cada forma, que pone build.js: static, mask, kb-img, kb-frame, !!ghost, !!line, !!navbar, anim-eyebrow,
# anim-title, anim-title-l, anim-lead; el resto es contenido. Los !! los empareja Transformar entre diapositivas.
import re

EMU = 914400
W_IN, M_IN = 13.333, 0.611

def shapes(x):
    out = []
    for m in re.finditer(r'<p:(sp|pic|cxnSp)>.*?</p:\1>', x, re.S):
        t = m.group(0)
        c = re.search(r'<p:cNvPr id="(\d+)" name="([^"]*)"', t)
        o = re.search(r'<a:off x="(-?\d+)" y="(-?\d+)"', t)
        if c and o:
            out.append((int(c.group(1)), c.group(2), int(o.group(1)) / EMU, int(o.group(2)) / EMU, len(re.findall(r'<a:p>', t))))
    return out

class T:
    def __init__(self): self.n = 4; self.parts = []
    def id(self): self.n += 1; return self.n
    def tgt(self, sp, para=None):
        if para is None: return f'<p:tgtEl><p:spTgt spid="{sp}"/></p:tgtEl>'
        return f'<p:tgtEl><p:spTgt spid="{sp}"><p:txEl><p:pRg st="{para}" end="{para}"/></p:txEl></p:spTgt></p:tgtEl>'
    def show(self, sp, para=None):
        return (f'<p:set><p:cBhvr><p:cTn id="{self.id()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>{self.tgt(sp, para)}'
                '<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>')
    def wrap(self, sp, delay, preset, sub, cls, body, by_word=0):
        node = 'afterEffect' if not self.parts else 'withEffect'
        it = f'<p:iterate type="wd"><p:tmAbs val="{by_word}"/></p:iterate>' if by_word else ''
        self.parts.append(f'<p:par><p:cTn id="{self.id()}" presetID="{preset}" presetClass="{cls}" presetSubtype="{sub}" fill="hold" nodeType="{node}">'
                          f'<p:stCondLst><p:cond delay="{int(delay)}"/></p:stCondLst>{it}<p:childTnLst>{body}</p:childTnLst></p:cTn></p:par>')
    def fade(self, sp, delay, dur=400):
        self.wrap(sp, delay, 10, 0, 'entr', self.show(sp) +
                  f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{self.id()}" dur="{dur}"/>{self.tgt(sp)}</p:cBhvr></p:animEffect>')
    def wipe(self, sp, delay, dur=500, side='left', para=None):
        # left: barrido desde la izquierda (subtipo 8). up: se descubre de abajo arriba, «Desde abajo» en PowerPoint,
        # que escribe subtipo 4 con filter wipe(down) (comprobado generándolo en PowerPoint). para: solo ese párrafo.
        sub, flt = {'left': (8, 'left'), 'up': (4, 'down')}[side]
        self.wrap(sp, delay, 22, sub, 'entr', self.show(sp, para) +
                  f'<p:animEffect transition="in" filter="wipe({flt})"><p:cBhvr><p:cTn id="{self.id()}" dur="{dur}" decel="100000"/>{self.tgt(sp, para)}</p:cBhvr></p:animEffect>')
    def ascend(self, sp, delay, dur=450, by_word=0):
        # Ascender (preset 42): fundido + sube un 2 % del alto, con frenada al final
        self.wrap(sp, delay, 42, 0, 'entr', by_word=by_word, body=self.show(sp) +
                  f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{self.id()}" dur="{dur}"/>{self.tgt(sp)}</p:cBhvr></p:animEffect>'
                  f'<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="{self.id()}" dur="{dur}" decel="100000"/>{self.tgt(sp)}'
                  '<p:attrNameLst><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst>'
                  '<p:tav tm="0"><p:val><p:strVal val="#ppt_y+.02"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="#ppt_y"/></p:val></p:tav></p:tavLst></p:anim>')
    def xml(self):
        if not self.parts: return ''
        return ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
                '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
                '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'
                '<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
                + ''.join(self.parts) +
                '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn>'
                '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
                '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
                '</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>')

LINE_GAP = 150  # ms entre líneas de un titular de varias líneas

def timing(x, morph=False, section=False):
    """Fundamento: la línea manda. Llega primero (barrido de 250 ms desde la izquierda, o ya transformada desde la
    diapositiva anterior), el titular emerge de ella de abajo arriba, luego antetítulo y entradilla, un silencio de
    300 ms y la ola corta de contenido. Titular de varias líneas (anim-title-l): cada línea emerge tras la de debajo.
    section: titular de divisoria, más grande, emerge más despacio. Todo arranca con el clic que trae la diapositiva."""
    sh = shapes(x)
    t = T()
    roles = ('static', 'mask', 'kb-img', 'kb-frame', '!!ghost', '!!line', '!!navbar', '!!side')
    content = [s for s in sh if s[1] not in roles and not s[1].startswith(('anim-', '!!ghost'))]
    tdur = 500 if section else 350
    title_end = 120 + tdur
    for sp, name, _x, _y, paras in sh:
        if name == 'anim-title-l': title_end = max(title_end, 120 + (paras - 1) * LINE_GAP + tdur)
    lead_at, t0 = title_end, title_end + 300
    for sp, name, _x, _y, paras in sh:
        if name == 'kb-img': t.fade(sp, 0, 600)
        elif name == 'kb-frame': t.fade(sp, 0, 600)
        elif name == '!!line' and not morph: t.wipe(sp, 0, 250)
        elif name == 'anim-title': t.wipe(sp, 120, tdur, 'up')
        elif name == 'anim-title-l':
            for k in range(paras):   # la de abajo primero
                t.wipe(sp, 120 + k * LINE_GAP, tdur, 'up', para=paras - 1 - k)
        elif name == 'anim-eyebrow': t.fade(sp, title_end - 100, 300)
        elif name == 'anim-lead': t.ascend(sp, lead_at)
    if content:
        ys = [s[3] for s in content]; y0, y1 = min(ys), max(ys)
        for sp, name, x_, y_, _ in content:
            fx = min(max((x_ - M_IN) / (W_IN - 2 * M_IN), 0), 1)
            fy = (y_ - y0) / (y1 - y0) if y1 > y0 else 0
            t.ascend(sp, t0 + 300 * fx + 100 * fy, 400)
    return t.xml()

if __name__ == '__main__':
    # autocomprobación: un titular, una imagen y dos columnas de contenido
    demo = ''.join(f'<p:sp><p:nvSpPr><p:cNvPr id="{i}" name="{n}"/></p:nvSpPr><p:spPr><a:xfrm><a:off x="{int(x*EMU)}" y="{int(y*EMU)}"/></a:xfrm></p:spPr></p:sp>'
                   for i, n, x, y in [(2, 'static', 0.6, 0.2), (3, 'anim-title', 0.6, 1), (4, '!!line', 0, 1.8), (5, 'kb-img', 8, 2), (6, 'c', 0.6, 3), (7, 'c', 5, 3), (8, '!!navbar', 5, 7)])
    out = timing(demo)
    assert 'wipe(left)' in out and 'wipe(left)' not in timing(demo, morph=True)
    assert 'spid="2"' not in out and out.count('presetID="42"') == 2 and 'animScale' not in out and out.count('nodeType="afterEffect"') == 1
    ids = re.findall(r'cTn id="(\d+)"', out); assert len(ids) == len(set(ids))
    multi = '<p:sp><p:nvSpPr><p:cNvPr id="9" name="anim-title-l"/></p:nvSpPr><a:off x="0" y="0"/><a:p></a:p><a:p></a:p><a:p></a:p></p:sp>'
    o2 = timing(multi)
    assert o2.index('st="2"') < o2.index('st="1"') < o2.index('st="0"') and 'spid="8"' not in out
    assert 'filter="wipe(down)" ' not in o2 and o2.count('filter="wipe(down)"') == 3 and 'wipe(up)' not in o2
    print('ok')
