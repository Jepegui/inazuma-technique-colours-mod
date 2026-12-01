"""src/data/armour_rows.json: the body-group rows of every keshin armour, from Victory Road Deluxe's
Techniques/Hypertechniques/Spirit/Looks/armour_clothes.toml (VRFW.LookClothes, one per armour model ka……).
The app writes them again for each armour copy, with the copy's texture. Usage: make_armour_rows.py <armour_clothes.toml>"""
import json, pathlib, sys, tomllib
src = tomllib.load(open(sys.argv[1], 'rb'))['VRFW']['LookClothes']
rest, rows = [], {}
for e in src:
    if 'id' not in e: continue   # the `unused` list
    out = []
    for r in e['rows']:
        assert r[1] == f"_armd/{e['id']}/{e['id']}_10.g4tx", r   # the texture is always the armour's own
        if r[3:] not in rest: rest.append(r[3:])
        out.append([r[0], r[2], rest.index(r[3:])])
    rows[e['id']] = out
dst = pathlib.Path(__file__).parent.parent / 'src' / 'data' / 'armour_rows.json'
dst.write_text(json.dumps({'rest': rest, 'rows': rows}, separators=(',', ':')), encoding='utf-8')
print(dst, len(rows), 'armours', dst.stat().st_size, 'bytes')
