"""Comprueba que un .pptx cumple las reglas planas de slides del sistema WEMASS (D-38 a D-40).
Uso:  python scripts/comprobar-pptx.py presentacion.pptx [--arreglar salida.pptx]
Detecta: sombras y brillos (también heredados del tema: líneas, conectores y formas creadas con python-pptx y similares),
esquinas redondeadas y elipses/círculos usados como viñeta o punto. --arreglar quita las sombras y los brillos
(`<a:effectLst/>` en cada forma); las esquinas redondeadas hay que corregirlas a mano. Código de salida 1 si hay problemas."""
import re, sys, zipfile

SHAPE = re.compile(r'<p:(sp|cxnSp|pic)\b.*?</p:\1>', re.S)


def problemas(xml):
    out = []
    for m in SHAPE.finditer(xml):
        s = m.group(0)
        nombre = (re.search(r'<p:cNvPr[^>]*name="([^"]*)"', s) or [None, '?'])[1]
        sp = re.search(r'<p:spPr\b.*?</p:spPr>|<p:spPr\b[^>]*/>', s, re.S)
        sp = sp.group(0) if sp else ''
        if re.search(r'<a:(outerShdw|innerShdw|prstShdw|glow|softEdge)\b', sp):
            out.append((nombre, 'sombra o brillo explícito'))
        elif '<a:effectLst' not in sp:
            ref = re.search(r'<a:effectRef idx="(\d+)"', s)     # sin <a:effectLst/> la forma hereda el efecto del tema
            if ref and ref.group(1) != '0':
                out.append((nombre, f'hereda el efecto del tema (effectRef {ref.group(1)}): suele ser una sombra'))
        if re.search(r'prst="(roundRect|round1Rect|round2SameRect|round2DiagRect|snipRoundRect)"', sp):
            out.append((nombre, 'esquinas redondeadas'))
        if re.search(r'prst="ellipse"', sp) and not re.search(r'name="[^"]*(logo|icon|arte|circ)', nombre, re.I):
            out.append((nombre, 'elipse: puntos y viñetas son cuadrados (si es arte circular de terceros, nómbralo «circ…»)'))
    return out


def arreglar(xml):
    def f(m):
        s = m.group(0)
        sp = re.search(r'<p:spPr\b.*?</p:spPr>|<p:spPr\b[^>]*/>', s, re.S)
        if not sp or '<a:effectLst' in sp.group(0) and not re.search(r'<a:(outerShdw|innerShdw|prstShdw|glow|softEdge)', sp.group(0)):
            return s
        t = sp.group(0)
        t = re.sub(r'<a:effectLst>.*?</a:effectLst>|<a:effectLst/>', '', t, flags=re.S)
        t = t.replace('</p:spPr>', '<a:effectLst/></p:spPr>') if t.endswith('</p:spPr>') else t.replace('<p:spPr', '<p:spPr', 1)
        return s.replace(sp.group(0), t)
    return SHAPE.sub(f, xml)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = sys.argv[1]; dst = sys.argv[sys.argv.index('--arreglar') + 1] if '--arreglar' in sys.argv else None
    z = zipfile.ZipFile(src); total = 0; salida = zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) if dst else None
    for n in z.namelist():
        d = z.read(n)
        if re.match(r'ppt/(slides|slideLayouts|slideMasters)/[^/]+\.xml$', n):
            x = d.decode('utf-8'); ps = problemas(x)
            for nombre, msg in ps:
                print(f'{n}: «{nombre}» {msg}')
            total += len(ps)
            if dst:
                d = arreglar(x).encode('utf-8')
        if salida: salida.writestr(n, d)
    print(f'{total} problemas' if total else 'Sin problemas de sombras ni esquinas redondeadas.')
    if dst: print(f'Guardado sin sombras en {dst} (revisa las esquinas redondeadas a mano).')
    sys.exit(1 if total else 0)


if __name__ == '__main__':
    main()
