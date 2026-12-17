# Transiciones del SlideLayout: Transformar en todo el deck (la línea manda), más animaciones de entrada (anim.py)
import sys, zipfile, re, shutil
from anim import timing
from layout import back, center
src, dst, firsts = sys.argv[1], sys.argv[2], {int(x) for x in sys.argv[3].split(',') if x} if len(sys.argv) > 3 else set()   # sin divisorias, vacío
import json, os
# Colores del degradado D-38 y de la superficie oscura, de 02_tokens/tokens.json (los alias «{otro-token}» se resuelven)
_TK = {t['name']: t for t in json.load(open(os.path.join(os.path.dirname(__file__), '..', '..', '02_tokens', 'tokens.json'), encoding='utf-8'))['color']['tokens']}
def _hex(name, theme='dark'):
    v = _TK[name]['value'][theme]
    return _hex(v[1:-1], theme) if v.startswith('{') else v.lstrip('#').upper()
_STOPS = [(int(p) * 1000, c.upper()) for c, p in re.findall(r'#([0-9A-Fa-f]{6}) (\d+)%', _TK['gradient']['value']['dark'])]
G1, G2, SURFACE = _STOPS[0][1], _STOPS[-1][1], _hex('surface')
GRAD = ('<a:gradFill rotWithShape="1"><a:gsLst>' + ''.join(f'<a:gs pos="{p}"><a:srgbClr val="{c}"/></a:gs>' for p, c in _STOPS)
        + '</a:gsLst><a:lin ang="2700000" scaled="0"/></a:gradFill>')
def grad(angle, *stops):
    gs = ''.join(f'<a:gs pos="{p}"><a:srgbClr val="{c}"><a:alpha val="{a}"/></a:srgbClr></a:gs>' for p, c, a in stops)
    return f'<a:gradFill rotWithShape="1"><a:gsLst>{gs}</a:gsLst><a:lin ang="{angle}" scaled="0"/></a:gradFill>'
# variación dark tech: tarjeta de cristal (3A3FE1) y su luz verde (3A3FE2)
TECH_FILLS = {'3A3FE1': grad(2700000, (0, G1, 36000), (55000, SURFACE, 72000), (100000, G2, 26000)),
              '3A3FE3': grad(2700000, (0, G1, 10000), (55000, SURFACE, 34000), (100000, G2, 8000)),   # celda discreta (muros de logos)
              '3A3FE2': grad(0, (0, 'A0D618', 0), (50000, 'A0D618', 90000), (100000, 'A0D618', 0))}
zin = zipfile.ZipFile(src); zout = zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED)
# diapositivas cuya línea de titular puede transformarse desde la anterior (las dos tienen !!line)
has_line = {int(m.group(1)) for f in zin.namelist() if (m := re.fullmatch(r'ppt/slides/slide(\d+)\.xml', f)) and 'name="!!line"' in zin.read(f).decode('utf8')}
for it in zin.infolist():
    if it.filename.endswith('/'): continue
    data = zin.read(it.filename)
    m = re.fullmatch(r'ppt/slides/slide(\d+)\.xml', it.filename)
    if m:
        n = int(m.group(1)); x = data.decode('utf8')
        # Transformar en todo el deck: la línea !!line viaja de titular a titular, la barra !!navbar se desliza de sección
        # y el número !!ghost cruza la divisoria de derecha a izquierda. Sin soporte de Transformar (PowerPoint antiguo, Keynote), se queda en Desvanecer.
        morph = n != 1   # Transformar en todo el deck; al entrar en sección, algo más largo
        tr = ('<p:transition spd="med"><p:fade/></p:transition>' if not morph else
              '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006">'
              '<mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" Requires="p159">'
              f'<p:transition xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" spd="slow" p14:dur="{1100 if n in firsts else 800}"><p159:morph option="byObject"/></p:transition>'
              '</mc:Choice><mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>')
        assert '</p:clrMapOvr>' in x and '<p:transition' not in x, it.filename
        # cuadros de icono: degradado azul-púrpura experimental (pptxgenjs no escribe degradados)
        x = re.sub(r'<a:solidFill><a:srgbClr val="3A3FE0"\s*/></a:solidFill>', GRAD, x)
        for mark, fill in TECH_FILLS.items():
            x = re.sub(rf'<a:solidFill><a:srgbClr val="{mark}"\s*/></a:solidFill>', fill, x)
        # imagen de apoyo al fondo; contenido centrado en vertical en las diapositivas de contenido (no portada, divisorias ni cierre)
        x = back(x)
        if 'name="!!navbar"' in x and n not in firsts: x, _ = center(x)
        data = x.replace('</p:clrMapOvr>', '</p:clrMapOvr>' + tr + timing(x, morph and n - 1 in has_line, section=n in firsts and n != 1), 1).encode('utf8')
    zout.writestr(it, data)
zout.close()
