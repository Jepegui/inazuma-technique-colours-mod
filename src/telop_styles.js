// ---------- the banner styles of Enhanc3's Telop Maker, with the author's permission: the name drawn by the maker's own code (src/lib/telop_engine.js)
// in one of its styles. A move, keshin or totem has one in `font`, as e:<style>; e:auto is the game's style of its element.
// tools/make_telop_styles.py brings the styles of a new release.
const TELOP_DATA = /*TELOPSTYLES*/{ styles: [], textures: {}, fonts: {} };
Object.assign(PT, { 'Styles by Enhanc3': 'Estilos do Enhanc3', 'Automatic: the game\'s style of its element': 'Automático: o estilo do jogo para o elemento', 'Drawn with the app\'s own letters': 'Desenhado com letras da app' });
Object.assign(ES, { 'Styles by Enhanc3': 'Estilos de Enhanc3', 'Automatic: the game\'s style of its element': 'Automático: el estilo del juego para su elemento', 'Drawn with the app\'s own letters': 'Dibujado con letras de la app' });
const STYLE_OF = { fire: 'hissatsu_fire', wind: 'hissatsu_blue', forest: 'hissatsu_green', mountain: 'hissatsu_earth', void: 'hissatsu_void' };
// the maker's small tilde looks like a breve (ă): ã, õ and ñ take the one of its capitals
for (const [ch, base] of ['ãa', 'õo', 'ñn']) TELOP_ENGINE.GLYPH_COMPOSITES[ch] = { base, accents: [{ ...TELOP_ENGINE.GLYPH_COMPOSITES[ch.toUpperCase()].accents[0], dx: 0, dy: 16 }] };
const isStyle = id => /^e:/.test(id || '');
const telopStyle = (id, el) => TELOP_DATA.styles.find(s => s.id === (id === 'e:auto' ? STYLE_OF[el] || STYLE_OF.fire : id.slice(2)));
const styleTextures = {};   // decoded: id → { w, h, data, up }
async function styleLoad(id, el, text) {
  const fonts = TELOP_ENGINE.FONTS, letters = async n => { if (!fonts[n]) { const gz = new Blob([pngBytes(TELOP_DATA.fonts[n])]).stream().pipeThrough(new DecompressionStream('gzip'));
    fonts[n] = { data: TELOP_ENGINE.parseTTF((await fileUrl(await new Response(gz).blob())).split(',')[1]) }; } };
  await letters('pua'); if (!hasLetters('pua', text)) await letters('reggae');
  const st = telopStyle(id, el); if (!st) return;
  const json = JSON.stringify(st.parts);
  for (const [t, { src, up }] of Object.entries(TELOP_DATA.textures)) if (!styleTextures[t] && json.includes(`"${t}"`)) {
    const im = new Image(); im.src = src; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
    styleTextures[t] = { w: c.width, h: c.height, data: g.getImageData(0, 0, c.width, c.height).data, up };
  }
}
const fileUrl = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
const letterOf = (font, ch) => TELOP_ENGINE.GLYPH_COMPOSITES[ch] ? {} : TELOP_ENGINE.GLYPH_OVERLAYS[ch] || TELOP_ENGINE.FONTS[font].data.glyphs[ch];
const hasLetters = (font, text) => [...text].every(ch => ch === ' ' || letterOf(font, ch));
// the style with the name in it: on one line, or on two for the styles that have two and for the long names; null when a letter is missing
function styleFor(id, text, el) {
  const st = telopStyle(id, el), font = ['pua', 'reggae'].find(f => TELOP_ENGINE.FONTS[f] && hasLetters(f, text)); if (!st || !font) return null;
  const p = TELOP_ENGINE.migratePreset(structuredClone(st)), two = p.parts.length > 1, last = p.parts.at(-1), like = n => TELOP_DATA.styles.find(s => s.id === n).parts;
  const width = [...text].reduce((w, ch) => w + ((letterOf(font, ch) || {}).adv || 300), 0) * 0.26;   // at the size of one line
  const sp = [...text.matchAll(/ /g)].map(m => m.index), cut = sp.length && (two || width > 2300) ? sp.reduce((a, b) => Math.abs(b - text.length / 2) < Math.abs(a - text.length / 2) ? b : a) : 0;
  const at = (part, from) => ({ ...part, layout: { ...part.layout, ...Object.fromEntries(['size', 'cx', 'cy', 'maxWidth', 'dy'].map(k => [k, from.layout[k]])) } });
  if (cut) { p.parts = (two ? [p.parts[0], last] : like('keshin_fire').map(k => at(structuredClone(last), k))); p.parts[0].text = text.slice(0, cut); p.parts[1].text = text.slice(cut + 1); }
  else { p.parts = [two ? at(last, like('hissatsu_blue')[0]) : last]; p.parts[0].text = text; }
  for (const x of p.parts) x.font = font;
  return p;
}
function drawStyle(c, text, el, id) {
  const p = styleFor(id, text, el); if (!p) return drawTelop(c, text, el, fontStack('rum'), '400', 1);
  // always at full size: some effects (pixels, scan lines) do not shrink with the picture
  const r = TELOP_ENGINE.renderScaled(p, styleTextures, 1), full = document.createElement('canvas'), g = c.getContext('2d'); full.width = r.width; full.height = r.height;
  full.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(r.data), r.width, r.height), 0, 0);
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.drawImage(full, 0, 0, c.width, c.height);
}
