// The idle animation of the 3D preview: `like` names an aura that has one of its own (VRFW follows it only once), and the file is
// among the spirits' files, so it goes when they do. Run: node tools/check_menu_loops.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const src = f => fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8');
const from = eval('(' + src('spirits.js').match(/const LOOP_FROM = (\{.*?\});/)[1] + ')'), keys = new Set(JSON.parse(src('data/spirits.json')).map(o => o.key));
for (const [k, v] of Object.entries(from)) assert(keys.has(k) && keys.has(v) && !from[v], `${k} -> ${v}`);
assert(/const SPIRIT_FILES = \[[^\]]*SPIRIT_LOOPS/.test(src('spirits.js')) && src('spirits.js').includes('like = "${LOOP_FROM[o.key] || o.key}"'));
console.log(Object.keys(from).length, 'borrowed idle animations ok');
