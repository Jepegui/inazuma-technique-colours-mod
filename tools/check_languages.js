// self-check: which name, font and banner a move gets in each language. node tools/check_languages.js
const fs = require('fs'), vm = require('vm'), assert = require('assert'), ctx = vm.createContext({});
const src = fs.readFileSync(__dirname + '/../src/page.html', 'utf8');
vm.runInContext(`const ownFonts = new Map([['p1', {}]]), isPic = id => /^p\\d+$/.test(id || '');` + src.slice(src.indexOf('const nameIn ='), src.indexOf('const TRAIL_LETTER')) + ';this.T = { nameIn, fontIn, ownTelop, fontsOf };', ctx);
const { nameIn, fontIn, ownTelop, fontsOf } = ctx.T;
assert(!ownTelop({ name: 'A' }, 'fr'));                                        // a move saved before languages: one banner
const t = { name: 'A', langs: { fr: { name: 'B' }, es: { font: 'p1' }, it: { name: 'A' } } };
assert.deepStrictEqual(['fr', 'es', 'it', 'de'].map(l => [nameIn(t, l), fontIn(t, l), ownTelop(t, l)]), [['B', 'rum', true], ['A', 'p1', true], ['A', 'rum', false], ['A', 'rum', false]]);
assert(!ownTelop({ name: 'A', font: 'p1', langs: { fr: { name: 'B' } } }, 'fr'));   // the main picture serves every language
assert(ownTelop({ name: 'A', font: 'p2', langs: { fr: { name: 'B' } } }, 'fr'));    // its file is lost: the names are drawn
assert(fontsOf(t).includes('p1'));                                             // kept when the mod is generated
console.log('languages ok');
