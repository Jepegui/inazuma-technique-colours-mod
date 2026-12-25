// self-check: the name goes into every style of the Telop Maker, on one or two lines, in letters that have it. node tools/check_telop_styles.js
const fs = require('fs'), zlib = require('zlib'), assert = require('assert'), read = f => fs.readFileSync(__dirname + '/../src/' + f, 'utf8');
const S = new Function('const PT = {}, ES = {};' + read('lib/telop_engine.js') + read('telop_styles.js').replace(/\/\*TELOPSTYLES\*\/\{.*\}/, () => read('data/telop_styles.json')) + ';return { TELOP_DATA, TELOP_ENGINE, styleFor, telopStyle };')();
for (const [n, b] of Object.entries(S.TELOP_DATA.fonts)) S.TELOP_ENGINE.FONTS[n] = { data: S.TELOP_ENGINE.parseTTF(zlib.gunzipSync(Buffer.from(b, 'base64')).toString('base64')) };
const lines = (id, t, el) => S.styleFor(id, t, el).parts.map(p => p.text);
for (const s of S.TELOP_DATA.styles) for (const t of ['Dragão', 'Golden Tiger', 'Emperor Penguin No. 7 Blue Storm']) assert.strictEqual(lines('e:' + s.id, t).join(' '), t);
assert.deepStrictEqual(lines('e:hissatsu_fire', 'Golden Tiger'), ['Golden Tiger']);
assert.deepStrictEqual(lines('e:keshin_fire', 'Golden Tiger'), ['Golden', 'Tiger']);
assert.deepStrictEqual(lines('e:hissatsu_fire', 'Emperor Penguin No. 7 Blue Storm'), ['Emperor Penguin', 'No. 7 Blue Storm']);
assert.deepStrictEqual(['fire', 'wind', 'forest', 'mountain', 'void'].map(e => S.telopStyle('e:auto', e).name.split(' ')[0]), ['Fire', 'Wind', 'Forest', 'Mountain', 'Void']);
assert.deepStrictEqual(['Ação Über Señal Été', '炎の竜', '한국'].map(t => (S.styleFor('e:auto', t, 'fire') || { parts: [{}] }).parts[0].font), ['pua', 'reggae', undefined]);
assert.deepStrictEqual([...'ãõñ'].map(c => S.TELOP_ENGINE.GLYPH_COMPOSITES[c].accents[0].pts.length), [...'ÃÕÑ'].map(c => S.TELOP_ENGINE.GLYPH_COMPOSITES[c].accents[0].pts.length));   // a tilde, not a breve
assert.strictEqual(S.styleFor('e:gone', 'A', 'fire'), null);                    // a style a later version of the app no longer has: the app's own letters
console.log(S.TELOP_DATA.styles.length, 'telop styles ok');
