// node tools/check_grey_groups.js: a colour group given its own colour must leave the texture as it was (28/12/2026: the
// greyish groups came out twice as colourful, the bear totem's grey turned blue)
const fs = require('fs'), path = require('path'), assert = require('assert');
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, '../src/spirits.js'), 'utf8');
const { recolourer, toLab, hexRgb, rgbHex } = new Function(src.slice(src.indexOf('const srgbLin'), src.indexOf('function recolourImage')) + '; return { recolourer, toLab, hexRgb, rgbHex };')();
const hexes = ['#30343f', '#b5af9d', '#7d646b', '#533c39', '#0f0f0f'], groups = hexes.map(h => ({ lab: toLab(...hexRgb(h)) }));   // the bear's
hexes.forEach((h, i) => {
  const fn = recolourer(groups, hexes.map((x, j) => j === i ? x : null));
  for (const p of [...hexes, '#3c414b', '#22252d', '#101114', '#2c3a3c']) {
    const got = fn(...hexRgb(p)); assert(got.every((v, k) => Math.abs(v - hexRgb(p)[k]) <= 1), `group ${h} kept its colour, but ${p} became ${rgbHex(got)}`);
  }
});
const grey = recolourer(groups.slice(0, 1), ['#808080'])(...hexRgb(hexes[0]));
assert(grey.every(v => Math.abs(v - 128) <= 1), 'a neutral grey came out as ' + rgbHex(grey));
console.log('grey groups: ok');
