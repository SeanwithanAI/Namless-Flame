# The Nameless Flame — notes for Claude Code

A 2D soulslike metroidvania written in plain JavaScript on a single `<canvas>`. No framework,
no bundler, no runtime dependencies. `build.sh` concatenates `game/src/*` in a fixed order into
`desktop/app/index.html`, which is both the browser build and the page Electron loads.

Read `docs/NEXT_SESSION.md` first (current state, the owner's decisions, next steps), then `docs/DESIGN.md` before changing story, bosses or progression. The twist (the player is
Prince Varek, not the hero) must stay hidden until the castle; hints escalate slowly by region.

## Build and check

    ./build.sh                                   # always rebuild after editing game/src
    node tools/validate.js                       # map rows and room edges line up
    node tools/reach.js                          # what is reachable with no abilities / double jump / dash
    node tools/lorepos.js                        # every lore object lands on a floor
    node tools/playtest.js                       # headless: renders every room, fights every boss (Take and Spare)
    python3 tools/playtest.py                    # older Python version (needs Python playwright)
    node tools/feel.js                           # combat feel: frames between actions (cancel windows, buffer)
    node tools/gallery.js [out.png] [scale] [rows]  # every character in key poses, enlarged, for art review
    node tools/agent.js run [report.md]          # a combat bot plays Chapter I in order and writes a balance/bug report
    node tools/agent.js serve [port]             # headless game you drive over HTTP (/state, /act, /eval), for AI agents
    python3 tools/gen_ch2.py                     # regenerate the Chapter II room maps (REACH_ROOM=id node tools/reach.js shows what is reachable)
    python3 tools/gen_ch3.py                     # regenerate the Chapter III room maps
    python3 tools/gen_ch4.py                     # regenerate the Chapter IV (Castle Varek) room maps; the bell-chamber's east gate is drawn in gen_ch3.py
    node tools/economy.js [--json out.json]      # progression budget along the route; expected saves for agent.js bosses (EXPECT=)
    node tools/achievements.js                   # Steam achievement icons (steam/achievements/, 256px) and docs/STEAM_ACHIEVEMENTS.md
    node tools/itch.js                           # store images (itch/: 630x500 cover, 1280x720 banner, 1920x1080 screenshots), also used by README.md; see docs/ITCH.md

`window.__api` and `window.__G` expose internals for the playtest; keep them.

Android: `android/` is a WebView app that loads the same `index.html` (copied into its assets at build time).
`android/build-apk.sh` builds it locally (JDK 17+, Gradle 8.9+, Android SDK); the GitHub workflow builds it on every push
and publishes `NamelessFlame-android.apk` with the Windows build. It is signed with `android/app/sideload.p12` so each
new APK installs over the last one (saves kept); a Play Store release needs its own private key.

## Source files (concatenated in this order, all share one scope)

| File | Responsibility |
|---|---|
| `shell_top.html` | Page shell and CSS; opens an IIFE. |
| `00a_core.js` | Constants, view sizing (`VW`/`VH`/`UW`/`UH`/`RS`), transforms (`wT` world, `vT` virtual screen, `uiT` UI), settings (`SET`), input with rebinding and pad-type detection, mouse UI hit areas. |
| `00b_audio.js` | WebAudio setup (`Snd`), sound effects (`SFX`). |
| `00c_parts.js` | Particles. |
| `00d_font.js` | Built-in 5×7 pixel font (`txt`, `wrapText`, `textW`), panels, button glyphs (`drawGlyph`), rich text with `{action}` tokens (`richTxt`). |
| `00e_music.js` | Score engine and the soundtrack (`SCORE`, `INST`, `Music`), area ambience (`Amb`). Scores with `sync:1` drop to silence on a boss's telegraphed attack and come back with a hit on its impact (`Music.drop/impact/phase`, driven by `SYNC` in 60_game.js). Notation: `"D4:4 F4:4 E4:8"`, chords `"D3+F3+A3:16"`, rests `r:8`, hits `X:4`; lengths in 16th steps. |
| `10_world.js` | Room maps (ASCII), room parsing, collision (`tileAt`, `moveEntity`). |
| `20_art.js` | Area palettes, parallax backgrounds, organic terrain prerender, lighting, sprite compositor (`sprite()` draws at 2× and outlines), humanoid rig, all character drawing. |
| `30_entities.js` | Player (movement, combat, block/parry, talents), weapons, regular enemies, projectiles, hazards. |
| `35_arts.js` | Ember Arts: the twelve active skills (`ART_DO`: duration, air use, i-frames, start/update/end), their projectiles and rings, the player pose (`artPose`) and HUD icons (`artIcon`). Data (name, cost, cooldown, damage) is `ARTS` in 50_story.js. |
| `40_bosses.js` | Boss base class (kneel → mercy flow, parry stagger, two or three phases) and all eighteen bosses (Aldren adds a last stand at 10%). New Game+ scaling: `BOSS_NG`, `ENEMY_NG`, `NG_DMG`. Heroic echoes: `makeHeroic`, `HEROIC_HP/DMG/SPD`, the echo strike (`spawnEcho`, drawn through `G.ghost` in `sprite()`). |
| `50_story.js` | All text: lore, NPC dialogue by story stage, journal data, boss lines, rewards, talents, intro, tutorial prompts, the memories (`VISION`…`VISION4`), the three endings (`ENDINGS`) and the credits (`CREDITS`). |
| `55_life.js` | Critters (fireflies, rats, birds, moths, bats) and reactive grass. |
| `58_touch.js` | Touch controls (phones, tablets, the Android app): d-pad, action buttons, taps as clicks in menus, touch button prompts, the Android back/pause hooks, and the Android app's native controller (`__androidPad`); touch controls hide while a controller is connected. |
| `60_game.js` | Game state `G`, save slots, rooms/camera, boss flow, every UI screen (dialog, menus, options, talents, journal, map, slots, title), update/draw loop. The finale: `startReveal`, `G.lowerSword`, `finale`, `CreditsUI`, `afterEnding`, `newGamePlus`; per-boss fight music in `BOSS_MUSIC` (a theme per chapter: 'boss', 'boss2', 'boss3', 'boss4', and 'finale' for Aldren). |
| `shell_bot.html` | Closes the IIFE. |

## Conventions

- World units: tiles are 16 px; the camera shows `VH` (200/234/270) virtual pixels of height.
  UI is drawn in UI units, 540 tall (`UH`), width `UW` follows the aspect ratio. Use `uiT()`.
- Map legend is at the top of `10_world.js` (enemies: h husk, d hound, a archer, c crow, k Loyalist, g Fallen Dawnguard, w Toll-Warden, e Ember Wisp, s Drowned Deckhand, q Choir Acolyte, l Lamprey, u Dawnguard Sentry, m Penitent, f White Wolf, r Rime Wraith, x Dawnguard Pathfinder, p Dawnguard Paladin; ~ deep water, O grapple ring, Y ice wall, Z freezing wind). Gated ledges are 5+ tiles (double jump); normal steps are at most 3.
  Single jump peaks at about 55 px and double jump at about 100 px. Re-run `tools/reach.js` after changing jump physics or maps.
- Combat timings (roll length, cancel windows, stamina delay) are the named constants at the top of `30_entities.js`; the input buffer is `BUF_T` in `00a_core.js`.
  Assist settings live in `SET` (`dmgTaken`, `foeSpeed`, `parryWide`, `keepAsh`); enemies, bosses, projectiles and hazards run on `edt`, the player on real time.
- Character art is procedural. Build shapes from `tseg` (tapered, shaded limb), `strand` (curling hair, mane, tatters), `blob` (smooth closed shape) and `glow` (additive telegraph light), not flat rectangles.
  `sprite()` adds the outline plus a top rim light and a volume pass automatically (`{rim:false}` turns them off). Check changes with `tools/gallery.js`.
  Enemy moves are small state machines in `30_entities.js` (`go(state)`, `safeDash`, `strikeO` for unblockable hits); every attack needs a pose in `drawEnemy`.
- Menus: Pause holds only Resume, Options and Quit. Inventory, Map, Talents and Journal live in `FieldMenu` (sections in `FIELD_TABS`), opened with the map action. Weapons are equipped in the Inventory.
- Text uses the pixel font only. Add new glyphs to `GLYPHS` in `00d_font.js` if you use a new character.
- Player-facing control hints use `{action}` tokens so the correct key or controller button is drawn.
- Lore: add text to `LORE`, a title and visual kind to `LORE_META`, and a placement to `EXTRA_LORE`.
- Saves: `namelessflame_slot_1..3` in localStorage; settings in `namelessflame_settings_v1`.
  New save fields must get defaults in `newSave()` (old saves are merged over it).
- Keep everything working offline; no network requests, no external fonts.
- Never end a line with a `//` comment when code follows it on the same line (minified one-line style): use `/* */`.
  It has silently disabled code here more than once.
- Credits name only **SCreativeStudio** and thank the players; nothing about Claude or AI tools (owner's rule).
- True ending (*Ash and Dawn*): Saint Elda and Lady Isolde spared and at least half of the other guardians (`mercyMet`).
- Achievements: defined once in `ACH` (50_story.js; `id` is the Steam API name, `hidden` ones never spoil the twist), checked in
  `ACH_TEST` or given with `Ach.give(id)` (60_game.js), stored per player in `namelessflame_achievements_v1`, shown in the field
  menu and on the title. On Steam, `desktop/main.js` unlocks the same names through steamworks.js. After changing `ACH`, run
  `node tools/achievements.js` and add any new ones in Steamworks (docs/STEAM_ACHIEVEMENTS.md).
