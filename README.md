# Technique Colours – recoloured special moves for Inazuma Fantasy

**English** · [Português](#português) · [Español](#español)

Technique Colours is a small app that runs in your browser, on your own PC. With it you make **new special moves** for *Inazuma Eleven: Victory Road* with the **Inazuma Fantasy** mod: copies of the game's moves with their effect in **another colour** and a **name of your own**. They are sold in Inazuma Fantasy's **Technique Shop**. Since 2.0 it also makes **recoloured keshins and totems**, sold in the **Training Shop**. The game's own moves, keshins and totems stay as they are.

- **Any move of the base game:** shots, dribbles, blocks and saves (908 moves).
- **Colour:** pick a colour, then fine-tune saturation, brightness, lightness and how much the whites take the colour. White, grey and black take the colour out of the move. **Keep warm colours** leaves the gold, yellow, orange and red parts (golden glows, sparks) as they are.
- **Colour groups:** 534 moves have parts of 2 or 3 colours (Cross Fire's fire and ice, Gungnir's purple and blue…). Each part can take the move's colour, a colour of its own, or keep the original.
- **Black, grey and white parts:** in 16 dark moves (Negative Feedback, Dark Matter, Shadow Ray, Black Ash, Shadow Stitch, Shadow Catch, Black Magic, Black Dawn, Shadow Swarm, Heavenly Tianlong, Song of the Three Kingdoms, Werewolf Howl, Bloodsucker Bite, Silent Inkstroke, Doppelganger and Shadow Empress) the black parts can also take a colour, and in some the grey or white ones too.
- **3D figures and other effects:** the dragons, giants and other figures of the cut-ins, and their other effects (like Lancelot's sword), take the move's colour, a colour of their own, or keep theirs.
- **Video preview:** load the move's video from the [official encyclopedia](https://zukan.inazuma.jp/en/skill/) and watch your colours on it (a guide: in the game only the move's effects change).
- **Shot trail:** a copied shot gets the game's trail of its element (the glow around the flying ball) in the move's colour, in a colour of its own, or the normal one.
- **TP and power:** keep the original's, or pick a step of the game's own scale, from 50 TP / 50 power to 120 TP / 140 power.
- **Original colours:** tick it to keep every colour of the original and change only the name, the price, the element or the power.
- **Element and price:** keep the original's element or choose another one; set the price in tokens (the app suggests the price the shop asks for the game's moves of that power).
- **A tab of their own in the shop:** your moves are listed together in a tab of the Special Moves shop named after your mod, each with a book of its kind (shot, dribble, block, keeper).
- **The name in the cut-in:** your name is drawn by itself in one of the 59 banner styles of Enhanc3's Telop Maker: the game's style of the move's element (**Automatic**) or any other from the list. You can also use one of 7 other fonts, a font file of your own or a PNG of yours.
- **Names in other languages:** give a move, keshin or totem its own name in any of the game's 9 languages, each with its own font or PNG for the banner; the languages left empty take the main name.
- **Keshins and totems:** recoloured copies of the game's 156 keshins and totems (shot, offence, defence and keeper ones), see [below](#keshins-and-totems).
- **Several mods:** make more than one mod with **+ New** (each in its own folder, switched on or off on its own).
- **Languages:** English, Portuguese and Spanish.

Each new move keeps the original's animation, and its power and TP unless you pick another step. If you don't like one, just don't use it, or delete it in the app.

## Keshins and totems

In the **Keshins & totems** tab you make a copy of a keshin or totem in colours of your own:

- **Colour groups:** the app splits its texture into the colours it is painted with (2 to 8 groups); each group keeps its colour or takes a new one, and the shading stays. A preview shows the texture and the icon before and after.
- **Name, price and element:** another element also changes the scene it is summoned in (and its Armed scene), as in the game.
- **The name when it is summoned:** drawn like the moves' names, in the style or font you choose.
- **Armed armour:** in colours of its own; with Victory Road Deluxe any player who has the keshin can wear it. The outline keeps the game's colour (the body-group meshes are inside Victory Road Deluxe's package). Not for the Black Queen and Black King.
- **Its move:** **Customise its move…** opens the move editor for the keshin's move (colours, name, element, TP and power). The copy of the keshin appears in the whole cut-in, and the move comes with the keshin (it is not sold).

The copies are sold in Inazuma Fantasy's **Training Shop**.

**The `pack` folder.** A copy is made from the game's own files of that keshin or totem: its model, texture, animations, icon and name banner (and its Armed armour). They come in the zip, in the **`pack`** folder (one folder per keshin or totem, with the game's `common` and `dx11` folders inside). Connect it with **Choose the folder of the keshin and totem files…**, under the mods folder; the app remembers it. Only the files of the keshins and totems you make are copied into your mod.

## Download and use

1. Go to [**Releases**](../../releases) and download `TechniqueColours-2.7.zip`.
2. **Unzip it** where you like, for example in `C:\Games`. Do **not** unzip it inside the game's `mods` folder (the app is not a mod), nor inside Program Files (see below).
3. Open **Technique Colours.bat** (it opens the app in Microsoft Edge and creates a `mods` folder next to it). While the app is open, the bat links the mods you make into the game's `mods` folder (an Inazuma Fantasy update deletes the game's `mods` folder; yours stay in the app's).
4. In the app click **Choose the app's mods folder…** and choose the `mods` folder **next to the app** (not the game's). Then paste the game's `mods` folder (the one next to `nie.exe`) in the box that appears and click **Save the folder**. Mods made with an older version (copy them into the app's `mods` folder first) are listed when you choose the folder: choose each one and click **Generate the mod** to update it.
5. Search the original move on the left, choose its colour, name and price, and click **Create move**. Repeat for as many as you like.
6. For keshins and totems: click **Choose the folder of the keshin and totem files…** and choose the `pack` folder that came in the zip, open the **Keshins & totems** tab, choose one, its colours, name and price, and click **Create**. The app remembers both folders. Next time they come back by themselves, or with one click on **Reconnect**.
7. With the game closed, click **Generate the mod**. Then switch on **Technique Colours** on the launcher's Mods page. Your moves are in the Technique Shop, your keshins and totems in the Training Shop.

The app only writes inside its own `mods` folder (`mods\TechniqueColours` and the mods you make with **+ New**). Nothing leaves your computer. After generating, you can delete the app's folder: everything lives in the mod.

Before you delete a move in the app, take it off the players who learned it.

> **Program Files:** Edge and Chrome do not let a page open folders inside `Program Files`, `Program Files (x86)`, `Windows` or `AppData`. Keep the app (with its `mods` folder) outside them, for example in `C:\Games`. The game can stay where it is: the app links its mods into the game's `mods` folder.

### Requirements

- Windows with Microsoft Edge (it comes with Windows) or Google Chrome. The app uses the browser's File System Access API.
- Inazuma Fantasy 0.6.0 or newer installed (game v7.3.1), with Victory Road Deluxe (the shops).
- Do not use online play or cross-save with mods.

## How it works

For each move the app writes, in VRFW's formats:

1. a recoloured copy of the move's effect object (`[[recolor]]` with `copy`, textures, materials, vertex colours and particles; grey pixels stay as they are, since many effects use grey textures as masks; a part of its own colour is a `per_texture` entry), and copies of its other effect objects and 3D figures (these with their row in the game's model table, `VRFW.character`);
2. its own cut-in(s), copied from the original's (`VRFW.anim`), that load that copy and its own name banner (`[[event_command]]`);
3. the new move (`VRFW.technique`), based on the original, with its own key, element and name (and TP and power, if you picked another step);
4. the name banner (`VRFW.telop_list`), a 1728×352 PNG drawn by the app or your own, plus one for each language with its own name or picture;
5. its row in Inazuma Fantasy's Technique Shop (`VRFW.shop`);
6. its shot trail (shots): a recoloured copy of the game's trail of its element and a `[[shot_aura]]` rule for its key.

For each keshin or totem, it writes copies of its files under a code of the mod's own (the method of Atelier Inazuma: only the entry names of the packs change; the texture is recoloured and re-encoded to BC7), its model row (`VRFW.Character`), an aura command sold in the Training Shop (`VRFW.Shop.Merge` of Victory Road Deluxe's shops), the tag words of the scenes it appears in (`VRFW.HissatsuEventEnv`) and, if you customise it, its move, whose copied cut-in keeps the keshin (`assigned`). The files go in `Framework/GameFiles` (`VRFW.Game.File`).

The whole mod is checked before anything is written: one wrong line and nothing is written.

A move's internal name and key never come back: a move made after another was deleted is never mistaken for one you already bought.

## For developers

The app is plain HTML and JavaScript, with no dependencies.

| File | What it is |
|---|---|
| `src/page.html` | The page: interface, colour preview, name banner, the mod's files |
| `src/data/techniques.json` | The moves of the base game (names, category, element, power, TP, effect object, cut-ins) |
| `src/fonts/` | The seven fonts of «Drawn with the app's own letters» (the default is Enhanc3's style of the move's element, «Automatic: the game's style of its element»; their licences and authors in `src/fonts/FONTS.txt`) |
| `src/data/texture_groups.json` | The colour groups of each move's textures (names and hues only) |
| `src/data/visibility.json` | The cut-ins' clips that show or hide a part of an actor: VRFW's copies lose them (a missing face or 3D model), so a copied cut-in plays the game's own (`gameClips` in `page.html`) |
| `src/spirits.js` | The Keshins & totems tab: colour groups, copies of the files, the mod's files for them |
| `src/telop_styles.js` | The banner styles of Enhanc3's Telop Maker: puts the name in a style and draws it (`tools/check_telop_styles.js` tests it) |
| `src/lib/telop_engine.js`, `src/data/telop_styles.json` | The maker's drawing code, and its styles, textures and letters. `tools/make_telop_styles.py` rebuilds both from a release of the Telop Maker |
| `src/lib/folders.js` | The folders the app remembers, and reconnecting them (the same file in the three apps) |
| `src/lib/codec.js` | BC7 and G4TX (the game's textures), from Custom Kits |
| `src/data/spirits.json`, `src/data/split_scenes.json` | The game's keshins and totems (keys, codes, scenes, linked move, armour), and the move scenes with a success and a failure event |
| `tools/make_spirits.py` | Rebuilds them from `VRFW ids.xlsx` and the aura, model and tag-word tables VRFW builds in its cache |
| `tools/make_techniques.py` | Rebuilds `techniques.json` from VRFW's `VRFW ids.xlsx` |
| `tools/survey_textures.js`, `tools/texture_groups.py` | Rebuild `texture_groups.json` from VRFW copies of the effects with their original textures |
| `src/images/`, `tools/make_icons.py` | The shop tab's icon and the four books of the moves (drawn by the script) |
| `tools/survey_auras.py`, `src/data/auras.json` | The glow auras the cut-ins put on their actors (`au` in `techniques.json`); `tools/check_rim.js` tests the keshins' light ramp recolour |

To build `app/technique-colours.html`, run:

```
python build.py
```

## Credits

- **VRFW**: the framework that makes all of this possible (effect recolours, cut-in copies, name banners, new moves, shops), and the ids workbook the move list comes from.
- **Inazuma Fantasy**: the Technique Shop, and the recoloured moves (the red and blue God Hands) this app follows.
- **Enhanc3**: the Telop Maker (Hissatsu Texture Maker), its banner styles, drawing code and letters (Inazuma Telops HQ, Latin letterforms from Inazuma Custom by Adrian), used with Enhanc3's permission. Japanese names in these styles use **Reggae One** by Fontworks (SIL Open Font License 1.1).
- **Atelier Inazuma** by muku (MIT): the method of copying a keshin's files (pack and icon renaming, ported in `src/spirits.js`) and the cfgbin reader used by `tools/make_spirits.py`; see `src/lib/LICENSE-AtelierInazuma.txt`.
- **Character Reforged** (now inside Victory Road Deluxe): armours for any player, and the `assigned` option of its group summons that keeps a keshin in a copied cut-in.
- **Rum Raisin** by Astigmatic (SIL Open Font License 1.1): one of the seven fonts of «Drawn with the app's own letters». The others: Lilita One, Spicy Rice, Titan One, Bangers (SIL OFL 1.1), Chewy and Luckiest Guy (Apache 2.0); see `src/fonts/FONTS.txt`.

*Inazuma Eleven* and everything from the game belong to LEVEL-5. This is a fan project, not affiliated with LEVEL-5.

## License

[GPL-3.0](LICENSE). You can fork, change and share this project. Copies and changed versions must keep the credits and the same license, and their source code must stay open. If you publish your own version, please let me know by opening an issue. The fonts keep their own licences (SIL OFL 1.1 or Apache 2.0), and the parts from Atelier Inazuma the MIT License.

---

## Português

O Technique Colours é uma app que corre no browser, no teu PC, e cria **técnicas novas** para o *Inazuma Eleven: Victory Road* com o mod **Inazuma Fantasy**: cópias das técnicas do jogo com o efeito **noutra cor** e um **nome teu**. Ficam à venda na **loja de técnicas** do Inazuma Fantasy; as do jogo ficam como estão. Podes escolher o elemento, o preço e o TP e a força (na escala do próprio jogo) e ver as cores no vídeo da técnica. Nas técnicas com partes de várias cores (534, como o fogo e o gelo da Cross Fire), cada parte pode ter a cor da técnica, uma cor própria ou manter a original; em 16 técnicas escuras (como a Matéria Escura ou a Recepção Negativa) as partes pretas também podem ganhar cor, e nalgumas as cinzentas ou as brancas; o mesmo nas figuras 3D (dragões, gigantes…) e nos outros efeitos. A app desenha o nome na animação sozinha, num dos 59 estilos do Telop Maker do Enhanc3 (usados com autorização do Enhanc3): o estilo do jogo para o elemento (**Automático**) ou outro da lista. Também podes usar uma de 7 letras da app, um ficheiro de letra ou um PNG teu, e podes fazer vários mods com **+ Novo**. Nos remates, a cópia também fica com o rasto da bola recolorido. A app está em inglês, português e espanhol.

**Keshins e totens (novo na 2.0):** no separador **Keshins & totems** fazes cópias das 156 keshins e totens do jogo com cores tuas (a textura é dividida nas suas cores e cada uma muda ou fica), nome, preço, elemento (muda também a cena de invocação), o nome no ecrã ao invocar e a armadura do Armed com cores próprias (com o Victory Road Deluxe, qualquer jogador a pode usar; o contorno fica com a cor do jogo). Em **Personalizar a técnica…** a técnica da keshin também ganha cores, nome, elemento e TP/força próprios, com a cópia da keshin na animação. Em **Nome noutras línguas**, cada técnica, keshin ou totem pode ter nome, letra ou PNG próprios em cada uma das 9 línguas do jogo. Ficam à venda na **Training Shop**. As cópias são feitas a partir dos ficheiros do jogo de cada keshin ou totem (modelo, textura, animações, ícone), que vêm no zip, na pasta **`pack`**: liga-a em **Escolher a pasta dos ficheiros das keshins e totens…** (a app lembra-se dela).

**Separador próprio na loja (novo na 2.2):** as tuas técnicas ficam juntas num separador da loja de técnicas com o nome do teu mod, cada uma com o livro do seu tipo. A app sugere também um preço, o que a loja pede pelas técnicas do jogo com a mesma força.

Para usar:
1. Em [**Releases**](../../releases), descarrega o `TechniqueColours-2.7.zip` e **descomprime-o** (por exemplo em `C:\Games`; **não** dentro da pasta `mods` nem dentro de Program Files).
2. Abre o **Technique Colours.bat** (cria a pasta `mods` ao lado dele e, com a app aberta, liga os teus mods à pasta `mods` do jogo). Na app, escolhe a pasta **mods ao lado da app** (não a do jogo), cola a pasta `mods` do jogo (a do `nie.exe`) na caixa e carrega em **Guardar a pasta**. Os mods feitos com uma versão antiga aparecem numa mensagem: escolhe cada um e carrega em **Gerar o mod** para o atualizar.
3. Procura a técnica original, escolhe a cor, o nome e o preço e carrega em **Criar técnica**.
4. Para keshins e totens: em **Escolher a pasta dos ficheiros das keshins e totens…** escolhe a pasta `pack` que vem no zip, abre o separador **Keshins & totems**, escolhe uma, as cores, o nome e o preço e carrega em **Criar**. A app lembra-se das duas pastas. Da próxima vez voltam sozinhas ou com um clique em **Religar**.
5. Com o jogo fechado, carrega em **Gerar o mod** e liga o **Technique Colours** no launcher.

Precisas do Inazuma Fantasy 0.6.0 ou mais recente (jogo v7.3.1) com o Victory Road Deluxe, e do Edge ou do Chrome. Antes de apagar uma técnica na app, tira-a aos jogadores que a aprenderam. Não uses jogo online nem cross-save com mods.

> **Program Files:** o Edge e o Chrome não deixam uma página abrir pastas dentro de `Program Files`, `Program Files (x86)`, `Windows` ou `AppData`. Mantém a app (com a pasta `mods` dela) fora delas, por exemplo em `C:\Games`. O jogo pode ficar onde está: a app liga os mods dela à pasta `mods` do jogo.

## Español

Technique Colours es una aplicación que funciona en el navegador, en tu PC, y crea **técnicas nuevas** para *Inazuma Eleven: Victory Road* con el mod **Inazuma Fantasy**: copias de las técnicas del juego con el efecto **en otro color** y un **nombre tuyo**. Se venden en la **tienda de técnicas** de Inazuma Fantasy; las del juego quedan como están. Puedes elegir el elemento, el precio y el TP y la potencia (en la escala del propio juego) y ver los colores en el vídeo de la técnica. En las técnicas con partes de varios colores (534, como el fuego y el hielo de Fuego cruzado), cada parte puede tener el color de la técnica, un color propio o mantener el original; en 16 técnicas oscuras (como Carga negativa o Recepción negativa) las partes negras también pueden tener color, y en algunas las grises o las blancas; lo mismo en las figuras 3D (dragones, gigantes…) y en los otros efectos. La aplicación dibuja sola el nombre en la animación, en uno de los 59 estilos del Telop Maker de Enhanc3 (usados con permiso de Enhanc3): el estilo del juego para el elemento (**Automático**) u otro de la lista. También puedes usar una de las 7 letras de la app, un archivo de fuente o un PNG tuyo, y puedes hacer varios mods con **+ Nuevo**. En los tiros, la copia también tiene la estela del balón recoloreada. La aplicación está en inglés, portugués y español.

**Keshins y tótems (nuevo en 2.0):** en la pestaña **Keshins & totems** haces copias de las 156 keshins y tótems del juego con colores tuyos (la textura se divide en sus colores y cada uno cambia o se queda), nombre, precio, elemento (cambia también la escena de invocación), el nombre en pantalla al invocar y la armadura del Armed con colores propios (con Victory Road Deluxe, cualquier jugador puede llevarla; el contorno queda con el color del juego). En **Personalizar la técnica…** la técnica de la keshin también tiene colores, nombre, elemento y PT/potencia propios, con la copia de la keshin en la animación. En **Nombre en otros idiomas**, cada técnica, keshin o tótem puede tener nombre, fuente o PNG propios en cada uno de los 9 idiomas del juego. Se venden en la **Training Shop**. Las copias se hacen a partir de los archivos del juego de cada keshin o tótem (modelo, textura, animaciones, icono), que vienen en el zip, en la carpeta **`pack`**: conéctala en **Elegir la carpeta de los archivos de keshins y tótems…** (la aplicación la recuerda).

**Pestaña propia en la tienda (nuevo en 2.2):** tus técnicas quedan juntas en una pestaña de la tienda de técnicas con el nombre de tu mod, cada una con el libro de su tipo. La aplicación sugiere también un precio, el que la tienda pide por las técnicas del juego con la misma potencia.

Para usarla:
1. En [**Releases**](../../releases), descarga `TechniqueColours-2.7.zip` y **descomprímelo** (por ejemplo en `C:\Games`; **no** dentro de la carpeta `mods` ni dentro de Program Files).
2. Abre **Technique Colours.bat** (crea la carpeta `mods` a su lado y, con la app abierta, enlaza tus mods con la carpeta `mods` del juego). En la app, elige la carpeta **mods junto a la app** (no la del juego), pega la carpeta `mods` del juego (la de `nie.exe`) en la casilla y pulsa **Guardar la carpeta**. Los mods hechos con una versión antigua aparecen en un mensaje: elige cada uno y pulsa **Generar el mod** para actualizarlo.
3. Busca la técnica original, elige el color, el nombre y el precio y pulsa **Crear técnica**.
4. Para keshins y tótems: en **Elegir la carpeta de los archivos de keshins y tótems…** elige la carpeta `pack` que viene en el zip, abre la pestaña **Keshins & totems**, elige una, los colores, el nombre y el precio y pulsa **Crear**. La aplicación recuerda las dos carpetas. La próxima vez vuelven solas o con un clic en **Reconectar**.
5. Con el juego cerrado, pulsa **Generar el mod** y activa **Technique Colours** en el launcher.

Necesitas Inazuma Fantasy 0.6.0 o más reciente (juego v7.3.1) con Victory Road Deluxe, y Edge o Chrome. Antes de borrar una técnica en la aplicación, quítasela a los jugadores que la aprendieron. No uses el juego en línea ni cross-save con mods.

> **Program Files:** Edge y Chrome no dejan que una página abra carpetas dentro de `Program Files`, `Program Files (x86)`, `Windows` o `AppData`. Mantén la aplicación (con su carpeta `mods`) fuera de ellas, por ejemplo en `C:\Games`. El juego puede quedarse donde está: la app enlaza sus mods con la carpeta `mods` del juego.
