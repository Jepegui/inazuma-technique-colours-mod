// ---------- keshins (warrior spirits) and totems: recoloured copies with a colour for each part
// A copy is made from the game's own files of the spirit, which the user keeps in a folder of theirs (one «pack» per spirit,
// with the game's common/ and dx11/ folders): its model, texture, animations of every scene and icon, copied under a code of
// the mod's own (k6BBNNN / a6BBNNN, the armour ka6BBNNN). The method follows Atelier Inazuma's (esprits.py, MIT): only the
// entry names of the packs change, the texture keeps its image names. The app writes them into its own mod folder only.
// renamePack and renameTex are ports of Atelier Inazuma's renommer_paquet and bustes.renommer:
// Copyright (c) 2026 muku, MIT License (src/lib/LICENSE-AtelierInazuma.txt).
const SPIRITS = /*SPIRITS*/[];
// the moves of a spirit whose scene shows the spirit itself (not the one the player has): a copy of the move is needed (surveys of 23/11/2026)
const SPIRIT_FIXED = new Set(["whs01780", "whs01790", "whs01860", "whs01865", "whs01890", "whs01900", "whd01170", "whd01180", "whk00980", "who10020", "whd10050"]);
// move scenes whose events are <scene>_1 and <scene>_2 (success and failure: the keeper moves and some defence moves)
const SPIRIT_SPLIT = new Set(/*SPLIT*/[]);
// move scenes that have a sound group (their [[event_env]] takes snd_tag_words)
const SPIRIT_SND = new Set(["ev60_02690", "ev60_02700", "ev60_02710", "ev60_02720", "ev60_02730", "ev60_02740", "ev61_01330", "ev61_01340", "ev61_01350", "ev61_01360", "ev61_01370", "ev61_01380", "ev61_01390", "ev62_01400", "ev62_01410", "ev62_01420", "ev62_01430", "ev62_01440", "ev62_01450", "ev63_01340_1", "ev63_01340_2", "ev63_01350_1", "ev63_01350_2", "ev63_01360_1", "ev63_01360_2", "ev63_01370_1", "ev63_01370_2", "ev63_01380_1", "ev63_01380_2", "ev63_01390_1", "ev63_01390_2"]);   // (surveys of 23/11/2026: the totems' moves)
Object.assign(PT, {
  'Connect the folder of the keshin and totem files first (on the left, under the mods folder).': 'Liga primeiro a pasta dos ficheiros das keshins e totens (à esquerda, por baixo da pasta mods).',
  'Keshin and totem files: connected': 'Ficheiros das keshins e totens: ligados', 'Reconnect the keshin and totem files «{name}»': 'Voltar a ligar os ficheiros das keshins e totens «{name}»',
  'Choose the folder of the keshin and totem files…': 'Escolher a pasta dos ficheiros das keshins e totens…', 'Another folder…': 'Outra pasta…',
  'Needed for the keshins and totems: the «pack» folder that comes with the app (the game\'s files of each keshin and totem).': 'Precisa-se para as keshins e totens: a pasta «pack» que vem com a app (os ficheiros do jogo de cada keshin e totem).',
  '⚠ This mod has {n} keshin(s)/totem(s): connect their files before «Generate the mod», or they will not be updated.': '⚠ Este mod tem {n} keshin(s)/totem(s): liga os ficheiros deles antes de «Gerar o mod», senão não são atualizados.',
  'The folder of the keshin and totem files is not connected: your {n} keshin(s)/totem(s) will not be written (the ones written before stay as they were). Generate the mod anyway?': 'A pasta dos ficheiros das keshins e totens não está ligada: as tuas {n} keshin(s)/totem(s) não vão ser escritas (as que já estavam ficam como estavam). Gerar o mod mesmo assim?',
  'The keshin\'s ({el})': 'O da keshin ({el})', 'the move of «{s}» (not sold: it comes with the keshin or totem)': 'a técnica de «{s}» (não é vendida: vem com a keshin ou totem)',
  'Back to the original move': 'Voltar à técnica original', 'Back to «{s}»': 'Voltar a «{s}»', '{el} · from {en} · the move of «{s}»': '{el} · de {en} · a técnica de «{s}»',
  'Its move': 'A sua técnica', 'Edit its move…': 'Editar a técnica…', 'Customise its move…': 'Personalizar a técnica…',
  '«{m}»: its own colours, name, element and TP/power (it comes with the keshin or totem, it is not sold).': '«{m}»: cores, nome, elemento e TP/poder próprios (vem com a keshin ou totem, não é vendida).',
  '«{m}», as in the game. Give it colours, a name, an element and TP/power of its own (it stays tied to this keshin or totem, it is not sold):': '«{m}», como no jogo. Dá-lhe cores, nome, elemento e TP/poder próprios (fica ligada a esta keshin ou totem, não é vendida):',
  'Create the copy first; then its move «{m}» can get colours, a name and TP/power of its own.': 'Cria primeiro a cópia; depois a técnica «{m}» pode ter cores, nome e TP/poder próprios.',
  'Name banner': 'Nome no ecrã', 'Its move «{m}» takes it too.': 'A técnica «{m}» também fica com ele.',
  'The name shown when it is summoned ({lang}):': 'O nome que aparece ao invocar ({lang}):',
  'Moves': 'Técnicas', 'Keshins & totems': 'Keshins e totens',
  'Search the keshin or totem…': 'Procurar a keshin ou o totem…',
  'Keshin': 'Keshin', 'Totem': 'Totem', 'Shot': 'Remate', 'Offence': 'Ataque', 'Defence': 'Defesa', 'Keeper': 'Guarda-redes',
  'Choose on the left the keshin or totem you want in other colours.': 'Escolhe à esquerda a keshin ou o totem que queres noutras cores.',
  'Folder of the keshin and totem files…': 'Pasta dos ficheiros das keshins e totens…',
  'The copies are made from the game\'s own files of each keshin and totem (model, texture, animations, icon), in a folder of yours: one folder per keshin or totem with the game\'s common and dx11 folders inside.': 'As cópias são feitas a partir dos ficheiros do próprio jogo de cada keshin e totem (modelo, textura, animações, ícone), numa pasta tua: uma pasta por keshin ou totem, com as pastas common e dx11 do jogo lá dentro.',
  'Folder «{name}»: files of {n} keshins and totems.': 'Pasta «{name}»: ficheiros de {n} keshins e totens.',
  'The files of this one are not in the folder ({missing}).': 'Os ficheiros desta não estão na pasta ({missing}).',
  'Choose the folder of the keshin and totem files first (above).': 'Escolhe primeiro a pasta dos ficheiros das keshins e totens (em cima).',
  'Reading the files…': 'A ler os ficheiros…',
  'Colour groups': 'Grupos de cor', 'Keep': 'Manter', 'New colour': 'Nova cor',
  'The texture is split into its main colours: give each group a new colour or keep it. The shading stays.': 'A textura é dividida nas cores principais: dá a cada grupo uma cor nova ou mantém-no. As sombras ficam.',
  'Texture (before → after) and icon': 'Textura (antes → depois) e ícone',
  'Armour (Armed)': 'Armadura (Armed)', 'Also make its armour, in colours of its own': 'Fazer também a armadura, com cores próprias',
  'Outline (the coloured lines round the armour)': 'Contorno (as linhas coloridas à volta da armadura)', 'Automatic (follows the new colours)': 'Automático (segue as cores novas)',
  'As in the game': 'Como no jogo', 'My colour': 'A minha cor',
  'Summon effect': 'Efeito da invocação', 'The new element\'s colour (when it changes)': 'A cor do elemento novo (se mudar)',
  'Its summon keeps its own animation; only the effect around it changes colour.': 'A invocação mantém a animação dela; só o efeito à volta muda de cor.',
  'Any player who has the keshin can wear it (with Victory Road Deluxe).': 'Qualquer jogador que tenha a keshin a pode vestir (com o Victory Road Deluxe).',
  'Minimum 30: the least Inazuma Fantasy charges for a keshin or totem in the shop.': 'Mínimo 30: é o mínimo que o Inazuma Fantasy cobra por uma keshin ou totem na loja.',
  'Armours are not available yet with Inazuma Fantasy 0.4.0 (Character Reforged is now inside Victory Road Deluxe).': 'As armaduras ainda não estão disponíveis com o Inazuma Fantasy 0.4.0 (o Character Reforged passou a estar dentro do Victory Road Deluxe).',
  'Create': 'Criar', 'New {kind}: {name}': '{kind} nova: {name}',
  '{kind} · copy of {name} ({code})': '{kind} · cópia de {name} ({code})',
  '{price} tokens · copy of {en}': '{price} fichas · cópia de {en}',
  'Your keshins and totems': 'As tuas keshins e totens',
  'A recoloured copy of {name}.': 'Uma cópia recolorida de {name}.',
  'Delete «{name}»? Take it off your players in the game first.': 'Apagar «{name}»? Tira-a primeiro aos jogadores no jogo.',
  'Making the copies of the keshins and totems ({i}/{n})…': 'A fazer as cópias das keshins e totens ({i}/{n})…',
  'Moves written. The keshins and totems were left as they were: to write them, connect the folder of their files first (on the left).': 'Técnicas escritas. As keshins e totens ficaram como estavam: para as escrever, escolhe primeiro a pasta dos ficheiros (em «Keshins e totens»).',
  'Mod generated in mods\\{mod}: {n} move(s), {s} keshin(s)/totem(s). Open the app with Technique Colours.bat so it is linked to the game; the keshins and totems are sold in the Training Shop.': 'Mod gerado em mods\\{mod}: {n} técnica(s), {s} keshin(s)/totem(s). Abre a app com o Technique Colours.bat para ficar ligado ao jogo; as keshins e totens estão à venda na Training Shop.',
});
Object.assign(ES, {
  'Connect the folder of the keshin and totem files first (on the left, under the mods folder).': 'Conecta primero la carpeta de los archivos de las keshins y tótems (a la izquierda, debajo de la carpeta mods).',
  'Keshin and totem files: connected': 'Archivos de keshins y tótems: conectados', 'Reconnect the keshin and totem files «{name}»': 'Volver a conectar los archivos de keshins y tótems «{name}»',
  'Choose the folder of the keshin and totem files…': 'Elegir la carpeta de los archivos de keshins y tótems…', 'Another folder…': 'Otra carpeta…',
  'Needed for the keshins and totems: the «pack» folder that comes with the app (the game\'s files of each keshin and totem).': 'Necesaria para las keshins y tótems: la carpeta «pack» que viene con la aplicación (los archivos del juego de cada keshin y tótem).',
  '⚠ This mod has {n} keshin(s)/totem(s): connect their files before «Generate the mod», or they will not be updated.': '⚠ Este mod tiene {n} keshin(s)/tótem(s): conecta sus archivos antes de «Generar el mod» o no se actualizarán.',
  'The folder of the keshin and totem files is not connected: your {n} keshin(s)/totem(s) will not be written (the ones written before stay as they were). Generate the mod anyway?': 'La carpeta de los archivos de keshins y tótems no está conectada: tus {n} keshin(s)/tótem(s) no se escribirán (las de antes se quedan como estaban). ¿Generar el mod igualmente?',
  'The keshin\'s ({el})': 'El de la keshin ({el})', 'the move of «{s}» (not sold: it comes with the keshin or totem)': 'la técnica de «{s}» (no se vende: viene con la keshin o el tótem)',
  'Back to the original move': 'Volver a la técnica original', 'Back to «{s}»': 'Volver a «{s}»', '{el} · from {en} · the move of «{s}»': '{el} · de {en} · la técnica de «{s}»',
  'Its move': 'Su técnica', 'Edit its move…': 'Editar la técnica…', 'Customise its move…': 'Personalizar la técnica…',
  '«{m}»: its own colours, name, element and TP/power (it comes with the keshin or totem, it is not sold).': '«{m}»: colores, nombre, elemento y PT/poder propios (viene con la keshin o el tótem, no se vende).',
  '«{m}», as in the game. Give it colours, a name, an element and TP/power of its own (it stays tied to this keshin or totem, it is not sold):': '«{m}», como en el juego. Dale colores, nombre, elemento y PT/poder propios (queda ligada a esta keshin o tótem, no se vende):',
  'Create the copy first; then its move «{m}» can get colours, a name and TP/power of its own.': 'Crea primero la copia; luego su técnica «{m}» puede tener colores, nombre y PT/poder propios.',
  'Name banner': 'Nombre en pantalla', 'Its move «{m}» takes it too.': 'Su técnica «{m}» también lo toma.',
  'The name shown when it is summoned ({lang}):': 'El nombre que aparece al invocarlo ({lang}):',
  'Moves': 'Técnicas', 'Keshins & totems': 'Keshins y tótems',
  'Search the keshin or totem…': 'Buscar el keshin o el tótem…',
  'Keshin': 'Keshin', 'Totem': 'Tótem', 'Shot': 'Tiro', 'Offence': 'Ataque', 'Defence': 'Defensa', 'Keeper': 'Portero',
  'Choose on the left the keshin or totem you want in other colours.': 'Elige a la izquierda el keshin o el tótem que quieres en otros colores.',
  'Folder of the keshin and totem files…': 'Carpeta de los archivos de keshins y tótems…',
  'The copies are made from the game\'s own files of each keshin and totem (model, texture, animations, icon), in a folder of yours: one folder per keshin or totem with the game\'s common and dx11 folders inside.': 'Las copias se hacen con los archivos del propio juego de cada keshin y tótem (modelo, textura, animaciones, icono), en una carpeta tuya: una carpeta por keshin o tótem con las carpetas common y dx11 del juego dentro.',
  'Folder «{name}»: files of {n} keshins and totems.': 'Carpeta «{name}»: archivos de {n} keshins y tótems.',
  'The files of this one are not in the folder ({missing}).': 'Los archivos de este no están en la carpeta ({missing}).',
  'Choose the folder of the keshin and totem files first (above).': 'Elige primero la carpeta de los archivos de keshins y tótems (arriba).',
  'Reading the files…': 'Leyendo los archivos…',
  'Colour groups': 'Grupos de color', 'Keep': 'Mantener', 'New colour': 'Nuevo color',
  'The texture is split into its main colours: give each group a new colour or keep it. The shading stays.': 'La textura se divide en sus colores principales: da a cada grupo un color nuevo o mantenlo. Las sombras se quedan.',
  'Texture (before → after) and icon': 'Textura (antes → después) e icono',
  'Armour (Armed)': 'Armadura (Armed)', 'Also make its armour, in colours of its own': 'Hacer también su armadura, con colores propios',
  'Outline (the coloured lines round the armour)': 'Contorno (las líneas de color alrededor de la armadura)', 'Automatic (follows the new colours)': 'Automático (sigue los colores nuevos)',
  'As in the game': 'Como en el juego', 'My colour': 'Mi color',
  'Summon effect': 'Efecto de la invocación', 'The new element\'s colour (when it changes)': 'El color del elemento nuevo (si cambia)',
  'Its summon keeps its own animation; only the effect around it changes colour.': 'La invocación mantiene su animación; solo cambia de color el efecto que la rodea.',
  'Any player who has the keshin can wear it (with Victory Road Deluxe).': 'Cualquier jugador que tenga el keshin puede llevarla (con Victory Road Deluxe).',
  'Minimum 30: the least Inazuma Fantasy charges for a keshin or totem in the shop.': 'Mínimo 30: es lo mínimo que Inazuma Fantasy cobra por un keshin o tótem en la tienda.',
  'Armours are not available yet with Inazuma Fantasy 0.4.0 (Character Reforged is now inside Victory Road Deluxe).': 'Las armaduras aún no están disponibles con Inazuma Fantasy 0.4.0 (Character Reforged ahora está dentro de Victory Road Deluxe).',
  'Create': 'Crear', 'New {kind}: {name}': '{kind} nuevo: {name}',
  '{kind} · copy of {name} ({code})': '{kind} · copia de {name} ({code})',
  '{price} tokens · copy of {en}': '{price} fichas · copia de {en}',
  'Your keshins and totems': 'Tus keshins y tótems',
  'A recoloured copy of {name}.': 'Una copia recoloreada de {name}.',
  'Delete «{name}»? Take it off your players in the game first.': '¿Borrar «{name}»? Quítaselo antes a tus jugadores en el juego.',
  'Making the copies of the keshins and totems ({i}/{n})…': 'Haciendo las copias de los keshins y tótems ({i}/{n})…',
  'Moves written. The keshins and totems were left as they were: to write them, connect the folder of their files first (on the left).': 'Técnicas escritas. Los keshins y tótems se quedaron como estaban: para escribirlos, elige primero la carpeta de sus archivos (en «Keshins y tótems»).',
  'Mod generated in mods\\{mod}: {n} move(s), {s} keshin(s)/totem(s). Open the app with Technique Colours.bat so it is linked to the game; the keshins and totems are sold in the Training Shop.': 'Mod generado en mods\\{mod}: {n} técnica(s), {s} keshin(s)/tótem(s). Abre la app con Technique Colours.bat para que quede enlazado con el juego; los keshins y tótems se venden en la Training Shop.',
});

// ---------- the user's folder of files: every file by its name (a spirit's files have its code in their names)
let packRoot = null, packIndex = null, crRows = null;
async function packUse(h) {
  if (!h) return packUi();
  packRoot = h; $('#packwhere').textContent = T('Reading the files…');
  packIndex = await indexPacks(h); texCache.clear();
  folders.keep('packs', h);
  packUi(); if (MODE === 'spirits') { renderSpiritList(); if (MODE_SPIRIT) openSpirit(MODE_SPIRIT.o, MODE_SPIRIT.edit); }
}
function packUi() {
  const b = $('#packpick'); if (!b) return;
  const n = (state.spirits || []).length, w = folders.waiting.packs;
  if (packIndex) {
    b.textContent = T('Keshin and totem files: connected'); b.className = '';
    $('#packwhere').textContent = T('Folder «{name}»: files of {n} keshins and totems.', { name: packRoot.name, n: SPIRITS.filter(x => !spiritMissing(x).length).length });
  } else {
    b.textContent = w ? T('Reconnect the keshin and totem files «{name}»', { name: w.name }) : T('Choose the folder of the keshin and totem files…'); b.className = 'primary';
    $('#packwhere').textContent = T('Needed for the keshins and totems: the «pack» folder that comes with the app (the game\'s files of each keshin and totem).');
  }
  $('#packother').hidden = !w || !!packIndex; $('#packother').textContent = T('Another folder…');
  $('#packwarn').hidden = !!packIndex || !n; $('#packwarn').textContent = T('⚠ This mod has {n} keshin(s)/totem(s): connect their files before «Generate the mod», or they will not be updated.', { n });
}
function packFlash() { const b = $('#packbar'); if (!b) return; b.scrollIntoView({ block: 'nearest' }); b.animate([{ outline: '3px solid #f5b301' }, { outline: '3px solid transparent' }], { duration: 1200, iterations: 2 }); }
async function packConnect(h) {
  await packUse(h);
  if (h && !root) await connectMods(await folders.back('mods'));
}
$('#packpick').onclick = async () => packConnect(await folders.open('packs'));
$('#packother').onclick = async () => packConnect(await folders.choose('packs'));
(async () => {   // at start: the folders of last time, the files first (connecting the mods may write them again)
  await packUse(await folders.back('packs'));
  await connectMods(await folders.back('mods'));
})();   // crRows: Character Reforged's armour meshes by model (ka……)
async function indexPacks(dir) {
  const idx = new Map();
  const walk = async (d, path) => { for await (const [n, h] of d.entries()) {
    if (h.kind === 'directory') { if (n !== 'png' && n !== 'texturas') await walk(h, path.concat(n)); }
    else if (/\.(g4pkm|g4mg|g4md|g4pk|g4tx|objbin)$/.test(n)) { if (!idx.has(n)) idx.set(n, []); idx.get(n).push({ path: path.join('/'), h }); }
  } };
  await walk(dir, []);
  return idx;
}
const packFile = (name, where) => (packIndex && packIndex.get(name) || []).find(f => !where || where.test(f.path + '/'));
const packBytes = async f => new Uint8Array(await (await f.h.getFile()).arrayBuffer());
const spiritDir = o => o.kind === 'keshin' ? '_keshin' : '_waza';
// what a copy of the spirit needs: model, texture (in chr/, not the name banners), icon
// the model of a spirit: its own code, or the code of the model it shows (Plasma Shadow SH, k000740, shows k000720's)
const spiritModel = o => o.mdl || o.code;
const spiritIcon = o => [o.code, spiritModel(o)].map(c => ({ c, f: packFile(c + '_l.g4tx', /aura_(fs|soul)\//) })).find(x => x.f) || { c: o.code, f: null };
const spiritFiles = o => { const M = spiritModel(o); return { pkm: packFile(M + '.g4pkm'), mg: packFile(M + '.g4mg'), obj: packFile(M + '.objbin'),
  tex: packFile(M + '.g4tx', /\/chr\//), icon: spiritIcon(o).f }; };
// its name banner: the menu object that shows it (soccer10_01_<code>) and its picture in every language (telop_waza/<lang>/<code>)
const TELOP_LANGS = ['', 'de', 'en', 'es', 'fr', 'it', 'pt', 'zh_hans', 'zh_hant'];
// Plasma Shadow DF/GK (k000730/k000750) have no banner files in the game: theirs is made from Plasma Shadow SH's (k000740)
const spiritTelop = (o, c = /^k0007[35]0$/.test(o.code) ? 'k000740' : o.code) => { const obj = packFile(`soccer10_01_${c}.objbin`), tex = TELOP_LANGS.map(l => [l, packFile(c + '.g4tx', new RegExp(`telop_waza/${l ? l + '/' : ''}$`))]).filter(x => x[1]);
  return obj && tex.length ? { obj, tex, c } : null; };
// a totem's move has a banner per totem, named by the scene and the totem in it (soccer10_01_whs02690_a000030): the name of the original's, or null
const totemMoveTelop = o => { const n = o.kind === 'totem' && packIndex && [...packIndex.keys()].find(n => /^soccer10_01_wh/.test(n) && n.endsWith(`_${o.code}.objbin`)); return n ? spiritTelop(o, n.slice(12, -7)) : null; };
// a keshin's or totem's own move (a move of state.techs with spirit = the spirit's n): { s, o }
const spiritOfMove = t => { if (!t || t.spirit == null) return null; const s = (state.spirits || []).find(x => x.n === t.spirit), o = s && SPIRITS.find(x => x.key === s.key); return s && o ? { s, o } : null; };
const spiritEl = sp => sp.s.element && sp.s.element !== sp.o.el ? sp.s.element : '';
// the colour of its summon's effect, or null (as the game's): by default the new element's when the element changed
const summonOf = (s, o) => { const v = s.summon; if (v && v.on === false) return null; if (v && v.color) return v.color;
  const el = s.element && s.element !== o.el ? s.element : ''; return el ? EL[el] : null; };   // the copy's own element, if it changed
const moveEl = t => { const sp = spiritOfMove(t); return t.element || (sp && spiritEl(sp)) || (baseOf(t.k) || {}).el; };
// TP and power of the keshins' and totems' moves: the game uses two steps for them (one above the moves' scale)
const SPIRIT_TIERS = [[80, [120, 720]], [100, [140, 800]]];
const ELEMENT_NUM = { wind: 1, forest: 2, fire: 3, mountain: 4, void: 5 };   // AURA_CMD_INFO cell 8
const ELEMENT_SCENE = { wind: '00020', forest: '00030', fire: '00040', mountain: '00050', void: '00060' };   // the keshins' summon (ev80_) and armed (ev81_) scenes by element
const spiritMissing = o => { const f = spiritFiles(o); return Object.entries(f).filter(([, v]) => !v).map(([k]) => ({ pkm: '.g4pkm', mg: '.g4mg', obj: '.objbin', tex: '.g4tx', icon: '_l.g4tx' })[k]); };
// the body-group rows of every keshin armour (Victory Road Deluxe's armour_clothes.toml and look.toml, read by tools/make_armour_rows.py:
// its .vrmod package cannot be read by the app), as { ka: [[mesh, texture, group, …], …] }
const ARMOUR_ROWS = /*ARMOUR_ROWS*/{};
async function loadCrRows() {
  crRows = {};
  for (const [ka, rows] of Object.entries(ARMOUR_ROWS.rows || {})) crRows[ka] = rows.map(([m, g, r]) => [m, `_armd/${ka}/${ka}_10.g4tx`, g, ...ARMOUR_ROWS.rest[r]]);
}

// ---------- binary edits (same lengths everywhere: the files keep their layout)
const u16le = (d, o) => d[o] | d[o + 1] << 8, u32le = (d, o) => (d[o] | d[o + 1] << 8 | d[o + 2] << 16 | d[o + 3] << 24) >>> 0;
const put32 = (d, o, v) => { d[o] = v & 255; d[o + 1] = v >>> 8 & 255; d[o + 2] = v >>> 16 & 255; d[o + 3] = v >>> 24 & 255; };
const bytesOf = s => new TextEncoder().encode(s);
function replaceAll(d, from, to, end = d.length) {   // in place, same length
  const a = bytesOf(from), b = bytesOf(to); if (a.length !== b.length) throw new Error('codes of different length');
  for (let i = 0; i + a.length <= end; i++) { let k = 0; while (k < a.length && d[i + k] === a[k]) k++; if (k === a.length) { d.set(b, i); i += a.length - 1; } }
  return d;
}
const crcBytes = b => { let c = 0xFFFFFFFF; for (const x of b) c = CRC_TABLE[(c ^ x) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
// a G4PK pack (model .g4pkm, poses, scene animations): the names of its entries, their crc32 and their sorted order
// (Atelier Inazuma's renommer_paquet, MIT); the bones, meshes and textures inside keep their names
// every 4-byte little-endian `from` in d (after `start`) becomes `to`
function swap32(d, from, to, start = 0) { for (let i = start; i + 4 <= d.length; i++) if (u32le(d, i) === from >>> 0) put32(d, i, to >>> 0); return d; }
function renamePack(src, anc, neuf) {
  const d = new Uint8Array(src), n = u16le(d, 0x20), t = 0x40 + 8 * n;
  const zone = new TextDecoder('latin1').decode(d.subarray(t, t + 0x60 + 32 * n));
  const names = (zone.match(/[a-z0-9_]+\.g4[a-z]{2}/g) || []).slice(0, n);
  if (names.length !== n) throw new Error('unexpected pack');
  const crcs = names.map((x, k) => { if (u32le(d, t + 4 * k) !== crc32(x)) throw new Error('unexpected pack'); return crc32(x.split(anc).join(neuf)); });
  crcs.forEach((c, k) => put32(d, t + 4 * k, c));
  [...crcs.keys()].sort((a, b) => crcs[a] - crcs[b]).forEach((v, k) => { d[t + 4 * n + 2 * k] = v & 255; d[t + 4 * n + 2 * k + 1] = v >> 8; });
  return replaceAll(d, anc, neuf, Math.min(0x100, d.length));
}
// a G4TX's image names (the icon: the game finds it by them), their crc32 and sorted order
function renameTex(src, anc, neuf) {
  const d = new Uint8Array(src), hdr = u16le(d, 4), n = u16le(d, 0x20), total = u16le(d, 0x22);
  const oHash = hdr + n * 0x30, oIdx = oHash + 4 * total; let p = oIdx + total; p = Math.ceil(p / 4) * 4;
  const crcs = [];
  for (let i = 0; i < n; i++) {
    let q = p + u16le(d, p + i * 2), s = q; while (d[q]) q++;
    const name = new TextDecoder('latin1').decode(d.subarray(s, q)), nn = name.split(anc).join(neuf);
    d.set(bytesOf(nn), s); crcs.push(crc32(nn)); put32(d, oHash + 4 * i, crcs[i]);
  }
  [...crcs.keys()].sort((a, b) => crcs[a] - crcs[b]).forEach((v, k) => { d[oIdx + k] = v; });
  return d;
}

// ---------- colour groups: the texture's main colours (k-means in OKLab, the same every time for the same picture)
const srgbLin = c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4, linSrgb = c => c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
function toLab(r, g, b) {
  r = srgbLin(r / 255); g = srgbLin(g / 255); b = srgbLin(b / 255);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
}
function fromLab(L, a, b) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
  const f = v => Math.max(0, Math.min(255, Math.round(linSrgb(Math.max(0, Math.min(1, v))) * 255)));
  return [f(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), f(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), f(-0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)];
}
const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const rgbHex = ([r, g, b]) => '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
const labDist = (p, c) => (p[0] - c[0]) ** 2 + 2 * ((p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2);   // hue differences count more
function colourGroups(img, k) {
  // the flat colours the texture is painted with: the densest colours, each far enough from the ones already taken.
  // The blends between them (soft edges, gradients) spread thin over many colours, so they are not taken as groups.
  const { data, w, h } = img, step = Math.max(1, Math.floor(Math.sqrt(w * h / 40000))), pts = [];
  for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) { const i = (y * w + x) * 4; if (data[i + 3] > 8) pts.push(toLab(data[i], data[i + 1], data[i + 2])); }
  if (!pts.length) return [];
  const bins = new Map(), Q = [0.025, 0.018, 0.018];
  for (const p of pts) { const key = p.map((v, j) => Math.round(v / Q[j])).join(','); const e = bins.get(key); if (e) { e.n++; e.s[0] += p[0]; e.s[1] += p[1]; e.s[2] += p[2]; } else bins.set(key, { n: 1, s: [...p] }); }
  // a bin's weight: its own pixels and its neighbours' (a flat colour can sit on a bin border)
  const list = [...bins.entries()].map(([key, e]) => ({ key: key.split(',').map(Number), n: e.n, c: e.s.map(v => v / e.n) }));
  const at = new Map(list.map(e => [e.key.join(','), e]));
  for (const e of list) { let m = 0; for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) { const o = at.get([e.key[0] + x, e.key[1] + y, e.key[2] + z].join(',')); if (o) m += o.n; } e.m = m; }
  list.sort((a, b) => b.m - a.m || a.c[0] - b.c[0] || a.c[1] - b.c[1] || a.c[2] - b.c[2]);
  const R = 0.06 ** 2, minN = Math.max(3, pts.length * 0.0008), near = 0.035 ** 2, cs = [];
  const refine = c => { for (let it = 0; it < 3; it++) { const s = [0, 0, 0, 0]; for (const p of pts) if (labDist(p, c) < near) { s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++; } if (s[3]) c = [s[0] / s[3], s[1] / s[3], s[2] / s[3]]; } return c; };
  const blend = c => cs.some((a, i) => cs.some((b, j) => { if (j <= i) return false;   // on the way between two colours already taken
    const v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], vv = labDist(v, [0, 0, 0]), t = ((c[0] - a[0]) * v[0] + 2 * ((c[1] - a[1]) * v[1] + (c[2] - a[2]) * v[2])) / vv;
    return t > 0.08 && t < 0.92 && labDist(c, [a[0] + t * v[0], a[1] + t * v[1], a[2] + t * v[2]]) < 0.03 ** 2; }));
  for (const e of list) {
    if (cs.length >= k || e.m < minN) break;
    if (cs.some(c => labDist(e.c, c) < R) || blend(e.c)) continue;
    const c = refine(e.c); if (cs.some(x => labDist(c, x) < R) || blend(c)) continue;
    cs.push(c);
  }
  const size = cs.map(() => 0);
  for (const p of pts) { let bi = 0, bd = Infinity; for (let j = 0; j < cs.length; j++) { const d = labDist(p, cs[j]); if (d < bd) { bd = d; bi = j; } } size[bi]++; }
  return cs.map((c, j) => ({ lab: c, hex: rgbHex(fromLab(...c)), share: size[j] / pts.length })).sort((a, b) => b.share - a.share);
}
// the colours chosen for an older list of groups, given to the closest groups of this one
function alignTargets(groups, t, src) {
  if (!src || !src.length) return groups.map((g, i) => (t || [])[i] || null);
  return groups.map(g => { let bi = -1, bd = 0.004; src.forEach((h, i) => { if (!t[i]) return; const d = labDist(g.lab, toLab(...hexRgb(h))); if (d < bd) { bd = d; bi = i; } }); return bi < 0 ? null : t[bi]; });
}
// the recolouring: every pixel follows its group (softly between close groups), keeping its shading
function recolourer(groups, targets) {
  const T_ = targets.map(t => t ? toLab(...hexRgb(t)) : null), cache = new Map();
  if (T_.every(t => !t)) return null;
  const G = groups.map(g => g.lab), N = G.length;
  // the colour a pixel gets in group j, its shading kept
  const inGroup = (p, j) => {
    const c = G[j], t = T_[j]; if (!t) return p;
    const cC = Math.hypot(c[1], c[2]), pC = Math.hypot(p[1], p[2]), tC = Math.hypot(t[1], t[2]);
    const l = Math.max(0, Math.min(1, p[0] + (t[0] - c[0])));
    let C, hh;
    if (cC > 0.03) { C = pC * tC / cC; hh = Math.atan2(t[2], t[1]) + (Math.atan2(p[2], p[1]) - Math.atan2(c[2], c[1])); }
    else {   // a grey or black group: the new colour itself at its centre, plus what the pixel differs from the group's own tint
      const kt = Math.min(1.5, l / Math.max(0.05, t[0])), kc = Math.min(1.5, p[0] / Math.max(0.05, c[0]));
      return [l, t[1] * kt + p[1] - c[1] * kc, t[2] * kt + p[2] - c[2] * kc];
    }
    return [l, C * Math.cos(hh), C * Math.sin(hh)];
  };
  const moved = G.map((c, j) => T_[j] ? inGroup(c, j) : c);   // where each group's centre goes
  return (r, g, b) => {
    const key = r << 16 | g << 8 | b, hit = cache.get(key); if (hit) return hit;
    const p = toLab(r, g, b), ds = G.map(c => labDist(p, c)), dm = Math.min(...ds);
    // how far the pixel is from every group, lightness counting little (a group's own shading, lighter or darker, is near it)
    let near = Math.min(...G.map(c => 0.25 * (p[0] - c[0]) ** 2 + 2 * ((p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2)));
    let res = null;
    // a blend of two groups (a soft edge, a gradient): it becomes the same blend of their new colours
    if (dm > 0.0012) {
      let best = dm * 0.3, bi = -1, bj = -1, bt = 0;
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const a = G[i], v = [G[j][0] - a[0], G[j][1] - a[1], G[j][2] - a[2]], vv = labDist(v, [0, 0, 0]); if (vv < 1e-6) continue;
        const t = (( p[0] - a[0]) * v[0] + 2 * ((p[1] - a[1]) * v[1] + (p[2] - a[2]) * v[2])) / vv; if (t < 0.04 || t > 0.96) continue;
        const d = labDist(p, [a[0] + t * v[0], a[1] + t * v[1], a[2] + t * v[2]]); if (d < best) { best = d; bi = i; bj = j; bt = t; }
      }
      if (bi >= 0) { const a = G[bi], A = moved[bi], B = moved[bj]; near = Math.min(near, best);
        res = [0, 1, 2].map(x => (1 - bt) * A[x] + bt * B[x] + p[x] - ((1 - bt) * a[x] + bt * G[bj][x])); res[0] = Math.max(0, Math.min(1, res[0])); }
    }
    if (!res) {
      let wsum = 0; res = [0, 0, 0];
      ds.forEach((d, j) => { const wgt = Math.exp(-(d - dm) / 0.004); if (wgt < 0.01) return; wsum += wgt; const q = inGroup(p, j); res[0] += wgt * q[0]; res[1] += wgt * q[1]; res[2] += wgt * q[2]; });
      res = res.map(x => x / wsum);
    }
    // a colour of its own, in no group and no blend of two (a small yellow panel among purple and grey groups): it stays
    // as it is, fading in between. (Before, it followed the nearest group and its hue turned with it: yellow became pink)
    const f = Math.max(0, Math.min(1, (0.045 - near) / 0.025));
    if (f < 1) res = res.map((x, k) => p[k] + f * (x - p[k]));
    const out = fromLab(...res); if (cache.size < 400000) cache.set(key, out); return out;
  };
}
function recolourImage(img, fn) {
  const out = new Uint8ClampedArray(img.data); if (!fn) return out;
  for (let i = 0; i < out.length; i += 4) if (out[i + 3]) { const c = fn(out[i], out[i + 1], out[i + 2]); out[i] = c[0]; out[i + 1] = c[1]; out[i + 2] = c[2]; }
  return out;
}
// a texture's main pictures: <code>_10, and in some keshins also _20 (Sir Rabby: its face in _10, its body in _20), _20 in the
// armours; not their line / oc / sp / spm maps
const mainEnts = ents => { const m = ents.filter(x => /_\d0$/.test(x.name)); return m.length ? m : [ents[0]]; };
// the main pictures side by side, each at a level of at most max px: what the colour groups are taken from and the editor shows
function texSmall(d, mains, max) {
  const imgs = mains.map(e => { const info = G4TX.dds(d, e); return G4TX.decodeEntry(d, e, Math.min(info.mips - 1, Math.max(0, Math.ceil(Math.log2(Math.max(info.w, info.h) / max))))); });
  if (imgs.length === 1) return imgs[0];
  const w = imgs.reduce((a, i) => a + i.w, 0), h = Math.max(...imgs.map(i => i.h)), data = new Uint8ClampedArray(w * h * 4);
  let x0 = 0; for (const i of imgs) { for (let y = 0; y < i.h; y++) data.set(i.data.subarray(y * i.w * 4, (y + 1) * i.w * 4), (y * w + x0) * 4); x0 += i.w; }
  return { data, w, h };
}
// every main picture recoloured (and its rim colours)
function recolourMains(d, mains, fn) { for (const e of mains) { const img = G4TX.decodeEntry(d, e, 0); G4TX.replaceEntry(d, e, recolourImage(img, fn)); recolourSpm(d, e, img, fn); recolourRim(d, e, fn); } }
// the texture's light ramp (<name>rim, uncompressed B8G8R8A8; Plasma Shadow AT: black to red): the game shades the body with
// it, so left as it was the keshin keeps its original black and red (05/12/2026). Its colours are the picture's, so each
// pixel takes the same change
function recolourRim(d, main, fn) {
  const e = G4TX.parse(d).ents.find(x => x.name === main.name + 'rim'); if (!e) return;
  const o = e.off, u32 = k => (d[k] | d[k + 1] << 8 | d[k + 2] << 16 | d[k + 3] << 24) >>> 0;
  if (u32(o + 0x58) !== 32 || u32(o + 0x5c) !== 0xff0000 || u32(o + 0x60) !== 0xff00 || u32(o + 0x64) !== 0xff) return;   // other formats: as they were
  for (let i = o + 0x80; i + 4 <= o + e.size; i += 4) { const c = fn(d[i + 2], d[i + 1], d[i]); d[i + 2] = c[0]; d[i + 1] = c[1]; d[i] = c[2]; }
}
async function readTexture(f) {
  const d = await packBytes(f), { ents } = G4TX.parse(d), mains = mainEnts(ents), e = mains[0];
  return { d, e, mains, img: G4TX.decodeEntry(d, e, 0) };
}
// the texture's rim / specular colours (<name>spm: the same layout as the picture, brighter colours; the game lights the
// model's edges with them, so a purple one left as it was draws purple lines round a recoloured model). Its areas are flat
// (no thin lines), so each of its colours follows the picture's colour that covers most of it (or a big share of it), and
// takes that colour's change: its hue turned, its colourfulness scaled, its lightness kept
function recolourSpm(d, main, img, fn) {
  let e, spm;
  try { e = G4TX.parse(d).ents.find(x => x.name === main.name + 'spm'); if (!e) return; spm = G4TX.decodeEntry(d, e, 0); } catch { return; }
  if (!spm || spm.w < 16 || spm.h < 16) return;
  const S = spm.data, P = img.data, sx = img.w / spm.w, sy = img.h / spm.h, n = spm.w * spm.h;
  const at = new Int32Array(n), keyOf = new Int32Array(n), cnt = new Map(), tot = new Map(), sum = new Map(), best = new Map();
  for (let y = 0, k = 0; y < spm.h; y++) for (let x = 0; x < spm.w; x++, k++) {
    const j = ((Math.min(img.h - 1, Math.floor((y + 0.5) * sy)) * img.w) + Math.min(img.w - 1, Math.floor((x + 0.5) * sx))) * 4, i = k * 4;
    const qs = (S[i] >> 3) << 10 | (S[i + 1] >> 3) << 5 | S[i + 2] >> 3, key = qs * 4096 + ((P[j] >> 4) << 8 | (P[j + 1] >> 4) << 4 | P[j + 2] >> 4);
    at[k] = j; keyOf[k] = qs;
    cnt.set(key, (cnt.get(key) || 0) + 1); tot.set(qs, (tot.get(qs) || 0) + 1);
    const m = sum.get(key) || [0, 0, 0]; m[0] += P[j]; m[1] += P[j + 1]; m[2] += P[j + 2]; sum.set(key, m);
    const bk = best.get(qs); if (bk === undefined || cnt.get(key) > cnt.get(bk)) best.set(qs, key);
  }
  const change = new Map(), hyp = Math.hypot;
  const changeOf = key => {   // [main colour, its new colour], or null when kept
    if (change.has(key)) return change.get(key);
    const m = sum.get(key), c = cnt.get(key), pm = [m[0] / c, m[1] / c, m[2] / c], q = fn(Math.round(pm[0]), Math.round(pm[1]), Math.round(pm[2]));
    const r = Math.abs(q[0] - pm[0]) + Math.abs(q[1] - pm[1]) + Math.abs(q[2] - pm[2]) < 6 ? null : [toLab(...pm), toLab(q[0], q[1], q[2])];
    change.set(key, r); return r;
  };
  const out = new Uint8ClampedArray(S); let any = false;
  for (let k = 0; k < n; k++) {
    const i = k * 4, qs = keyOf[k], j = at[k];
    const own = qs * 4096 + ((P[j] >> 4) << 8 | (P[j + 1] >> 4) << 4 | P[j + 2] >> 4);
    const ch = changeOf(cnt.get(own) >= 0.2 * tot.get(qs) ? own : best.get(qs));
    if (!ch) continue;
    const [pm, qm] = ch, ps = toLab(S[i], S[i + 1], S[i + 2]);
    const cm = hyp(pm[1], pm[2]), cq = hyp(qm[1], qm[2]), cs = hyp(ps[1], ps[2]);
    let C, h;
    if (cm < 0.03) { C = cq * Math.min(1.5, ps[0] / Math.max(0.05, pm[0])) * 0.8; h = Math.atan2(qm[2], qm[1]); }   // was grey: the new colour's
    else { C = Math.min(0.4, cs * cq / cm); h = Math.atan2(ps[2], ps[1]) + (Math.atan2(qm[2], qm[1]) - Math.atan2(pm[2], pm[1])); }
    const c = fromLab(ps[0], C * Math.cos(h), C * Math.sin(h)); out[i] = c[0]; out[i + 1] = c[1]; out[i + 2] = c[2]; any = true;
  }
  if (any) try { G4TX.replaceEntry(d, e, out); } catch { /* not a BC7 entry: left as it was */ }
}
// THE ARMOUR'S OUTLINE: not in the texture but in the model files (.g4md): u_shaderParam7 of each material = the outline's
// colour, bright (above 1), w = 0.5 (purple 2.0 / 0.6 / 2.5 for Black Butcher's, orange 4.2 / 1.8 / 0.3 for Firebird's; Inazuma
// Fantasy sets it in its own armours: «outline_red = [5.0, 0.4, 0.4], the outline of the retail red armour ka002301»).
// A copy with another outline gets its own copies of the meshes (.g4md + .g4mg, the same files) with that value changed.
function outlineSlots(md) {
  try {
    const v = new DataView(md.buffer, md.byteOffset, md.byteLength), u16 = o => v.getUint16(o, true), base = u16(0x0A) * 4, off = o => base + u16(o) * 4;
    const nmat = u16(0x22), tMat = off(0x64), tPar = off(0x6A), fPar = off(0x6C), out = [];
    for (let k = 0; k < nmat; k++) {
      const at = tPar + 16 * (u16(tMat + 16 * k + 2) + 7);
      if (at + 16 > fPar || at + 16 > md.length) continue;
      const c = [0, 1, 2, 3].map(i => v.getFloat32(at + 4 * i, true));
      if (Math.abs(c[3] - 0.5) < 1e-3 && c.slice(0, 3).every(x => x >= 0 && x < 20) && Math.max(...c.slice(0, 3)) > 0.05) out.push({ at, c });
    }
    return out;
  } catch (e) { return []; }
}
const outlineHex = c => { const m = Math.max(c[0], c[1], c[2]); return rgbHex(c.slice(0, 3).map(x => Math.round(255 * x / m))); };
function setOutline(md, hex) {   // in place: every material's outline takes this colour, as bright as it was
  const v = new DataView(md.buffer, md.byteOffset, md.byteLength), rgb = hexRgb(hex);
  for (const { at, c } of outlineSlots(md)) { const m = Math.max(c[0], c[1], c[2]); for (let i = 0; i < 3; i++) v.setFloat32(at + 4 * i, rgb[i] / 255 * m, true); }
  return md;
}
// the outline that follows the armour's new colours: the group nearest to it in colour (lightness aside) gives it its change
// (hue turned, colourfulness and lightness scaled); a group kept as it was keeps it. The colour is scaled by the game's
// brightness (its largest component), so a darker colour makes a dimmer outline
function autoOutline(hex, groups, targets) {
  const p = toLab(...hexRgb(hex)); let j = -1, best = Infinity;
  groups.forEach((g, i) => { const d = (p[1] - g.lab[1]) ** 2 + (p[2] - g.lab[2]) ** 2 + 0.1 * (p[0] - g.lab[0]) ** 2; if (d < best) { best = d; j = i; } });
  if (j < 0 || !targets[j]) return hex;
  const c = groups[j].lab, t = toLab(...hexRgb(targets[j])), cC = Math.hypot(c[1], c[2]), pC = Math.hypot(p[1], p[2]), tC = Math.hypot(t[1], t[2]);
  let C, h;
  if (cC > 0.03) { C = Math.min(0.35, pC * tC / cC); h = Math.atan2(t[2], t[1]) + (Math.atan2(p[2], p[1]) - Math.atan2(c[2], c[1])); }
  else { C = tC; h = Math.atan2(t[2], t[1]); }
  const L = Math.max(0.05, Math.min(1, p[0] * t[0] / Math.max(0.05, c[0])));   // a darker new colour: a dimmer outline
  return rgbHex(fromLab(L, C * Math.cos(h), C * Math.sin(h)));
}
// the meshes of an armour's rows, from the pack: { path: { md, mg } } when every one is there, else null (the body-group meshes
// ka……_g1-g6 are Victory Road Deluxe's, inside its package: without them the outline cannot be changed)
async function armourMeshes(ka) {
  const got = {};
  for (const m of new Set(crRows[ka].map(r => r[0]))) {
    const f = packFile(m.split('/').at(-1), /_armd\//), g = packFile(m.split('/').at(-1).replace(/\.g4md$/, '.g4mg'), /_armd\//);
    if (!f || !g) return null; got[m] = { md: new Uint8Array(await packBytes(f)), mg: await packBytes(g) };
  }
  return got;
}
// an armour's texture: the game's (pack); the Black Queen's and King's (kaev0380/0390) are Victory Road Deluxe's: none
async function armourTexFile(ka) { return packFile(ka + '_10.g4tx', /_armd\//) || null; }
const texCache = new Map();
async function spiritTexture(f, max = 512) {   // a small level of the picture, for the editor
  if (texCache.has(f.path + f.h.name)) return texCache.get(f.path + f.h.name);
  const d = await packBytes(f), r = { small: texSmall(d, mainEnts(G4TX.parse(d).ents), max) };
  texCache.set(f.path + f.h.name, r); return r;
}
function paint(canvas, img, data) {
  canvas.width = img.w; canvas.height = img.h; const ctx = canvas.getContext('2d');
  ctx.putImageData(new ImageData(new Uint8ClampedArray(data || img.data), img.w, img.h), 0, 0);
}

// ---------- the list and the editor
let MODE_SPIRIT = null;   // { o: the game's spirit, edit: a copy of state.spirits or null }
const spiritName = o => o.n[LANG] || o.n.en;
// in the lists: with its series when two have the same name (Sir Rabby: Chrono Stone's k000760, Victory Road's k002050)
const spiritLabel = o => spiritName(o) + (o.tag ? ` (${o.tag})` : '');
const KINDN = k => T(k === 'keshin' ? 'Keshin' : 'Totem');
// the kind of its move (the aura's key can say otherwise: Cychr is wkk00660, its move who01090 a dribble)
const ROLEN = o => T({ s: 'Shot', o: 'Offence', d: 'Defence', k: 'Keeper' }[(o.lk || o.key)[2]] || 'Shot');
function renderSpiritList() {
  const q = $('#search').value.trim().toLowerCase(), list = $('#list'); list.textContent = '';
  for (const o of SPIRITS.filter(o => !/_st\d+$/.test(o.key)).filter(o => !q || Object.values(o.n).concat(o.code).some(x => x && String(x).toLowerCase().includes(q)))) {
    const miss = packIndex ? spiritMissing(o) : [];
    const r = document.createElement('div'); r.className = 'row' + (MODE_SPIRIT && !MODE_SPIRIT.edit && MODE_SPIRIT.o === o ? ' on' : '');
    if (miss.length) r.style.opacity = 0.45;
    r.innerHTML = `<span></span><small></small>`; r.firstChild.textContent = spiritLabel(o); r.lastChild.textContent = KINDN(o.kind) + ' · ' + ROLEN(o) + ' · ' + o.code;
    r.onclick = () => openSpirit(o, null); list.append(r);
  }
}
function renderSpiritChanges() {
  const box = $('#changes'); box.textContent = '';
  const mine = state.spirits || [];
  if (!mine.length) { box.innerHTML = `<span class="hint">${T('None yet.')}</span>`; return; }
  for (const s of mine) {
    const o = SPIRITS.find(x => x.key === s.key); if (!o) continue;
    const r = document.createElement('div'); r.className = 'row' + (MODE_SPIRIT && MODE_SPIRIT.edit === s ? ' on' : ''); r.style.cursor = 'pointer';
    r.innerHTML = `<span></span><small></small>`; r.firstChild.textContent = s.name; r.lastChild.textContent = T('{price} tokens · copy of {en}', { price: s.price, en: spiritLabel(o) });
    r.onclick = () => openSpirit(o, s); box.append(r);
  }
}
function groupRows(prefix, groups, targets) {
  return groups.map((g, i) => { const t = targets[i];
    return `<div style="display:flex;gap:10px;align-items:center"><i class="dot" style="background:${g.hex};width:22px;height:22px;border:1px solid var(--line)"></i><span class="hint" style="width:44px">${Math.round(g.share * 100)}%</span>
      <select id="${prefix}m${i}" style="width:auto"><option value="keep" ${t ? '' : 'selected'}>${T('Keep')}</option><option value="new" ${t ? 'selected' : ''}>${T('New colour')}</option></select>
      <input type="color" id="${prefix}c${i}" value="${t || g.hex}" ${t ? '' : 'hidden'}></div>`; }).join('');
}
async function openSpirit(o, edit) {
  MODE_SPIRIT = { o, edit };
  const p = edit ? JSON.parse(JSON.stringify(edit)) : { name: '', font: 'e:auto', price: 30, body: { k: 5, t: [] }, armour: { on: !!o.armed, k: 4, t: [] } };
  const ed = $('#editor'), field = 'background:#0b1120;color:var(--text);border:1px solid var(--line);border-radius:8px;padding:8px 10px;font:inherit';
  ed.innerHTML = `<h3></h3><p class="hint" id="meta"></p>
    <div id="spbody"></div>`;
  ed.querySelector('h3').textContent = edit ? edit.name : T('New {kind}: {name}', { kind: KINDN(o.kind), name: spiritLabel(o) });
  $('#meta').textContent = T('{kind} · copy of {name} ({code})', { kind: KINDN(o.kind) + ' · ' + ROLEN(o), name: spiritLabel(o), code: o.code });
  const body = $('#spbody');
  if (!packIndex) { packFlash(); body.innerHTML = `<div class="status err">${T('Connect the folder of the keshin and totem files first (on the left, under the mods folder).')}</div>`; renderSpiritList(); renderSpiritChanges(); return; }
  const miss = spiritMissing(o);
  if (miss.length) { body.innerHTML = `<div class="status err">${T('The files of this one are not in the folder ({missing}).', { missing: miss.join(', ') })}</div>`; renderSpiritList(); renderSpiritChanges(); return; }
  const mv = edit && state.techs.find(t => t.spirit === edit.n);
  const f = spiritFiles(o), telF = !!spiritTelop(o), armF = o.armed && await armourTexFile(o.armed.ka), armOk = !!(armF && crRows && crRows[o.armed.ka]);
  body.innerHTML = `<div class="grid">
      <label>${T('Name in the game')}</label><input id="sname" maxlength="40" style="${field}"><span></span>
      <label>${T('Price (tokens)')}</label><input id="sprice" type="number" min="0" max="9999" value="${p.price}" style="width:110px;${field}"><span class="hint">${T('Minimum 30: the least Inazuma Fantasy charges for a keshin or totem in the shop.')}</span>
      <label>${T('Element')}</label><select id="sel" style="width:auto">${['', 'fire', 'forest', 'wind', 'mountain', 'void'].map(e => `<option value="${e}" ${(p.element || '') === e ? 'selected' : ''}>${e ? ELN(e) : T('The original\'s ({el})', { el: ELN(o.el) })}</option>`).join('')}</select><span class="hint">${o.lk ? T('Its move «{m}» takes it too.', { m: o.lnm }) : ''}</span>
      <label>${T('Name banner')}</label><span style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${telF ? `<input type="checkbox" id="ston" ${p.telop !== false ? 'checked' : ''}><select id="sfont" class="fontsel" style="width:auto">${fontOptions()}</select><input type="file" id="sfontin" accept=".ttf,.otf,.woff,.woff2" hidden>` : `<span class="hint">${T('The files of this one are not in the folder ({missing}).', { missing: 'soccer10_01_' + o.code + '.objbin, telop_waza/' + o.code + '.g4tx' })}</span>`}</span><span></span>
      ${langFields('s', p, field)}
      ${o.kind === 'keshin' && /^ev80_/.test(o.ev[0] || '') ? `<label>${T('Summon effect')}</label><span style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><select id="ssm" style="width:auto"><option value="auto">${T('The new element\'s colour (when it changes)')}</option><option value="keep">${T('As in the game')}</option><option value="new">${T('My colour')}</option></select><input type="color" id="ssc"></span><span class="hint">${T('Its summon keeps its own animation; only the effect around it changes colour.')}</span>` : ''}
    </div>
    ${telF ? `<div class="hint" id="steloplang"></div><canvas id="stelop" width="864" height="176" style="background:#1d2234;max-width:100%"></canvas>` : ''}
    <h3>${T('Colour groups')}</h3><div class="hint">${T('The texture is split into its main colours: give each group a new colour or keep it. The shading stays.')}</div>
    <label class="hint">${T('Colour groups')}: <select id="bk" style="width:auto">${Array.from({ length: 15 }, (_, i) => i + 2).map(n => `<option ${n === p.body.k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <div id="bgroups" style="display:flex;flex-direction:column;gap:6px"></div>
    <div class="hint">${T('Texture (before → after) and icon')}</div>
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><canvas id="btex0" style="width:260px"></canvas><span style="color:var(--dim)">→</span><canvas id="btex1" style="width:260px"></canvas><canvas id="bicon" style="width:160px;background:#0b1120"></canvas></div>
    ${o.armed ? `<h3>${T('Armour (Armed)')}</h3>${armOk ? `<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="aon" ${armourOn(p) ? 'checked' : ''}>${T('Also make its armour, in colours of its own')}</label><div class="hint">${T('Any player who has the keshin can wear it (with Victory Road Deluxe).')}</div>
      <div id="abox"><label class="hint">${T('Colour groups')}: <select id="ak" style="width:auto">${Array.from({ length: 15 }, (_, i) => i + 2).map(n => `<option ${n === p.armour.k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <div id="agroups" style="display:flex;flex-direction:column;gap:6px"></div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><canvas id="atex0" style="width:260px"></canvas><span style="color:var(--dim)">→</span><canvas id="atex1" style="width:260px"></canvas></div>
      <div id="aline" hidden><label class="hint">${T('Outline (the coloured lines round the armour)')}:</label>
      <div style="display:flex;gap:8px;align-items:center"><span id="alorig" title="${T('As in the game')}" style="width:22px;height:22px;border-radius:4px;border:1px solid var(--line)"></span><span style="color:var(--dim)">→</span>
      <select id="alm" style="width:auto"><option value="auto">${T('Automatic (follows the new colours)')}</option><option value="keep">${T('As in the game')}</option><option value="new">${T('My colour')}</option></select><input type="color" id="alc" style="width:44px"></div></div></div>`
      : `<div class="hint">${!crRows ? T('Armours are not available yet with Inazuma Fantasy 0.4.0 (Character Reforged is now inside Victory Road Deluxe).') : T('The files of this one are not in the folder ({missing}).', { missing: o.armed.ka + '_10.g4tx' })}</div>`}` : ''}
    ${o.lk ? `<h3>${T('Its move')}</h3><div class="hint">${edit ? (mv ? T('«{m}»: its own colours, name, element and TP/power (it comes with the keshin or totem, it is not sold).', { m: esc(mv.name) }) : T('«{m}», as in the game. Give it colours, a name, an element and TP/power of its own (it stays tied to this keshin or totem, it is not sold):', { m: esc(o.lnm) })) : T('Create the copy first; then its move «{m}» can get colours, a name and TP/power of its own.', { m: esc(o.lnm) })}</div>
      ${edit ? `<div><button id="smove">${mv ? T('Edit its move…') : T('Customise its move…')}</button></div>` : ''}` : ''}
    <div style="display:flex;gap:10px"><button id="sapply" class="primary">${edit ? T('Save') : T('Create')}</button>${edit ? `<button id="sdrop" class="danger">${T('Delete')}</button>` : ''}</div>`;
  let drawn = 0, shown = '';   // the language in the preview: the last one touched ('' = the main name)
  const telop = () => { if (!telF) return; const t = { name: $('#sname').value.trim() || ' ', font: $('#sfont').value, langs: readLangs('s') }, f = fontIn(t, shown), name = nameIn(t, shown), el = $('#sel').value || o.el, n = ++drawn; $('#stelop').style.opacity = $('#ston').checked ? 1 : 0.35;
    $('#steloplang').textContent = T('The name shown when it is summoned ({lang}):', { lang: shown ? langName(shown) : T('every language without its own') });
    telopLoad(name, el, f).then(() => { if (n === drawn) drawTelopK($('#stelop'), name, el, f); }); };
  // its summon's effect colour
  if ($('#ssm')) {
    $('#ssm').value = p.summon && p.summon.on === false ? 'keep' : p.summon && p.summon.color ? 'new' : 'auto';
    if (p.summon && p.summon.color) $('#ssc').value = p.summon.color;
    const ss = () => { const m = $('#ssm').value; $('#ssc').disabled = m !== 'new'; if (m !== 'new') $('#ssc').value = EL[($('#sel').value && $('#sel').value !== o.el && m === 'auto') ? $('#sel').value : o.el] || '#888888'; };
    $('#ssm').onchange = ss; $('#sel').addEventListener('change', ss); ss();
  }
  const autoName = () => LANG === 'en' ? `New ${spiritName(o)}` : LANG === 'pt' ? `${spiritName(o)} Novo` : `${spiritName(o)} Nuevo`;
  $('#sname').value = edit ? edit.name : autoName();
  // the font: one of the page's, or a font file of the user's (any number of them, each keshin or totem picks its own);
  // chosen before the first telop() so the preview of a saved keshin or totem shows its own font
  if (telF) wireFonts($('#sfont'), $('#sfontin'), p.font || 'rum', () => telop());
  wireLangs('s', p, telop, l => { if (l !== shown) { shown = l; telop(); } });
  if (!telF) ed.querySelectorAll('#slangs select').forEach(x => { x.hidden = true; });
  if (telF) { for (const id of ['sname', 'sel', 'sfont', 'ston']) $('#' + id).addEventListener('input', telop); $('#ston').addEventListener('change', telop); telop(); }
  const tex = await spiritTexture(f.tex), iconT = await spiritTexture(f.icon, 256);
  paint($('#btex0'), tex.small);
  // one part (body or armour): its groups, its colour choices and its preview
  const part = (pre, img, getK, targets, src, draw) => {
    let groups = [];
    const read = () => groups.map((g, i) => $(`#${pre}m${i}`).value === 'new' ? $(`#${pre}c${i}`).value : null);
    const render = () => {
      groups = colourGroups(img, getK());
      $(`#${pre}groups`).innerHTML = groupRows(pre, groups, alignTargets(groups, targets, src));
      groups.forEach((g, i) => { $(`#${pre}m${i}`).onchange = () => { $(`#${pre}c${i}`).hidden = $(`#${pre}m${i}`).value !== 'new'; update(); }; $(`#${pre}c${i}`).oninput = update; });
      update();
    };
    let tm = 0;
    const update = () => { clearTimeout(tm); tm = setTimeout(() => { const fn = recolourer(groups, read()); draw(fn); }, 60); };
    $(`#${pre}k`).onchange = () => { targets = []; src = null; render(); };
    render();
    return { read, k: getK, hexes: () => groups.map(g => g.hex), groups: () => groups };
  };
  const bodyPart = part('b', tex.small, () => +$('#bk').value, p.body.t, p.body.s, fn => { paint($('#btex1'), tex.small, recolourImage(tex.small, fn)); paint($('#bicon'), iconT.small, recolourImage(iconT.small, fn)); });
  let armPart = null;
  if (o.armed && armOk) {
    const at = await spiritTexture(armF); paint($('#atex0'), at.small);
    let lineHex = null, lineSync = () => {};
    armPart = part('a', at.small, () => +$('#ak').value, p.armour.t, p.armour.s, fn => { paint($('#atex1'), at.small, recolourImage(at.small, fn)); lineSync(); });
    const sync = () => { $('#abox').hidden = !$('#aon').checked; }; $('#aon').onchange = sync; sync();
    // the outline: its colour in the game (the model file), and what it becomes
    const ms = await armourMeshes(o.armed.ka), sl = ms ? outlineSlots(ms[crRows[o.armed.ka][0][0]].md) : [];   // the first mesh of its rows, as in the mod
    if (sl.length) {
      lineHex = outlineHex(sl[0].c); $('#aline').hidden = false; $('#alorig').style.background = lineHex;
      const pl = p.armour.line; $('#alm').value = !pl || pl === 'auto' ? 'auto' : pl === 'keep' ? 'keep' : 'new'; if (/^#/.test(pl || '')) $('#alc').value = pl;
      lineSync = () => { const m = $('#alm').value; $('#alc').disabled = m !== 'new';
        if (m === 'auto') $('#alc').value = autoOutline(lineHex, armPart ? armPart.groups() : [], armPart ? armPart.read() : []);
        else if (m === 'keep') $('#alc').value = lineHex; };
      $('#alm').onchange = lineSync; lineSync();
    }
    armPart.line = () => sl.length ? ($('#alm').value === 'new' ? $('#alc').value : $('#alm').value) : undefined;
  }
  $('#sapply').onclick = async () => {
    const name = $('#sname').value.trim(); if (!name) { status(T('Give the move a name.'), 'err'); return; }
    const v = { name, langs: readLangs('s'), price: Math.max(0, Math.min(9999, Math.round(+$('#sprice').value || 0))), element: $('#sel').value, telop: telF ? $('#ston').checked : true,
      summon: $('#ssm') ? ($('#ssm').value === 'keep' ? { on: false } : $('#ssm').value === 'new' ? { color: $('#ssc').value } : undefined) : undefined, font: telF ? $('#sfont').value : (p.font || 'rum'), body: { k: bodyPart.k(), t: bodyPart.read(), s: bodyPart.hexes() },
      armour: armPart ? { on: $('#aon').checked, k: armPart.k(), t: armPart.read(), s: armPart.hexes(), line: armPart.line() } : { on: false, k: 4, t: [] } };
    state.spirits = state.spirits || [];
    $('#sapply').disabled = true;   // one click, one copy
    if (edit) Object.assign(edit, v);
    else { state.nextSpirit = await freeNumber((state.nextSpirit || 0) + 1, n => spiritItem(state.uid, state.block, { key: o.key, n })); state.spirits.push({ n: state.nextSpirit, key: o.key, ...v }); }
    renderSpiritChanges(); openSpirit(o, edit || state.spirits.at(-1)); $('#write').disabled = !root;
    status(edit ? T('Saved in the app only: click «Generate the mod» to keep it (and for the game to see it).') : T('«{name}» created. Click «Generate the mod» when you are done.', { name }), 'ok');
  };
  if (edit && o.lk) $('#smove').onclick = () => { const b = baseOf(o.lk); if (!b) return; MODE_SPIRIT = null; open(b, mv || null, mv ? null : { s: edit, o }); };
  if (edit) $('#sdrop').onclick = () => {
    if (!confirm(T('Delete «{name}»? Take it off your players in the game first.', { name: edit.name }))) return;
    state.spirits = state.spirits.filter(x => x !== edit); state.techs = state.techs.filter(t => t.spirit !== edit.n); MODE_SPIRIT = null; $('#editor').innerHTML = `<div class="empty">${T('Deleted. Choose another move on the left.')}</div>`; renderSpiritChanges();
  };
  renderSpiritList(); renderSpiritChanges();
}

// ---------- the mod's files for the keshins and totems
// codes of the copies: the same length as the game's (k000020 -> k6BBNNN, a000020 -> a6BBNNN, ka000201 -> ka6BBNNN)
// its armour is made: ticked, or a copy saved before its keshin had one in the app (no armour colours kept: Black Queen before 29/11/2026)
const armourOn = s => !!s.armour && (s.armour.on || !s.armour.s);
const spiritNum = s => String(600000 + state.block * 250 + s.n % 250);
const spiritCode = (s, o) => (o.kind === 'keshin' ? 'k' : 'a') + spiritNum(s);
// scenes of a spirit: every animation pack of its code in the folder (<scene>_<code>_s00_p00_c0010.g4pk)
const spiritScenes = o => { const M = spiritModel(o), out = new Map();
  const scan = (c, only) => { const re = new RegExp(`^(ev\\d\\d_\\d{5})_${c}_s\\d\\d_p\\d\\d_c\\d{4}\\.g4pk$`), got = new Map();
    for (const [n, fs] of packIndex) { const m = n.match(re); if (m && only(m[1])) { if (!got.has(m[1])) got.set(m[1], []); got.get(m[1]).push({ n, f: fs[0], from: c }); } } return got; };
  for (const [k, v] of scan(M, () => true)) out.set(k, v);
  // moves (and its own summon and armed scenes) it does with another spirit's animations (the game's tag words): those
  // animations, under its own code (Black Queen has none of its own: its summon is White Queen's; Pelion Totem's Begiran's)
  const own = new Set(o.ev.map(e => e.replace(/_\d$/, '')).flatMap(e => o.armed && /^ev80_/.test(e) ? [e, 'ev81' + e.slice(4)] : [e]));
  for (const c of (o.al || []).filter(c => c !== M)) for (const [k, v] of scan(c, sc => (/^ev6/.test(sc) || own.has(sc)) && !out.has(sc))) out.set(k, v);
  return out; };
// the event_env words (VRFW.HissatsuEventEnv) other mods of the app give the same scenes (VRFW keeps one mod's: ours carries theirs too)
// the event_env words Victory Road Deluxe and YokaiEleven 0.6.0 give scenes (read from their files; their .vrmod packages
// cannot be read by the app): VRFW keeps one mod's group per scene, so ours carries theirs (Devoramentes me000010, the
// Fantasy totems a9000N0)
const PACK_ENV_WORDS = {"ev80_00020":{"tag":{"me000010":"me000010","kx000010":"kx000010","mx000010":"mx000010"},"snd":{"me000010":"k000720","kx000010":"k000320","mx000010":"k000160"}},"ev80_00030":{"tag":{"me000010":"me000010"},"snd":{"me000010":"k000720"}},"ev80_00040":{"tag":{"me000010":"me000010"},"snd":{"me000010":"k000720"}},"ev80_00050":{"tag":{"me000010":"me000010"},"snd":{"me000010":"k000720"}},"ev81_00020":{"tag":{"me000010":"me000010","k002010":"k002010","k002011":"k002011","kx000010":"kx000010","mx000010":"mx000010"},"snd":{"me000010":"k000720","k002010":"k000290","k002011":"k000290","kx000010":"k000320","mx000010":"k000160"}},"ev81_00030":{"tag":{"me000010":"me000010","k002030":"k002030","k002050":"k002050"},"snd":{"me000010":"k000720","k002030":"k000140","k002050":"k000220"}},"ev81_00040":{"tag":{"me000010":"me000010","k002020":"k002020","k002060":"k002060"},"snd":{"me000010":"k000720","k002020":"k000100","k002060":"k000100"}},"ev81_00050":{"tag":{"me000010":"me000010","k002040":"k002040"},"snd":{"me000010":"k000720","k002040":"k000110"}},"ev60_92710":{"tag":{"a900050":"a900050"},"snd":{"a900050":"a000050"}},"ev61_91340":{"tag":{"a900010":"a900010"},"snd":{"a900010":"a000180"}},"ev61_91350":{"tag":{"a900030":"a900030"},"snd":{"a900030":"a000150"}},"ev61_91360":{"tag":{"a900040":"a900040"},"snd":{"a900040":"a000140"}},"ev62_91450":{"tag":{"a900020":"a900020"},"snd":{"a900020":"a000190"}},"ev80_90040":{"tag":{},"snd":{"k902020":"k002020"}},"ev83_00010_1":{"tag":{},"snd":{"a900010":"a000180","a900020":"a000190","a900030":"a000150","a900040":"a000140","a900050":"a000050"}}};
async function otherEnvWords() {
  const words = JSON.parse(JSON.stringify(PACK_ENV_WORDS));
  for await (const [folder, h] of root.entries()) {
    if (h.kind !== 'directory' || folder === MOD) continue;
    let d; try { d = await h.getDirectoryHandle('Techniques').then(c => c.getDirectoryHandle('Hissatsu')); } catch (e) { continue; }
    for await (const [n, fh] of d.entries()) if (fh.kind === 'file' && n.endsWith('.toml')) {
      let doc; try { doc = TOML.parse(await (await fh.getFile()).text()); } catch (e) { continue; }
      for (const e of (doc.VRFW || {}).HissatsuEventEnv || []) { if (!e.event) continue; const w = words[e.event] = words[e.event] || { tag: {}, snd: {} };
        Object.assign(w.tag, (e.tag_words || {}).set || {}); Object.assign(w.snd, (e.snd_tag_words || {}).set || {}); }
    }
  }
  return words;
}
async function spiritBuild(progress) {
  const out = { files: {}, bins: {}, codes: new Set(), telops: new Set(), pins: [] };
  const mine = (state.spirits || []).map(s => ({ s, o: SPIRITS.find(x => x.key === s.key) })).filter(x => x.o);
  let chars = `type = "VRFW.Character"\nschema = 3\nlanguage = "en"\n# the keshin and totem copies (their own model, files in Framework/GameFiles/chr)\n`;
  let tech = `type = "VRFW.Hissatsu"\nschema = 3\n# keshin and totem copies: an aura command each (sold in the Training Shop), the scenes that show them\n`;
  let fx = `type = "VRFW.Effect"\nschema = 1\n# the keshin of a move that shows a fixed keshin: the copy in the move's own copy\n`, anims = `type = "VRFW.Animation"\nschema = 2\nowner = "match"\n`;
  let looks = '', trans = '';   // armours: see loadCrRows
  let rows = `type = "VRFW.Game.Text"\nschema = 2\ntable = "skill_text"\n`;
  const sold = [];   // the Training Shop's rows
  let loops = `type = "VRFW.Menu.Loop"\n# the idle animation of the 3D preview (shop, Abilities): each copy plays its original's\n`;
  let nArmour = 0, nFixed = 0, nAnims = 0, nFx = 0;
  // only the match scenes (ev6x moves, ev8x summons, ev9x): the story scenes (ev0x, event_env_config_soccer_demo) take no new row
  const env = {}, addEnv = (ev, code, tagTo, sndTo, from) => { if (!/^ev[6-9]/.test(ev)) return; const e = env[ev] = env[ev] || { tag: {}, snd: {}, sndOk: false }; if (from) e.from = from; e.tag[code] = tagTo; if (sndTo) { e.snd[code] = sndTo; e.sndOk = true; } };
  const other = await otherEnvWords();
  let i = 0;
  for (const { s, o } of mine) {
    progress(++i, mine.length);
    const code = spiritCode(s, o), dir = spiritDir(o), f = spiritFiles(o), A = `assets/chr/${dir}/${code}`, M = spiritModel(o);
    if (spiritMissing(o).length) throw new Error(T('The files of this one are not in the folder ({missing}).', { missing: spiritMissing(o).join(', ') }) + ' — ' + spiritName(o));
    out.codes.add(code);
    // model: the entries of its packs renamed; meshes, skeleton and textures inside keep their names
    out.bins[`${A}/${code}.g4pkm`] = renamePack(await packBytes(f.pkm), M, code);
    out.bins[`${A}/${code}.g4mg`] = await packBytes(f.mg);
    const md = packFile(M + '.g4md', /\/chr\//); if (md) out.bins[`${A}/${code}.g4md`] = await packBytes(md);
    out.bins[`${A}/${code}.objbin`] = replaceAll(await packBytes(f.obj), M, code);
    const p10 = packFile(M + '_p010.g4pk', /\/chr\//);
    if (p10) { const b = await packBytes(p10); out.bins[`${A}/${code}_p010.g4pk`] = renamePack(b, M, code); out.bins[`${A}/${M}_p010.g4pk`] = b; }
    // its texture, recoloured group by group
    const tx = await readTexture(f.tex), groups = colourGroups(texSmall(tx.d, tx.mains, 512), s.body.k);
    const fn = recolourer(groups, alignTargets(groups, s.body.t, s.body.s));
    if (fn) recolourMains(tx.d, tx.mains, fn);
    out.bins[`${A}/${code}.g4tx`] = tx.d;
    // its icon: the same colours, its image names renamed (the game finds it by them)
    const ic = await readTexture(f.icon), iconDir = o.kind === 'keshin' ? 'aura_fs' : 'aura_soul';
    if (fn) G4TX.replaceEntry(ic.d, ic.e, recolourImage(ic.img, fn));
    out.bins[`assets/menu/200_icon/10_icon_chr/${iconDir}/${code}_l.g4tx`] = renameTex(ic.d, spiritIcon(o).c, code);
    // its animations in every scene, under its own code
    const el = s.element && s.element !== o.el ? s.element : '', elLine = el ? `element = "${el}"\n` : '';
    const scenes = spiritScenes(o), moved = {};
    // another element: a keshin is summoned (and armed) in that element's scene; its animations there are another spirit's of
    // the same skeleton that has them, or its own of its old scene (the cut-ins the new scene needs, renamed)
    // (24/11/2026: off. A keshin moved to another element's summon stayed in a T-pose in fire and wind; it keeps its own
    // element's summon and armed scenes, its summon's effect can be recoloured instead: SUMMON below)
    if (false && el && o.kind === 'keshin') for (const pre of ['ev80', 'ev81']) {
      const S = `${pre}_${ELEMENT_SCENE[o.el]}`, T = `${pre}_${ELEMENT_SCENE[el]}`;
      const own = scenes.get(pre === 'ev80' && o.ev[0] && o.ev[0].startsWith('ev80') ? o.ev[0] : S) || [...scenes.entries()].find(([k]) => k.startsWith(pre + '_'))?.[1];
      if (scenes.has(T)) { moved[pre] = T; continue; }
      if (!own) continue;
      const Sk = own[0].n.slice(0, 10), cutOf = n => n.match(/_(c\d{4})\.g4pk$/)[1], cuts = new Set();
      for (const n of packIndex.keys()) { const m = n.match(new RegExp(`^${T}_(?:k|a)\\d{6}_s00_p00_(c\\d{4})\\.g4pk$`)); if (m) cuts.add(m[1]); }
      if (!cuts.size) own.forEach(x => cuts.add(cutOf(x.n)));
      // the fire and wind summons show the keshin in a first cut (c0010: it rises, spinning) that the others do not have. In
      // game, a keshin given a motion of another scene there stays in a T-pose (tested: Surtr fire → wind, with its own fire
      // c0010 motion, in the game's scene and in a copy of it). Only a keshin of the same skeleton that has that cut there
      // (the game's tag words: Metis → Athena) works: without one, the keshin keeps the summon of its own element
      if (pre === 'ev80' && cuts.has('c0010') && !(o.al || []).some(x => packFile(`${T}_${x}_s00_p00_c0010.g4pk`))) continue;
      const list = [];
      for (const c of [...cuts].sort()) {
        const al = (o.al || []).map(x => ({ n: `${T}_${x}_s00_p00_${c}.g4pk`, from: x })).find(x => packFile(x.n));
        if (al) { list.push({ n: al.n, f: packFile(al.n), from: al.from, sc: T }); continue; }
        const mine = own.find(x => cutOf(x.n) === c) || own[own.length - 1];
        list.push({ n: `${T}_${mine.from}_s00_p00_${c}.g4pk`, f: mine.f, from: mine.from, sc: Sk, src: mine.n, cut: [cutOf(mine.n), c] });
      }
      scenes.delete(Sk); scenes.set(T, list); moved[pre] = T;
    }
    for (const [scene, packs] of scenes) for (const { n, f: pf, from, sc, cut } of packs) {
      let b = await packBytes(pf); if (sc && sc !== scene) b = renamePack(b, sc, scene);
      // a pack of another cut (the fire and wind summons have two, c0010 and c0020; the others one): its entry is named after
      // the cut (…_p00_c0020.g4mt) and the motion inside carries the cut's name as a crc32 too: both are changed
      if (cut && cut[0] !== cut[1]) { b = renamePack(b, 'p00_' + cut[0], 'p00_' + cut[1]); swap32(b, crc32(cut[0]), crc32(cut[1]), 0x40); }
      out.bins[`assets/event/${scene.slice(0, 4)}/${scene}/${n.replace('_' + from + '_', '_' + code + '_')}`] = renamePack(b, from, code);
    }
    // the scenes take its own animations (and the original's sounds in the summons)
    const summonBase = new Set(o.ev.map(e => e.replace(/_\d$/, '')));
    // another element's summon (and armed) scene: a copy of that scene with the keshin in it (VRFW.anim `assigned`, as Character
    // Reforged's team summons do). In the game's own scene its animations are not found (a T-pose): the game takes there
    // only the packs it has; a copy takes the copy's own (<scene>_<code>_…, written above), as the moves' copies do
    // SUMMON: the summon's effect (the fire swirl, the wind …: object ev80000N00 of ev80_000N0, loaded in the eff list) in a
    // colour of its own (by default the new element's): a copy of the keshin's summon scene with the keshin in it (VRFW.anim
    // `assigned`, as Character Reforged's team summons), that loads a recoloured copy of the object
    // ARMED (29/11/2026): the same for its armed form's scene (ev81_000N0, object ev81000N00), in the summon's colour
    const clone = {}, sum = summonOf(s, o), sumScene = o.kind === 'keshin' && o.ev[0] && /^ev80_\d{5}$/.test(o.ev[0]) ? o.ev[0] : null;
    const armF = o.armed && armourOn(s) && crRows && crRows[o.armed.ka] ? await armourTexFile(o.armed.ka) : null;
    for (const [pre, scene, what] of [['ev80', sumScene, 'summon'], ['ev81', armF && sumScene && 'ev81' + sumScene.slice(4), 'armed form']]) {
      if (!sum || !scene || !scenes.has(scene)) continue;
      const num = String(50000 + state.block * 500 + 300 + s.n % 100), id = `${pre}_${num}`, obj = `${pre}${scene.slice(5)}0`, copy = `${pre}${num}0`;
      clone[pre] = id; moved[pre] = scene; nAnims++; nFx++;
      anims += `\n[[add]]\nid = "sp_${state.uid}_${code}_${pre}"    # ${s.name}: its ${what}, the effect recoloured\nbase = "${pre === 'ev80' ? o.key : o.armed.key}"\ngame_id = "${id}"\nassigned = ["${code}"]\n`;
      const [h] = hexToHsv(sum), ca = colourAmount(sum);
      fx += `\n# ${s.name}: its ${what}'s effect (${obj}), recoloured` + recolourToml(obj, copy, ['all', [`hue = ${h.toFixed(1)}`, `saturation = ${(ca).toFixed(3)}`, 'value = 1.000', `colorize = ${(0.3 * ca).toFixed(3)}`, 'keep_whites = 0.92', 'only_saturations = [0.08, 1.0]']]);
      fx += `\n[[VRFW.EffectEventCommand]]\nevent = "${id}"\ncommand = "CMD_799A1EBA"                 # LOAD_ACTOR_RESOURCE\nargs = ["${obj}"]\nset = ["${obj}", "common/effect/event/${pre}/${copy}/${copy}.objbin"]\n`;
    }
    for (const scene of scenes.keys()) {
      const pre = scene.slice(0, 4), cl = moved[pre] === scene ? clone[pre] : null;
      const evs = cl ? [cl] : summonBase.has(scene) ? o.ev : SPIRIT_SPLIT.has(scene) ? [scene + '_1', scene + '_2'] : [scene], summon = /^ev8[0-3]_/.test(scene);
      for (const ev of evs) addEnv(ev, code, code, summon || SPIRIT_SND.has(ev) ? M : null, cl ? scene : null);
      // the copy's own packs under the copy's name too: a copied scene loads <copy id>_<actor>_<cut>.g4pk from its own folder
      // (as Inazuma Fantasy's copy of the fire summon for its inverted Crystal Rabbit, ev80_90040, ships them)
      if (cl) for (const [k, b] of Object.entries(Object.assign({}, out.bins))) { const m = k.match(new RegExp(`^assets/event/${pre}/${scene}/${scene}_(${code}_s\\d\\d_p\\d\\d_c\\d{4}\\.g4pk)$`));
        if (m) out.bins[`assets/event/${pre}/${cl}/${cl}_${m[1]}`] = renamePack(b, scene, cl); }
    }
    // the model row: the game finds a spirit by its name
    chars += `\n[[add]]\nid = "sp_${state.uid}_${code}"    # ${s.name}: copy of ${o.n.en} (${o.code})\ntemplate = "${M}"\nbattle = false\n[add.base_row]\nid = ${hex32(crc32(code))}\nname = "${code}"\nname_text = ${hex32(crc32('name_' + code))}\n[add.new_model]\nid = ${hex32(crc32('mdl_' + code))}\nfrom = ${hex32(crc32('mdl_' + M))}    # crc32("mdl_${M}")\n[add.new_model.cells]\nskeleton_path = "${dir}/${code}/${code}.objbin"\n`;
    // its texts
    const nameId = hex32(crc32(`${MOD}.${code}_name`)), descId = hex32(crc32(`${MOD}.${code}_desc`));   // (the rows' ids below)
    const desc = l => (l === 'pt' ? PT : l === 'es' ? ES : {})['A recoloured copy of {name}.'] || 'A recoloured copy of {name}.';
    const nameTxt = `${MOD}.${code}_name`, descTxt = `${MOD}.${code}_desc`;   // the cells' name_text / desc_text are the crc32 of these
    for (const v of [null, 11]) rows += `\n[[add]]\nid = "${nameTxt}"\nkind = "noun"\n${v ? `variant = ${v}\n` : ''}` + LANGS.map(l => `text.${l} = ${tstr(nameIn(s, l))}\n`).join('');
    rows += `\n[[add]]\nid = "${descTxt}"\nkind = "text"\n` + LANGS.map(l => `text.${l} = ${tstr(desc(l).replace('{name}', o.n[l] || o.n.en))}\n`).join('');
    // its move: the original's, or a copy of it when the move's scene shows a fixed spirit
    let linkId = '';   // the id of the move the command fires (a VRFW.HissatsuAura row), if it is not the original's
    const own = state.techs.find(t => t.spirit === s.n && t.key);
    if (own) linkId = techName(own);   // its own move (made with the moves: its cut-in shows this copy)
    else if (o.lk && SPIRIT_FIXED.has(o.lk) && scenes.has(o.lev.replace(/_\d$/, ''))) {
      nFixed++;
      // the move's cut-in (and its failure, for the keeper moves) copied, the spirit in them swapped for the copy
      const mv = `sp_${state.uid}_${code}_move`, key = o.lk.slice(0, 3) + String(60000 + state.block * 500 + 400 + s.n % 100);
      const cuts = [['', o.lev], ...(o.lfail ? [['_fail', o.lfail]] : [])];
      cuts.forEach(([suf, from], i) => {
        const id = `${from.slice(0, 4)}_${String(50000 + state.block * 500 + 400 + (s.n % 50) * 2 + i)}`;
        anims += `\n[[add]]\nid = "${mv}${suf}"\nbase = "${o.lk}"\n${suf ? 'base_event = "fail"\n' : ''}game_id = "${id}"\n`;
        fx += `\n[[VRFW.EffectEventCommand]]\nevent = "${id}"    # ${s.name}: ${o.lnm}${suf ? ' (failure)' : ''}\nlist = "evt"\ncommand = "CMD_799A1EBA"                 # LOAD_ACTOR_RESOURCE\nargs = ["${M}_s00_p<VARIATION>", "${M}"]\nset = ["${M}_s00_p<VARIATION>", "${code}"]\n` + gameClips(from, id);
      });
      tech += `\n[[add]]\nid = "${mv}"\nbase = "${o.lk}"\nmanual = false\nevent = "${MOD}.${mv}"\n${o.lfail ? `fail_event = "${MOD}.${mv}_fail"\n` : ''}${elLine}series = "mod"\ndescription_text = "base"\n` + LANGS.map(l => `name.${l} = ${tstr(((o.ln || {})[l] || o.lnm) + ' (' + nameIn(s, l) + ')')}\n`).join('');
      linkId = mv; out.pins.push([mv, key]);
    } else if (o.lk && el) {
      // another element: its move too (the same cut-in, a move of its own in that element)
      const mv = `sp_${state.uid}_${code}_move`, key = o.lk.slice(0, 3) + String(60000 + state.block * 500 + 400 + s.n % 100);
      tech += `\n[[add]]\nid = "${mv}"\nbase = "${o.lk}"\nmanual = false\n${elLine}series = "mod"\ndescription_text = "base"\n` + LANGS.map(l => `name.${l} = ${tstr((o.ln || {})[l] || o.lnm)}\n`).join('');
      linkId = mv; out.pins.push([mv, key]);
    }
    let extra = '';   // more cells of the command: its element (when changed) and its summon (the copy with the recoloured effect)
    if (el) extra += `, element = ${ELEMENT_NUM[el]}`;
    if (clone.ev80) extra += `, event = ${hex32(crc32(clone.ev80))}`;   // its summon: the copy with the recoloured effect   // the spirit's own element (and its summon)
    // its name banner when it is summoned: the menu object of the original's under its code, the picture drawn here
    const tf = s.telop !== false && spiritTelop(o);
    // the banner files `tf` under the copy's code, with the name of x (the copy or its own move) drawn in them
    const banners = async (tf, x, xel) => {
      const to = tf.c.replace(o.code, code);
      out.bins[`assets/gamedata/menu/obj/soccer10_01_${to}.objbin`] = replaceAll(await packBytes(tf.obj), tf.c, to);
      const banner = async l => {
        const name = nameIn(x, l), f = fontIn(x, l), font = fontOk(f) ? f : 'rum', t0 = await readTexture(tf.tex[0][1]), info = G4TX.dds(t0.d, t0.e);
        if (info.w !== TELOP_W || info.h !== TELOP_H) return t0.d;
        await telopLoad(name, xel, font); await document.fonts.ready;
        const c = document.createElement('canvas'); c.width = TELOP_W; c.height = TELOP_H; drawTelopK(c, name, xel, font);
        G4TX.replaceEntry(t0.d, t0.e, c.getContext('2d').getImageData(0, 0, TELOP_W, TELOP_H).data); return renameTex(t0.d, tf.c, to);
      };
      const main = await banner('any');
      for (const [l] of tf.tex) out.bins[`assets/menu/220_img/telop_waza/${l ? l + '/' : ''}${to}.g4tx`] = ownTelop(x, l || 'ja') ? await banner(l || 'ja') : main;   // the folder without a language is the Japanese one
    };
    if (tf) { out.telops.add(code); await banners(tf, s, el || o.el); }
    // a totem's move: the game looks for its banner by the totem's code too (a white box without it). The game's own pictures, or its own move's name
    const mf = totemMoveTelop(o);
    if (mf && own) await banners(mf, own, moveEl(own));
    else if (mf) {
      const to = mf.c.replace(o.code, code);
      out.bins[`assets/gamedata/menu/obj/soccer10_01_${to}.objbin`] = replaceAll(await packBytes(mf.obj), mf.c, to);
      for (const [l, f] of mf.tex) out.bins[`assets/menu/220_img/telop_waza/${l ? l + '/' : ''}${to}.g4tx`] = renameTex(await packBytes(f), mf.c, to);
    }
    const key = `${o.key.slice(0, 3)}_${state.uid}_${code}`;
    tech += `\n# ${s.name}: copy of ${o.n.en} (${o.key})\n[[VRFW.HissatsuAuraCommand]]\nid = "${key}"\nfrom = "${o.key}"\nmanual = true\ncells = { name_text = ${nameId}, desc_text = ${descId}, aura_chara = ${hex32(crc32(code))}${extra} }\ncharas = []\n` + (linkId ? `\n[[VRFW.HissatsuAura]]\naura = "${key}"\ntechnique = "${MOD}.${linkId}"\n` : '');
    loops += `\n[[add]]\nid = "${key}"    # ${s.name}\nauras = ["${key}"]\nlike = "${LOOP_FROM[o.key] || o.key}"\n`;
    sold.push(`\n[[edit.sell]]\nprice = { "VR.Currency.Passion_Points" = ${s.price} }\nstock = 1\nitems = ["${key}"]    # ${s.name}\n`);
    // its armour (Armed): the original armour's meshes with a recoloured texture, an armed form wearing it, its transform
    if (armF) {
      const af = armF;
      {
        nArmour++;
        const ka = 'ka' + spiritNum(s), at = await readTexture(af);
        const ag = colourGroups(texSmall(at.d, at.mains, 512), s.armour.k), afn = recolourer(ag, alignTargets(ag, s.armour.t, s.armour.s));
        if (afn) recolourMains(at.d, at.mains, afn);
        out.bins[`assets/chr/_armd/${ka}/${ka}_10.g4tx`] = at.d; out.codes.add(ka);
        // its outline (in the meshes, not the texture): own copies of the meshes with the new colour, unless it is kept
        const rowsA = crRows[o.armed.ka], meshOf = {};
        if (s.armour.line !== 'keep') {
          const got = await armourMeshes(o.armed.ka), mds = Object.keys(got || {}), sl = got ? outlineSlots(got[rowsA[0][0]].md) : [];
          if (sl.length) {
            const hex = /^#/.test(s.armour.line || '') ? s.armour.line : autoOutline(outlineHex(sl[0].c), ag, alignTargets(ag, s.armour.t, s.armour.s));
            if (hex.toLowerCase() !== outlineHex(sl[0].c).toLowerCase()) for (const m of mds) {
              const nm = m.split('/').at(-1).split(o.armed.ka).join(ka);
              out.bins[`assets/chr/_armd/${ka}/${nm}`] = setOutline(got[m].md, hex);
              out.bins[`assets/chr/_armd/${ka}/${nm.replace(/\.g4md$/, '.g4mg')}`] = got[m].mg;
              meshOf[m] = `_armd/${ka}/${nm}`;
            }
          }
        }
        looks += `\n[[VRFW.LookClothes]]\nid = "${ka}"    # ${s.name}'s armour (copy of ${o.armed.ka})\nrows = [\n` + rowsA.map(r => '  [' + [meshOf[r[0]] || r[0], `_armd/${ka}/${ka}_10.g4tx`, ...r.slice(2)].map(x => typeof x === 'string' ? tstr(x) : String(x)).join(', ') + '],\n').join('') + ']\n';
        const an = `sp_${state.uid}_${code}_armed`, card = hex32(crc32(`${MOD}.${an}_card`));
        chars += `\n[[add]]\nid = "${an}"    # the armed form of ${s.name}\ntemplate = "${o.armed.chara}"\nbattle = false\n[add.base_row]\nid = ${hex32(crc32(`${MOD}.${an}`))}\nname = "evt_${ka}"\n[add.new_model]\nid = ${hex32(crc32(`${MOD}.${an}_model`))}\nfrom = "${o.armed.chara}"\n[add.new_model.cells]\nclothes = ${hex32(crc32(ka))}\nshoes = 0\ngloves = 0\nforce_kit = 1\n[[add.cards]]\nid = ${card}\n`;
        const akey = `was_${state.uid}_${code}`;
        tech += `\n# ${s.name}'s armed form\n[[VRFW.HissatsuAuraCommand]]\nid = "${akey}"\nfrom = "${o.armed.key}"\ncells = { name_text = ${nameId}, desc_text = ${descId}, aura_chara = ${hex32(crc32(code))}, chara_param = ${card}${el ? `, element = ${ELEMENT_NUM[el]}` : ''}${clone.ev81 ? `, event = ${hex32(crc32(clone.ev81))}` : ''} }\ncharas = []\n`;
        trans += `\n[[add]]\nid = "${akey}"    # ${s.name}\nkind = "armour"\nsource = { spirit = "${key}" }\ntechniques = { keep_spirit = true }\ntrigger = { cpu = true }\nstats = { mode = "own" }\nlook = { no_uniform = true }\naudio = { voice = "wearer" }\nui = { plate = "armour" }\n` + Object.entries({ de: 'Rüstung', en: 'Armour', es: 'Armadura', fr: 'Armure', it: 'Armatura', ja: 'アームド', pt: 'Armadura', zh_hans: '化身武装', zh_hant: '化身武裝' }).map(([l, t]) => `tag.${l} = "${t}"\n`).join('');
      }
    }
  }
  const words = d => '{ ' + Object.entries(d).map(([k, v]) => `${/^[A-Za-z0-9_]+$/.test(k) ? k : tstr(k)} = ${tstr(v)}`).join(', ') + ' }';
  tech += `\n# the scenes that show them: their own animations (the other mods' words for the same scenes kept)\n`;
  for (const [ev, e] of Object.entries(env)) {
    const o2 = other[ev] || { tag: {}, snd: {} };
    // a copied scene has no environment row of its own: `from` gives it its source scene's (VRFW: «give `from`»)
    tech += `\n[[VRFW.HissatsuEventEnv]]\nevent = "${ev}"\n${e.from ? `from = "${e.from}"\n` : ''}tag_words = { set = ${words({ ...o2.tag, ...e.tag })} }\n` + (e.sndOk ? `snd_tag_words = { set = ${words({ ...o2.snd, ...e.snd })} }\n` : '');
  }
  // the game has no name banner for Plasma Shadow DF/GK (k000730/k000750, no files of their own): drawn on Plasma Shadow SH's (k000740), one per language
  const shTf = spiritTelop({ code: 'k000740' }), fam0 = fontStack('rum');
  if (shTf) for (const code of ['k000730', 'k000750']) {
    const o = SPIRITS.find(x => x.code === code); if (!o) continue;
    out.bins[`assets/gamedata/menu/obj/soccer10_01_${code}.objbin`] = replaceAll(await packBytes(shTf.obj), 'k000740', code);
    for (const [l, f] of shTf.tex) {
      const name = o.n[l || 'ja'] || o.n.en, t = await readTexture(f), info = G4TX.dds(t.d, t.e);
      if (info.w !== TELOP_W || info.h !== TELOP_H) continue;
      await document.fonts.load(`400 250px ${fam0}`, name);
      const c = document.createElement('canvas'); c.width = TELOP_W; c.height = TELOP_H; drawTelop(c, name, o.el, fam0, '400', 1);
      G4TX.replaceEntry(t.d, t.e, c.getContext('2d').getImageData(0, 0, TELOP_W, TELOP_H).data);
      out.bins[`assets/menu/220_img/telop_waza/${l ? l + '/' : ''}${code}.g4tx`] = renameTex(t.d, 'k000740', code);
    }
  }
  const any = mine.length > 0;
  out.files[`${HD}/technique_colours_spirits.toml`] = any ? tech : '';
  out.files[`${HD}/technique_colours_spirits.effects.toml`] = nFixed || nFx ? fx : '';
  out.files[`${HD}/technique_colours_spirits.animations.toml`] = nFixed || nAnims ? anims : '';
  out.files[`${HD}/technique_colours_spirits.texts.toml`] = any ? rows : '';
  out.files[SPIRIT_LOOPS] = any ? loops : '';
  out.files['Characters/technique_colours_spirits_models.toml'] = any ? chars : '';
  // the armours (Armed): their looks, and the transforms (Victory Road Deluxe's armour_wearers gives them to every bearer)
  out.files[`${HD}/technique_colours_spirits.looks.toml`] = nArmour ? `type = "VRFW.Look"\nschema = 2\n# each armour copy: one row per body group, the copy's recoloured texture\n${looks}` : '';
  out.files['Techniques/Transforms/technique_colours_armours.toml'] = nArmour ? `type = "VRFW.Transform"\nif_mod = "VictoryRoadDeluxe"\nread_order = "4VictoryRoadDeluxe"\nschema = 2\n# the armed form of each keshin copy (its armed command is in technique_colours_spirits.toml)\n${trans}` : '';
  out.files[SPIRIT_SHOP] = any ? `type = "VRFW.Shop"\nif_mod = "VictoryRoadDeluxe"\nread_order = "4VictoryRoadDeluxe"\n# the keshins and totems, sold in Victory Road Deluxe's Training Shop\n\n[[edit]]\nid = "VictoryRoadDeluxe.training_shop"\n${sold.join('')}` : '';
  out.files['Items/Shop/Merges/technique_colours_spirits.toml'] = '';   // the shop's file up to VRFW 0.4.3
  return out;
}
// the copies' files of earlier runs that are not in the mod any more (their code is not used now)
async function spiritCleanup(codes, telops = new Set(), written = null) {
  const own = n => /^(k|a|ka)6\d{5}/.test(n), gf = (...parts) => [...GFD, ...parts.map(p => p.replace(/^_/, ''))];
  const clean = async (parts, test) => { let d; try { d = await dirAt([MOD, ...parts]); } catch (e) { return; }
    const drop = []; for await (const [n] of d.entries()) if (test(n)) drop.push(n); for (const n of drop) await d.removeEntry(n, { recursive: true }); };
  for (const dir of ['_keshin', '_waza', '_armd']) await clean(gf('chr', dir), n => own(n) && !codes.has(n));
  // in an armour's folder: the mesh copies of an outline now kept as in the game
  if (written) for (const ka of codes) if (/^ka/.test(ka)) await clean(gf('chr', '_armd', ka), n => /\.g4m[dg]$/.test(n) && !written.has(`assets/chr/_armd/${ka}/${n}`));
  for (const dir of ['aura_fs', 'aura_soul']) await clean(gf('menu', '200_icon', '10_icon_chr', dir), n => own(n) && !codes.has(n.replace(/_l\.g4tx$/, '')));
  // the banners: a copy's own (soccer10_01_a605002) and a totem's move's (soccer10_01_whs02690_a605002)
  const noBanner = n => { const m = n.match(/^(?:soccer10_01_)?(wh[a-z]\d{5}_)?([ka]6\d{5})\.(?:objbin|g4tx)$/); return m && !(m[1] ? codes : telops).has(m[2]); };
  await clean(gf('gamedata', 'menu', 'obj'), noBanner);
  for (const l of TELOP_LANGS) await clean(gf('menu', '220_img', 'telop_waza', ...(l ? [l] : [])), noBanner);
  let ev; try { ev = await dirAt([MOD, ...gf('event')]); } catch (e) { return; }
  for await (const [g, gh] of ev.entries()) if (gh.kind === 'directory') for await (const [sc, sh] of gh.entries()) if (sh.kind === 'directory') {
    // a code no longer used, or a scene it is no longer in (another element: the old element's summon)
    // (and the original's motion under its own code in another element's summon, no longer written)
    const drop = []; for await (const [n] of sh.entries()) { const m = n.match(/_((k|a)\d{6})_s\d\d/); if (!m) continue;
      const own = /^(k|a)6/.test(m[1]), gone = written && !written.has(`assets/event/${g}/${sc}/${n}`);
      if (own ? !codes.has(m[1]) || gone : gone) drop.push(n); }
    for (const n of drop) await sh.removeEntry(n);
  }
}
const SPIRIT_SHOP = 'Items/Shop/technique_colours_spirits_shop.toml';
const SPIRIT_LOOPS = `${HD}/technique_colours_spirits.menu_loops.toml`;
// the ones that borrow another's idle animation in Victory Road Deluxe (its `menu_animation`): VRFW follows `like` only once
const LOOP_FROM = { wks00720: 'wko00721', wkd00722: 'wko00721', wkk00723: 'wko00721', wks02050: 'wks00760' };
const SPIRIT_FILES = [SPIRIT_SHOP, SPIRIT_LOOPS, `${HD}/technique_colours_spirits.toml`, `${HD}/technique_colours_spirits.effects.toml`, `${HD}/technique_colours_spirits.animations.toml`, `${HD}/technique_colours_spirits.texts.toml`, 'Characters/technique_colours_spirits_models.toml', 'Items/Shop/Merges/technique_colours_spirits.toml', `${HD}/technique_colours_spirits.looks.toml`, 'Techniques/Transforms/technique_colours_armours.toml'];
async function writeBin(path, bytes) { const parts = path.split('/'), d = await dirAt(parts.slice(0, -1), true), f = await d.getFileHandle(parts.at(-1), { create: true }), w = await f.createWritable(); await w.write(bytes); await w.close(); }
applyLang();
