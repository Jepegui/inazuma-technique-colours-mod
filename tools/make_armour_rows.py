"""src/data/armour_rows.json: the body-group rows of every keshin armour, from Victory Road Deluxe's
Techniques/Hypertechniques/Spirit/Looks/armour_clothes.toml (VRFW.LookClothes, one per armour model ka……) and, since its 0.5.0,
the look.toml of each new armour (Keshin/<spirit>/was…/look.toml). Only the armours in the files given are added or replaced: the
others stay (kaev2030 is in no file any more). The app writes them again for each armour copy, with the copy's texture.
Usage: make_armour_rows.py <file.toml> [<file.toml> …]"""
import json, pathlib, sys, tomllib
src = [e for f in sys.argv[1:] for e in tomllib.load(open(f, 'rb'))['VRFW']['LookClothes']]
dst = pathlib.Path(__file__).parent.parent / 'src' / 'data' / 'armour_rows.json'
old = json.loads(dst.read_text(encoding='utf-8'))
rest, rows = old['rest'], old['rows']
for e in src:
    if 'id' not in e: continue   # the `unused` list
    out = []
    for r in e['rows']:
        assert r[1] == f"_armd/{e['id']}/{e['id']}_10.g4tx", r   # the texture is always the armour's own
        if r[3:] not in rest: rest.append(r[3:])
        out.append([r[0], r[2], rest.index(r[3:])])
    rows[e['id']] = out
dst.write_text(json.dumps({'rest': rest, 'rows': rows}, separators=(',', ':')), encoding='utf-8')
print(dst, len(rows), 'armours', dst.stat().st_size, 'bytes')
