"""Takes the banner styles of Enhanc3's Telop Maker (Hissatsu Texture Maker) into the app, with the author's permission.
    python tools/make_telop_styles.py "C:\\Games\\telop maker\\HissatsuTelopMaker_v3.2.0_win64"
Run it on each new release, then build.py. Writes src/lib/telop_engine.js (the maker's drawing code) and src/data/telop_styles.json (styles,
textures, letters). Needs Pillow and fontTools. Only letters that may be shared are taken: Enhanc3's own and Reggae One (SIL OFL)."""
import base64, gzip, io, json, pathlib, re, struct, sys, zlib
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from PIL import Image
here, maker = pathlib.Path(__file__).parent.parent, pathlib.Path(sys.argv[1])


def page(exe):
    """the maker's page, inside its EXE: a PyInstaller archive (at the end, an 88-byte record that says where its table of contents is)"""
    b = exe.read_bytes(); at = b.rindex(b'MEI\x0c\x0b\x0a\x0b\x0e')
    size, toc, length = struct.unpack('>III', b[at + 8:at + 20]); base = at + 88 - size; p = base + toc
    while p < base + toc + length:
        n, pos, packed, _, comp = struct.unpack('>IIIIB', b[p:p + 17])
        if b[p + 18:p + n].rstrip(b'\0').endswith(b'Maker.html'):
            d = b[base + pos:base + pos + packed]; return (zlib.decompress(d) if comp else d).decode('utf-8')
        p += n
    sys.exit('the page is not in ' + exe.name)


html = page(maker / 'HissatsuTelopMaker.exe')
def between(a, b): i = html.index(a); return html[i:html.index(b, i)]
def table(name): return json.JSONDecoder().raw_decode(html, html.index(f'const {name}=') + len(name) + 7)[0]


# the drawing code: its engine, glyph tables, font reader and the update of old styles, closed in a function of its own
engine = '\n'.join([
    '// The drawing code of Hissatsu Texture Maker (Telop Maker), (c) 2026 Enhanc3, used with the author\'s permission.',
    '// Made by tools/make_telop_styles.py: do not edit.',
    'const TELOP_ENGINE = (() => {', 'const window = {}, module = { exports: {} }, FONTS = {};',
    *(f'const {n}={json.dumps(table(n), separators=(",", ":"))};' for n in ('GLYPH_OVERLAYS', 'GLYPH_COMPOSITES')),
    between('/* Hissatsu Telop engine', '</script>').strip(), between('const PRESET_SCHEMA=', 'function texPreviewUrl('), between('function parseTTF(', 'let puaCssFont'),
    'return { ...module.exports, FONTS, GLYPH_OVERLAYS, GLYPH_COMPOSITES, parseTTF, migratePreset };', '})();', ''])

# the styles: every one the maker lists, but the level-up numbers, the tests, the blank ones and the ones that join words of two styles side by side
SKIP = re.compile(r'levelup|_lv|debug|blank|shoot_command_07')
textures, used, styles = {**table('TEX_DATA'), **table('MASK_DATA')}, {}, []
upscaled = set(re.findall(r"'([^']+)'", between('const UPSCALED_TEX=', ';')))


def ids(o):
    if isinstance(o, dict):
        if isinstance(o.get('id'), str): yield o['id']
        if isinstance(o.get('tex'), str): yield o['tex']
        for v in o.values(): yield from ids(v)
    elif isinstance(o, list):
        for v in o: yield from ids(v)


def webp(url):
    im = Image.open(io.BytesIO(base64.b64decode(url.split(',')[1]))); out = io.BytesIO()
    (im.convert('RGBA') if 'A' in im.getbands() or 'transparency' in im.info else im.convert('RGB')).save(out, 'WEBP', quality=88, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(out.getvalue()).decode()


for f in json.loads((maker / 'assets/presets/index.json').read_text(encoding='utf-8'))['files']:
    if SKIP.search(f): continue
    p = json.loads((maker / 'assets/presets' / f).read_text(encoding='utf-8'))
    if 'Composite' in p.get('group', ''): continue
    own = {**textures, **p.pop('customTextures', {}), **p.pop('embeddedTextures', {})}
    for part in p['parts']: part['font'] = 'pua'   # the others' licences are not known
    for i in set(ids(p['parts'])) & own.keys():
        if i not in used: used[i] = {'src': webp(own[i]), 'up': 4 if i in upscaled else 1}
    keep = {k: v for k, v in p.items() if k not in ('format', 'source', 'exportedWith', 'migratedFrom', 'styleIcon', 'variantOf', 'font', 'id')}
    styles.append({'id': re.sub(r'^\d+_', '', pathlib.Path(f).stem), **keep})


def letters(name):
    """a font as the maker's reader takes it: whole outlines (it reads one piece of a composed letter) and no layout tables"""
    font = TTFont(maker / 'assets/fonts' / name); shapes = font.getGlyphSet(); glyf = font['glyf']
    for g in font.getGlyphOrder():
        if glyf[g].isComposite():
            rec = DecomposingRecordingPen(shapes); shapes[g].draw(rec); pen = TTGlyphPen(None); rec.replay(pen); glyf[g] = pen.glyph()
    for t in ('GSUB', 'GPOS', 'GDEF', 'DSIG', 'fpgm', 'prep', 'cvt ', 'gasp', 'vhea', 'vmtx', 'VORG', 'BASE'):
        if t in font: del font[t]
    out = io.BytesIO(); font.save(out); return base64.b64encode(gzip.compress(out.getvalue(), 9, mtime=0)).decode()


data = {'styles': styles, 'textures': used, 'fonts': {'pua': letters('InazumaTelopsHQ_PUA.ttf'), 'reggae': letters('ReggaeOne-Regular.ttf')}}
(here / 'src/lib/telop_engine.js').write_text(engine, encoding='utf-8', newline='\n')
(here / 'src/data/telop_styles.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8', newline='\n')
print(len(styles), 'styles;', {k: len(json.dumps(v)) // 1024 for k, v in data.items()}, 'KB; engine', len(engine) // 1024, 'KB')
