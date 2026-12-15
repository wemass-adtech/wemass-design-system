"""Sincroniza la copia del sistema de diseño de una plataforma (su carpeta ds/) con este repo.
Uso:  python scripts/sincronizar-plataforma.py <carpeta-ds-de-la-plataforma> [--perfil helper] [--aplicar] [--todo]
- Sin --aplicar solo informa de qué archivos difieren (no escribe nada).
- Por defecto solo actualiza los archivos que la plataforma ya tiene; --todo copia el conjunto completo.
- --perfil helper: CreativeHelper (quita las url(...ttf) de tokens.css y el @import de wemass.css, ver su AGENTS.md).
- Escribe <ds>/VERSION-DS.txt con la versión del sistema (la primera de CHANGELOG.md)."""
import argparse, os, re, shutil, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONJUNTO = ['02_tokens/tokens.css', '05_ui/wemass.css', '05_ui/wemass-theme.js', '05_ui/wemass-motion.js',
            '05_ui/wemass-facet.js', '05_ui/wemass-pivot.js', '05_ui/iconos-lucide/icons.css',
            '03_logos/svg', '03_iconos-marca/svg', '04_tipografias']


def leer(p, binario=False):
    return open(p, 'rb' if binario else 'r', **({} if binario else {'encoding': 'utf-8', 'newline': ''})).read()


def transformar(ruta, datos, perfil):
    if perfil != 'helper':
        return datos
    if ruta == '02_tokens/tokens.css':
        return re.sub(r',\s*url\([^)]*\.ttf\)\s*format\("truetype"\)', '', datos)
    if ruta == '05_ui/wemass.css':
        return re.sub(r'^@import[^\n]*\n', '', datos, count=1)
    return datos


def archivos(rel):
    base = os.path.join(RAIZ, rel)
    if os.path.isfile(base):
        yield rel
    elif os.path.isdir(base):
        for d, _, fs in os.walk(base):
            for f in fs:
                yield os.path.relpath(os.path.join(d, f), RAIZ).replace('\\', '/')


def main():
    a = argparse.ArgumentParser()
    a.add_argument('destino'); a.add_argument('--perfil', choices=['helper']); a.add_argument('--aplicar', action='store_true'); a.add_argument('--todo', action='store_true')
    o = a.parse_args()
    version = re.search(r'^## (\S+) — (\S+)', leer(os.path.join(RAIZ, 'CHANGELOG.md')), re.M).groups()
    cambios = nuevos = 0
    for rel in (f for c in CONJUNTO for f in archivos(c)):
        if rel.startswith('04_tipografias') and rel.endswith('.ttf') and o.perfil == 'helper':
            continue  # Helper solo empaqueta woff2
        dst = os.path.join(o.destino, rel)
        if not os.path.exists(dst) and not o.todo:
            continue
        nuevo = rel.endswith(('.css', '.js')) and transformar(rel, leer(os.path.join(RAIZ, rel)), o.perfil)
        origen = nuevo.encode('utf-8') if nuevo else leer(os.path.join(RAIZ, rel), True)
        if os.path.exists(dst) and leer(dst, True) == origen:
            continue
        cambios += 1; nuevos += not os.path.exists(dst)
        print(('+ ' if not os.path.exists(dst) else '~ ') + rel)
        if o.aplicar:
            os.makedirs(os.path.dirname(dst), exist_ok=True); open(dst, 'wb').write(origen)
    if o.aplicar:
        open(os.path.join(o.destino, 'VERSION-DS.txt'), 'w', encoding='utf-8').write(f'Sistema de diseño WEMASS {version[0]} ({version[1]})\n')
    print(f'Sistema {version[0]}: {cambios} archivos {"actualizados" if o.aplicar else "distintos"} ({nuevos} nuevos).' + ('' if o.aplicar else ' Usa --aplicar para escribirlos.'))


if __name__ == '__main__':
    sys.exit(main())
