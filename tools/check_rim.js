// self-check (05/12/2026): a keshin copy's light ramp (<name>rim) takes the picture's change.
// node tools/check_rim.js <pack>/k000720_Plasma_Shadow_AT/dx11/chr/_keshin/k000720/k000720.g4tx
const fs = require('fs'), vm = require('vm'), ctx = vm.createContext({ console, Math, Map, Set, Uint8Array, Uint8ClampedArray, Int32Array, Number, Array, Infinity, Error });
vm.runInContext(fs.readFileSync(__dirname + '/../src/lib/codec.js', 'utf8') + ';this.G4TX = G4TX;', ctx);
const src = fs.readFileSync(__dirname + '/../src/spirits.js', 'utf8');   // the colour helpers: from srgbLin to the outline code
vm.runInContext(src.slice(src.indexOf('const srgbLin'), src.indexOf('function outlineSlots')) + ';this.T = { colourGroups, alignTargets, recolourer, recolourMains, texSmall, mainEnts };', ctx);
const { G4TX, T } = ctx, d = new Uint8Array(fs.readFileSync(process.argv[2]));
const mains = T.mainEnts(G4TX.parse(d).ents), groups = T.colourGroups(T.texSmall(d, mains, 512), 3);
const fn = T.recolourer(groups, T.alignTargets(groups, ['#9d520b', '#f2b345', '#feb381'], ['#000000', '#ff3e39', '#fe616a']));
const rim = G4TX.parse(d).ents.find(e => e.name.endsWith('_10rim')), px = o => [d[o + 2], d[o + 1], d[o]].join();
const top = rim.off + 0x80, bot = top + 63 * 64 * 4, before = [px(top), px(bot)];
T.recolourMains(d, mains, fn);
console.assert(px(top) !== before[0] && px(bot) !== before[1], 'rim ramp not recoloured');
console.log('rim', before, '->', [px(top), px(bot)]);
