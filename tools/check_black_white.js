// node tools/check_black_white.js: Negative Feedback, only black and white, takes the colour in its greys and whites (30/12/2026: a
// red copy stayed black and white in the game); every other move still keeps them
const fs = require('fs'), path = require('path'), assert = require('assert'), src = fs.readFileSync(path.join(__dirname, '../src/page.html'), 'utf8');
const cut = (from, to) => { const i = src.indexOf(from), j = src.indexOf(to, i); assert(i >= 0 && j > i, from); return src.slice(i, j); };
const keys = new Function('t', 'TECHS', 'TEX_GROUPS', `const WARM = [70, 330], num = x => (+x).toFixed(3), hexToHsv = () => [0, 1, 1], darkness = () => 1, colourAmount = () => 1;
  ${cut('const GREY_FX', '\n')}\n${cut('for (const t of TECHS) if (GREY_FX', '\n')}\n${cut('if (GREY_FX.has(t.obj)) Object.assign(t', '\n')}\n${cut('const colourOf =', 'const colour =')} return colourOf(t.color).join(' ');`);
const move = obj => ({ obj, color: '#ff0000', sat: 1.08, val: 1, colorize: 0.3, keepWhites: true, keepGold: true });
const techs = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/techniques.json'), 'utf8')), nf = techs.find(t => t.k === 'whk01020'), groups = { whk01020: [], whk01010: [] };
const bw = keys(move(nf.obj), techs, groups), other = keys(move('ev63010100'), techs, groups);
assert(bw.includes('colorize = 1.000') && !/keep_whites|only_/.test(bw), bw);
assert(other.includes('colorize = 0.300') && /keep_whites/.test(other) && /only_saturations/.test(other) && /only_hues/.test(other), other);
assert.deepStrictEqual(groups.whk01020.map(g => g[0]), ['black', 'white']); assert.deepStrictEqual(groups.whk01010, []);
// the black and the white parts: no piece in two lines (VRFW refuses it), the black kept unless it is given a colour
const { BLACK, greyLines } = new Function('TEX_GROUPS', 'OLD_GROUP_HUES', 'hexToHsv', 'hsvToRgb', `${cut('const moveRgb', 'const inkGradient')}${cut('const BLACK =', '// Coloured effects with black parts')}${cut('function groupsOf', 'const hueSwatch')} return { BLACK, greyLines };`)(groups, {}, h => h, (r, g, b) => [r, g, b]);
const all = BLACK[nf.obj].flatMap((x, i) => i < 3 ? x : x.flatMap(l => l[2])); assert.strictEqual(new Set(all).size, all.length); assert(all.every(x => /^\w+$/.test(x)), 'a piece name');
const red = [1, 0, 0], blue = [0, 0, 1], own = { mode: 'own', color: blue }, keep = { mode: 'orig' }, take = { mode: 'move' };
const lines = (...gs) => greyLines({ k: nf.k, obj: nf.obj, color: red, sat: 1, val: 1, groups: gs }, c => ['tint ' + c]).map(([id, keys]) => `${id}: ${keys}`);
const grad = (a, b) => `gradient = [[0.000, ${a}], [1.000, ${b}]]`, R = '1.000, 0.000, 0.000', B = '0.000, 0.000, 1.000', W = '1.000, 1.000, 1.000';
assert.deepStrictEqual(lines(), ['all: tint 1,0,0']);
assert.deepStrictEqual(lines(keep, own), ['all: tint 0,0,1']);
assert.deepStrictEqual(lines(keep, keep), []);
assert.deepStrictEqual(lines(own, take), ['main: tint 1,0,0', 'black: ' + grad(B, W), 'background: ' + grad('0.000, 0.000, 0.625', W), 'aura: ' + grad('0.000, 0.000, 0.833', W), 'ball: ' + grad(B, R)]);
assert.deepStrictEqual(lines(take, keep), ['black: ' + grad(R, W), 'background: ' + grad('0.625, 0.000, 0.000', W), 'aura: ' + grad('0.833, 0.000, 0.000', W), 'ball: ' + grad(R, W)]);
// the coloured moves with black parts (BLACK_PARTS), through generate()'s own lines: unchanged while the black is kept; given a colour, no piece in two lines
const TG = JSON.parse(fs.readFileSync(path.join(__dirname, '../src/data/texture_groups.json'), 'utf8'));
const colours = new Function('TECHS', 'TEX_GROUPS', 't', `${cut('const hexToHsv', '\nconst hsvToRgb')}\n${cut('const hsvToRgb', '\n')}\n${cut('const INK =', 'const GROUP_NAME')}\n${cut('const OLD_GROUP_HUES', 'const hueSwatch')}
  ${cut('const darkness', '\n')}\n${cut('const WARM', '\n')}\n${cut('function keptMask', 'console.assert')}\n${cut('function hueSteps', 'console.assert')}\n${cut('const colourAmount', '\n')}\n${cut('const recolourToml', 'console.assert(pieceOf')}
  const num = x => (+x).toFixed(3), stem = 'copy'; let fx = ''; ${cut('const colourOf =', "// the cut-ins' other effect objects")} return { fx, parts: BLACK_PARTS[t.obj] };`);
for (const k of ['whs01350', 'whs01360', 'whs01730', 'whd00090', 'whk00800', 'who00100', 'whs02670', 'whs03220', 'whs10090', 'whs02990', 'whk01100', 'whs02290', 'whs02300', 'whk10050', 'whd00160']) {
  const base = techs.find(t => t.k === k), n = k === 'whs01360' ? 3 : (TG[k] || []).length, extra = ['whs01360', 'whs02990', 'whk01100'].includes(k) ? [{ mode: 'own', color: '#ff0000' }] : [];   // Shadow Ray: its gold apart; these have a grey group
  const { figure, aura } = colours(techs, { ...TG }, { ...base, name: 'x', color: '#00ff00', sat: 1, val: 1, groups: [] }).parts;
  assert(!figure || base.pr.some(p => p[0] === figure), k + ': no 3D figure'); assert(!aura || base.au.some(a => a[1] === aura), k + ': no such aura');
  const make = groups => colours(techs, { ...TG }, { ...base, name: 'x', color: '#00ff00', sat: 1, val: 1, colorize: 0.3, keepWhites: true, groups });
  const hues = m => Array.from({ length: n }, () => ({ ...m })), redOwn = { mode: 'own', color: '#ff0000' };
  assert(/^all = /m.test(make([]).fx) && !/gradient/.test(make([]).fx), k + ': the black is kept unless it is given a colour');
  for (const gs of [hues({ mode: 'move' }), hues({ mode: 'orig' }), hues({ mode: 'own', color: '#0000ff' }), hues({ mode: 'move' }).map((g, i) => i ? { mode: 'orig' } : g)]) {
    const { fx, parts } = make([...gs, redOwn, ...extra]), lines = fx.split('\n').filter(l => / = [{[]/.test(l));
    const got = lines.flatMap(l => (/pieces = \[([^\]]*)\]/.exec(l) || [, `"${l.split(' ')[0]}"`])[1].split(', '));
    assert.strictEqual(new Set(got).size, got.length, k + ': a piece in two lines'); assert(!got.includes('"all"') && !got.includes('"meshes"') && !got.includes('""'), k + ': ' + got);
    assert(lines.some(l => l.startsWith(`black = { pieces = [${parts.black.map(p => `"${p}"`).join(', ')}], gradient = [[0.000, 1.000, 0.000, 0.000], `)), k + ': the black line');
    assert.strictEqual(lines.some(l => l.startsWith('grey = ')), extra.length > 0, k + ': the grey line');
  }
}
console.log('black and white: ok');
