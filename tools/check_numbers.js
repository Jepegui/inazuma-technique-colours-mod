// self-check of src/lib/numbers.js (the same file in Custom Kits) with the clashes of a player's loader.log of 26/12/2026. node tools/check_numbers.js
const fs = require('fs'), vm = require('vm'), assert = require('assert'), ctx = vm.createContext({ TextEncoder, console });
vm.runInContext(fs.readFileSync(__dirname + '/../src/lib/numbers.js', 'utf8') + ';this.T = { itemNumber, freeItem, clashPins, GAME_NUMBERS };', ctx);
const { itemNumber, freeItem, clashPins, GAME_NUMBERS } = ctx.T;
const pins = [8068, 8043, 8047, 8125, 8080, 7653, 5632, 7702, 8168, 7994, 8023, 1379, 7681];   // VictoryRoadDeluxe's, on the way of these keys
const taken = new Set([...GAME_NUMBERS, ...pins]);
for (const [key, n] of [['CustomKits.kit_r1ce_3', 6377], ['DefenderRecolors.DefenderRecolors.tc_gc9x_5#catalog', 6377], ['ApoTechniquePack.ApoTechniquePack.tc_hav8_13#catalog', 2178],
  ['ApoTechniquePack.ApoTechniquePack.tc_hav8_3#catalog', 7497], ['TornadoDelTartaroES.TornadoDelTartaroES.tc_e80l_22#catalog', 7497], ['ApoTechniquePack.ApoTechniquePack.tc_hav8_32#catalog', 3681],
  ['TechniqueColours.TechniqueColours.tc_wb13_1#catalog', 3681], ['ShadowsOfOrionEN.wko_rqtl_k605252#catalog', 4857], ['TornadoDelTartaroES.TornadoDelTartaroES.tc_e80l_7#catalog', 4857]]) assert.strictEqual(itemNumber(key, taken), n, key);
// the kit that was missing: with DefenderRecolors in the game its name is passed over, without it the name is kept
const game = 'id = "VictoryRoadDeluxe"\n' + pins.map((n, i) => `"VictoryRoadDeluxe.x${i}" = ${n}\n`).join(''), kit = n => `CustomKits.kit_r1ce_${n}`;
assert.strictEqual(freeItem(game, [], 3, kit), 3);
assert.strictEqual(freeItem(game + 'id = "DefenderRecolors"\r\n# TECHCOLOURS {"uid":"gc9x","block":1,"techs":[{"n":5,"id":"tc_gc9x_5"}]}\r\n', [], 3, kit), 4);
assert.strictEqual(freeItem(game, [['DefenderRecolors', { techs: [{ n: 5, id: 'tc_gc9x_5' }] }]], 3, kit), 4);   // the same, open in the app
assert.strictEqual(freeItem(game + 'id = "Other"\n"Other.a" = 6377\n', [], 3, kit), 4);                          // or another mod's pin
// a crest already made on the number of an official move with no pin (loader.log of 30/12/2026, VRFW 0.6.0: both 1044) gets a pin; the others none
const theirs = [7755, 7847, 7724], pin = 'id = "VictoryRoadDeluxe"\n' + theirs.map((n, i) => `"VictoryRoadDeluxe.x${i}" = ${n}\n`).join(''), crest = 'CustomKits.emblem_nimc_3';
const emblems = { emblems: [{ n: 3, item: 'emblem_nimc_3' }, { n: 4, item: 'emblem_nimc_4' }] }, got = { ...clashPins(pin, 'CustomKits', emblems) };
assert.strictEqual(itemNumber(crest, new Set([...GAME_NUMBERS, ...theirs])), 1044);
assert.deepStrictEqual(Object.keys(got), [crest]); assert(got[crest] !== 1044 && !GAME_NUMBERS.has(got[crest]) && !theirs.includes(got[crest]));
// its own pin, listed with the game's mods, changes nothing; another mod's pin on that number moves it
assert.deepStrictEqual({ ...clashPins(pin + `id = "CustomKits"\n"${crest}" = ${got[crest]}\n`, 'CustomKits', emblems, got) }, got);
assert.notStrictEqual(clashPins(pin + `"VictoryRoadDeluxe.y" = ${got[crest]}\n`, 'CustomKits', emblems, got)[crest], got[crest]);
console.log('numbers ok');
