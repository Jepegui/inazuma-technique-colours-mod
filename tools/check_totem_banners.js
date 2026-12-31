// Every totem of app/pack has the name banner of its move (soccer10_01_wh?NNNNN_<totem>), which spirits.js copies under the copy's code:
// without it the move of a totem copy shows a white box. Run: node tools/check_totem_banners.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..'), pack = path.join(root, 'app', 'pack');
const files = fs.readdirSync(pack, { recursive: true }).map(f => path.basename(f));
const totems = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'spirits.json'), 'utf8')).filter(o => o.kind === 'totem');
for (const o of totems) assert(files.some(f => /^soccer10_01_wh[a-z]\d{5}_/.test(f) && f.endsWith(`_${o.code}.objbin`)), `${o.code} has no banner for its move`);
console.log(totems.length, 'totems, each with the banner of its move');
