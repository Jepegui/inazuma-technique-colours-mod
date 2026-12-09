"""Draws the Technique Colours shop icons (our own pictures): the four technique books (shot red, dribble blue,
block green, catch yellow, a paint palette on the cover) and the tab icon (a palette cut out of a disc, lit and off,
in the game's tab icon format: 144x96, disc ~86 px at the middle). Writes src/images/*.png."""
import pathlib
from PIL import Image, ImageDraw
out = pathlib.Path(__file__).parent.parent / 'src' / 'images'
S = 4  # supersampling

def palette(d, cx, cy, r, fill, dots, hole_fill):
    # a palette: a round blob with a notch, a thumb hole and four paint dots
    d.ellipse([cx - r, cy - r * 0.82, cx + r, cy + r * 0.82], fill=fill)
    d.ellipse([cx + r * 0.25, cy + r * 0.25, cx + r * 1.05, cy + r * 1.05], fill=hole_fill)       # the notch
    d.ellipse([cx + r * 0.18, cy + r * 0.05, cx + r * 0.48, cy + r * 0.35], fill=hole_fill)       # thumb hole
    for (dx, dy), c in zip([(-0.5, -0.35), (-0.05, -0.5), (0.42, -0.32), (-0.55, 0.18)], dots):
        rr = r * 0.17; d.ellipse([cx + dx * r - rr, cy + dy * r - rr, cx + dx * r + rr, cy + dy * r + rr], fill=c)

def book(colour, dark, name):
    W = 256 * S; im = Image.new('RGBA', (W, W), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    x0, y0, x1, y1 = 40 * S, 22 * S, 220 * S, 236 * S
    d.rounded_rectangle([x0 + 14 * S, y0 + 10 * S, x1 + 8 * S, y1 + 6 * S], 14 * S, fill=(245, 240, 225, 255), outline=(120, 110, 95, 255), width=3 * S)  # pages
    d.rounded_rectangle([x0, y0, x1, y1], 16 * S, fill=colour + (255,), outline=dark + (255,), width=5 * S)                                   # cover
    d.rounded_rectangle([x0, y0, x0 + 30 * S, y1], 12 * S, fill=dark + (255,))                                                                # spine
    for k in (0.18, 0.82): d.line([x0 + 4 * S, y0 + (y1 - y0) * k, x0 + 26 * S, y0 + (y1 - y0) * k], fill=(255, 230, 150, 255), width=5 * S)
    palette(d, (x0 + x1) / 2 + 14 * S, (y0 + y1) / 2, 62 * S, (255, 255, 255, 255),
            [(232, 69, 60, 255), (60, 143, 232, 255), (60, 182, 74, 255), (242, 183, 5, 255)], colour + (255,))
    im.resize((256, 256), Image.LANCZOS).save(out / f'{name}.png')

def tab(lit, name):
    W, H = 144 * S, 96 * S; im = Image.new('LA', (W, H), (0, 0)); d = ImageDraw.Draw(im)
    disc = (255, 255) if lit else (0, 102)
    d.ellipse([29 * S, 5 * S, 115 * S, 91 * S], fill=disc)
    palette(d, 72 * S, 48 * S, 30 * S, (0, 0), [disc] * 4, disc)
    im.resize((144, 96), Image.LANCZOS).save(out / f'{name}.png')

out.mkdir(exist_ok=True)
for n, c, k in [('book_shoot', (226, 62, 52), (150, 30, 25)), ('book_dribble', (52, 130, 226), (25, 70, 150)),
                ('book_block', (52, 172, 70), (25, 105, 40)), ('book_catch', (240, 178, 20), (165, 110, 10))]: book(c, k, n)
tab(True, 'tab'); tab(False, 'tab_off')
print(sorted(p.name for p in out.glob('*.png')))
