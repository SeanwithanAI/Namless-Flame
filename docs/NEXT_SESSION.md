# Handoff: where The Nameless Flame stands (v0.10.5, 2026-12-03): the whole story is playable

Read this, `CLAUDE.md` and `docs/DESIGN.md` before changing anything.

## Where things are
- **Repo:** `SeanwithanAI/Namless-Flame` (renamed from `CinderWake` on 2026-12-03; GitHub redirects the old address).
  All work since v0.5 is on the branch **`claude/bold-mendel-vwumte`**.
  `main` has v0.4 plus the first v0.5 commit (PR #1 and PR #2 were merged); everything after that is
  only on the branch until it is merged.
- **Play it:** GitHub → Releases → **latest** (Windows): extract the `.zip` and run `The Nameless Flame.exe`,
  or run the portable `.exe`; Android: `NamelessFlame-android.apk`. The *Build Windows and Android apps* workflow rebuilds that release on every push
  (Linux CI builds were dropped at the owner's request). The browser build is `desktop/app/index.html`.
- **Checks:** `./build.sh`, then `node tools/validate.js`, `node tools/reach.js`, `node tools/lorepos.js`,
  `node tools/feel.js`, `node tools/playtest.js` (every room and every boss, Take and Spare),
  and `node tools/gallery.js out.png 4 Brann,Captain` to review character art.
- **Agent harness:** `node tools/agent.js run report.md` has a combat bot play Chapter I (rooms are reached by
  teleport, all fighting is played) and writes deaths, damage taken, draughts used and boss HP left per room.
  `node tools/agent.js serve` runs the game headless and frame-stepped for an AI to drive over HTTP.
  The bot is weaker than a good player: read its numbers as *relative* difficulty between rooms and bosses.

## What the owner has decided (keep to these)
- Death's Gambit is the reference for *feel and readability*, never for copied characters: big bosses with one
  strong silhouette and one glowing accent colour, layered detail, oversized weapons, signature moves tied to lore.
- Combat is "committed but fair": wind-ups commit; recovery, rolls and light hits can be cancelled.
  Light attack (J), heavy attack (H/C, pad Y), rising slash (up + light), plunge (heavy in the air).
  Every unblockable attack shows the red "!" warning; every enemy wind-up has a sound.
- The player has no helmet: ash-white hair with a blue sheen (canon: Varek's hair was dark; death left it ash-white).
  Armour (v0.10) changes the look, adds protection and slows by weight; it never covers the hair or the scarf.
- Talent points come from **Ember Sigils** hidden in the map (7 in Chapter I), not from levels or bosses.
  Talents reset for free at any shrine.
- Pause holds only settings; Map, Talents and Journal are tabs of one field menu (Q/E, LB/RB).
- Opt-in assists exist (damage taken, enemy speed, parry window, keep Ash). Release target: Steam
  (Chapter I as the demo). The twist (the player is Prince Varek) stays hidden until the castle.

## v0.5 so far
Combat feel pass and assists; light/heavy/rising/plunge attacks; tumbling roll; player redesign; organic redraw
of every enemy, villager and boss; fuller enemy movesets; boss overhaul (Brann's flock stampede and hook-reel,
Sallow's lullaby, Ossian's knell and spin, Gnasher's ember breath and frenzy); faster boss music; origin lore for
every foe; Chapter I expansion (Hearth Chapel, Undercroft, Dawnguard Camp, Edmar's Bridge, the Tollgate boss
Captain Garran, three new enemies, Sister Agna); Ember Sigils and talent reset; bigger slash smears, impact
sparks and screen flashes; boss arenas no longer stay sealed after a death; Windows release on GitHub.

## v0.6 so far (Chapter II, the Drowned Coast)
Swimming (deep water `~`; Dive lets you go under) and the grapple (iron rings `O`, the Grapple action, pad L3);
four coast areas with scores and ambience; 16 rooms from the Drowned Strand to the Lantern (`tools/gen_ch2.py`);
enemies Drowned Deckhand, Choir Acolyte, Lamprey, Dawnguard Sentry (hesitates the first time it sees you);
bosses Admiral Morrow (grapple), the Choir Matron (dive), Saint Elda (key mercy, ends the chapter with the second
memory), and the optional Brine Twins and Old Gullet (underwater); NPC arcs for Tobin, Sister Agna and spared bosses;
in-engine boss intro cutscenes (letterbox, camera pan, signature pose, name card) for every boss.
Owner decisions this round: Brann stays at his original difficulty (900 HP; a friend beat him that way); the first
room teaches movement only; the lower-the-sword finale is designed in DESIGN.md (Castle Varek).
**Boss difficulty (owner, 2026-12-02): every boss as hard as Brann** (900 HP, his original form). Measured with
`agent.js bosses` (20 fights each at the expected level: Brann 2, Ossian/Captain 3, Sallow 5, Gnasher 6, Morrow 7,
Matron/Twins 8, Gullet 9, Elda 10): the bot never wins and dies with about 60-70% of the boss's health left, as
against Brann (Gnasher: it dies at the start of his phase 2). **Still to do:** a playthrough by hand; the full-route
bot run for Chapter II (rooms need grapple/swim pathing); ship hull art in the Scuttled Fleet looks like plain rock.

## v0.7 so far (Chapter III, the Frost Peaks; progression; inventory)
- **Chapter III** (14 rooms, `tools/gen_ch3.py`): wall climb (Penitent's Grip, from Abbot Kerrin), the ember shield (from the
  Rimehart Stag: melts ice walls `Y`, turns freezing wind `Z`), enemies Penitent, White Wolf, Rime Wraith, Dawnguard
  Pathfinder; bosses Kerrin, the Stag, Lady Isolde (key mercy; the third memory), optional Hroth and the Hollow
  Sentinel; strong twist hints (never named); Agna's arc; the Chapter III ending points to Castle Varek (built in v0.8).
- **Inventory** is the first field-menu tab: equip weapons there (the swap action is gone), see tools, embers,
  keepsakes, supplies. The journal's Arms tab moved into it.
- **Three-phase bosses** (`phases:3` in BOSSDEF): Sallow, Captain Garran, Saint Elda, Lady Isolde change at 66% and
  33%; phase 3 rests less and adds a move. The boss bar marks the thresholds.
- **Progression** (`tools/economy.js` shows the budget along the route):
  - levels cost `60+30L+1.6L²` Ash; stats give full value for 10 points, less to 20, a little after;
  - talents have five tiers costing 1/1/2/2/3 points (27 for all; the game gives about 20);
  - Cinder Ore (one per boss, three hidden per chapter, some from Pell) reinforces a weapon to +6 at shrines
    (+6% damage a level; level n costs n ore and 150n Ash);
  - Ember Draughts cap at 10; each one past that makes draughts heal 8% more;
  - Pell's stock grows with the story, and he also trades at the Saltmere docks.
- **Boss difficulty** is measured from the state `economy.js` expects at each door:
  `node tools/economy.js --json expect.json`, then `EXPECT=expect.json node tools/agent.js bosses <saves> <boss> 20`.
  Brann is the reference (the bot never beats him and leaves him about 60% alive); the others are scaled to match.

## v0.8 (Chapter IV, Castle Varek; the endings)
- **Castle Varek** (10 rooms, `tools/gen_ch4.py`): from the bell-chamber's east gate (opens once Isolde is beaten) over
  the Rope Bridge to the Castle Gate (shrine, Sister Agna's last visit, Loyalists kneeling "Highness"), the Outer
  Bailey (the new Dawnguard Paladin: shield up, hammer slam with a shockwave, open while the hammer is down), the
  optional Oubliette (sigil, ore, lore; climb the shaft out), the Ramparts, the Steward's Hall, the Portrait Gallery
  (shrine; the covered portrait uncovers after the reveal), the Throne Room, the Wall Stair (shrine), the Broken Wall.
- **Bosses:** Seneschal Corvin (two sabres, knives, a leaping cross-cut; once he calls a guard that never comes, later
  the hearth answers with Ember Wisps). The Crowned Shadow (fights with the player's own moves and weapons, drinks
  draughts you can spill; no mercy choice). Aldren, the Dawnblade: three phases (wings at 66%: blades in a line, homing
  orbs, a dive, Dawnbreak; at 33%: a ring of blades) and a last stand at 10% ("Not yet!"). His fight has its own score
  (`finale`, 170 bpm) that adds a layer per phase.
- **The reveal:** after the Shadow, Aldren walks in, takes off his helm and says "Varek"; the fourth memory (he lowered
  his sword on the wall). It replays on entering the throne room if it was ever cut short.
- **Endings** (`ENDINGS` in 50_story.js): from Aldren's phase 2, after each Dawnbreak he is spent for a moment and you can
  hold Interact to lower your sword: *Ash and Dawn* with enough mercy (Elda, Isolde and half the rest spared), else
  *The Second Fall*. Beating him: Take → *The Tyrant Returns*; Spare → *Ash and Dawn* or *The Second Fall*.
  Then the credits (SCreativeStudio, and thanks to the players; nothing else), then back to the Castle Gate shrine.
  After *Ash and Dawn* Aldren sits on the wall with his helm off.
- **New Game+** (title → New Game+, any slot marked ✦): keeps level, stats, talents, weapons and reinforcement; resets
  guardians, abilities and items; bosses +50% HP, foes +40% HP, damage taken +30% per cycle.
- **Difficulty** (bot, from economy.js's expected state, median boss HP left when the bot dies; it never wins):
  Brann 61%, Isolde 40%, Hroth ~65%, Corvin 67%, the Shadow 72%, **Aldren 82%** (clearly the hardest; the bot
  rarely sees his later phases).

## v0.9 (achievements; the final battle score)
- **38 achievements** (`ACH` in 50_story.js): every boss, the reveal and the three endings (hidden, so they never spoil
  the twist), mercy (spare one / spare all / take all), exploration (sigils, lore, weapons, +6, ten draughts, level 20,
  a capstone) and combat (50 parries, a guardian without being hit, the last fight without a draught, 50 deaths, NG+).
  They are kept per player across slots, listed in the field menu's Achievements tab and on the title screen, and pop
  up when earned.
- **Steam:** `desktop/main.js` unlocks the same API names through steamworks.js (an optional dependency) when Steam
  starts the game, and enables the overlay. **To do in Steamworks:** create the 38 achievements from
  docs/STEAM_ACHIEVEMENTS.md (API names must match, tick Hidden where marked), upload the icons from steam/achievements/,
  publish. Then test once from Steam: a fresh achievement should show Steam's own notification too.
- **Final battle score** (`finale`): 186 bpm, a syncopated kick and backbeat, octave bass, off-beat chord stabs and a
  new lead that climbs to a sharpened leading tone each loop; layers added at 66%, 33% and the last stand.

## v0.9.1 (Android)
- **Touch controls** (`game/src/58_touch.js`) appear on the first touch: d-pad left; Jump, Attack, Roll, Heavy, Block,
  Skill, Heal right (Bow and Grapple once owned; Talk/Rest/Read/Lower only when there is something to do); Map and
  Pause top right. In menus a tap is a click and a Back button sits top left. Prompts show the touch button names.
- **Android app** (`android/`): a full-screen landscape WebView around the same `index.html`; no permissions; back =
  the game's Back/Pause; leaving the app pauses. The workflow builds `NamelessFlame-android.apk` on every push and
  publishes it with the Windows build. Signed with the committed sideload key (fine for sharing; not for the Play Store).
  Controllers (a handheld's built-in pad, e.g. the owner's AYN Thor, or Bluetooth) are read natively in MainActivity and
  passed to the game as a standard pad (`window.__androidPad`, merged in `Input.poll`), because a WebView does not reliably
  expose gamepads; while one is connected the touch controls are hidden and prompts show pad glyphs.
  **Not yet tested on a real device** (only an emulated touch screen): check performance, audio, the button layout, and
  the AYN Thor's button mapping (A/B positions).

## v0.9.0 (release polish; itch.io)
- Fixed: a comment had swallowed the roll-cancel into an attack (since the roll-turn change); restored, and the attack
  faces the held direction. feel.js now prints `never` instead of a misleading number when an action never happens.
- Sprites outline in one pass and are skipped off camera; 'Auto' render quality stops at 4x on phones and tablets.
- A plain error screen (with a way back to the title) replaces a silent freeze if the game ever keeps failing.
- Touch layout scales on 4:3 tablets; with touch controls the boss bar sits at the top. Version shown on the title.
- **itch.io:** the release now includes `NamelessFlame-web.zip` (browser build). `docs/ITCH.md` has the upload steps,
  embed settings and a spoiler-free page description; `itch/` holds the cover and screenshots (`node tools/itch.js`).

## v0.10 (Ember Arts; Heroic Echoes; rebalance; weapons; armour; boss animation; instruments)
- **Ember Arts** (`35_arts.js`, data in `ARTS`): twelve active skills bought with talent points (cost 1/2/3, 23 points for
  all), learned and slotted in the field menu's Arts tab, used with the Art button alone / with up / with down (keys X or ;,
  pad R1 — the bow moved to the right stick press on old pad settings). Cooldowns follow damage (about 1 s per 6 damage,
  never under 4 s); utility arts (Kindle heal, Ward, Rally) are set by their nature. Talents and arts reset together at a shrine.
- **Sigils:** 15 more were placed (8 are Greater Sigils worth 3 points), so collecting every sigil and boss reward gives
  exactly enough points (50) to own every talent (27) and every art (23). `tools/economy.js` shows the budget per boss.
- **Heroic Echoes:** once a chapter's last guardian (Sallow, Elda, Isolde, Aldren) has fallen, any shrine offers that chapter's
  beaten guardians as Heroic echoes: x1.45 health, x1.3 damage, a 12% faster pace, less rest, and the *echo strike*
  (a gold copy of the guardian appears behind you and cuts, or hovers over you and drops). No mercy choice, no story
  effects; dying costs no Ash; the first win pays 1.5x the boss's Ash and 2 Cinder Ore, later wins a little Ash.
  Two achievements (`HEROIC_FIRST`, `HEROIC_ALL`); progress carries into New Game+.
- **Rebalance after arts and the larger talent budget** (bot medians of boss HP left at the expected level, 12 fights):
  Brann 53%, Isolde 52% (HP 6700 -> 7700), Corvin 58%, Shadow 60%, Aldren 68% (HP 16000 -> 19000, dm 7.8 -> 8.4).
  The bot does not use arts, so real players gain more than this shows.
- **Three new weapons**, each with its own combo, heavy, air, rising and plunge attacks, skill, poses and slash effects
  (data in `WEAPONS`, skills in `startSkill`/`skillUpd`, art in `weaponShape`, `playerPose` and `slashFx`):
  - *Saltfangs* (twin daggers; Saltmere Docks, on the east pier): four quick cuts that each land twice (`twin`), a dash-through
    heavy, less Soul per hit; skill *Undertow* flips back and throws three knives.
  - *Rimereaper* (scythe; Hallowmere cloister): wide sweeps that also reach behind, a full-turn third cut and an overhead reap;
    skill *Grave Wind*, a spinning advance.
  - *Forgehands* (ember gauntlets; Pell sells them for 900 Ash after Chapter I): five blows ending in an uppercut, a bursting
    heavy (`boom`), a plunge that sends shockwaves (`plunge.quake`); skill *Ember Burst*.
  `WEAPONS_ALL` now needs all six. `tools/playtest.js` checks every weapon's moves land.
- **Armour with weight classes** (`ARMOUR`/`WEIGHT` in 30_entities.js, looks in `ARMOUR_LOOK` in 20_art.js, worn from the
  Inventory's new Armour section; `s.armour`, `s.armours`). Light keeps rolls quick, medium rolls 8% shorter for +3 stamina,
  heavy rolls 20% shorter for +6 stamina, runs 8% slower and regains stamina 14% slower, but is knocked back and stunned far
  less. Protection takes 6–28% off damage. No helmets: the scarf and ash-white hair always show.
  Traveller's Tunic (start), Ashcloth Wraps (light, longer roll i-frames; Undercroft), Dawnguard Brigandine (medium; the
  Dawnguard Camp), Saltmere Oilskin (light, faster swimming; Drowned Strand), Penitent's Mail (medium, the freezing wind
  bites less; Glacier Cellars), Bellwarden Plate (heavy; Pell, 2400 Ash in Chapter II), Loyalist Plate (heavy; Outer Bailey).
  Achievement `ARMOUR_ALL`. The boss balance numbers above were measured in the tunic.
- Achievement checks can no longer stop the game on a save missing a newer field.
- **Boss animation:** every boss's key poses now pass through in-between frames. `pz(owner,key,value)` (20_art.js) is a
  spring on the owner's own clock: a pose change at the start of a state (the wind-up, or the settle back to rest) eases in
  with a small overshoot and keeps coiling a little while held; a change mid-state (the strike) whips through with
  follow-through. `pzP` eases a humanoid's lean, bob, legs and head; `pzA` an arm. Drawing only, hit timing never changes;
  a still frame drawn twice (gallery, icons) shows the pose asked for, and a Heroic echo has its own springs.
  Hroth's ground slam now raises both fists overhead and drives them down in front of him.
- **Richer instruments** (00e_music.js, still no audio files): `SMP` synthesises samples once into buffers and plays them
  back at a rate, one per four semitones: harp (`pluck`) and a plucked bass layer (`bass`) by Karplus-Strong, a hammered
  piano (`keys`) with stretched partials and two detuned strings, a cast bell with beating partial pairs (`bell`), a drum
  skin with its own modes (`taiko`). Strings, cello, choir and brass are spectra shaped by body resonances or an 'ah' vowel
  (men below middle C, women above), played by a small detuned ensemble spread across the stereo field with a delayed
  vibrato, bow or breath noise, and a scoop into pitch for cello and brass. `IK` matches each voice's loudness to the synth
  it replaced (measured note by note), so the mix stays as it was; CPU is about the same as before because short string
  stabs now stop when their release ends (they used to run 1.6 s). `SMP.warm()` renders the needed samples a few at a time
  after the first input.

## v0.10.1–0.10.2 (the boss music follows the fight, for every guardian)

- **Drops and hits** (00e_music.js `Music.drop/impact/phase/finish/hush`, 60_game.js `SYNC`). Scores marked `sync:1`
  ('boss', which 17 guardians share, and 'finale', Aldren's) react to the guardian.
  - When a boss starts a telegraphed attack (`G.peril` on the boss, or on a part of it such as Odo), the music stops dead
    (a 0.15 s cut with a lowpass sweep). A swell, a low tone rising a step and a half-time heartbeat fill the silence.
  - When the attack lands, the score comes back on a downbeat with a hit: a falling sub bass, a drum, a low brass power chord
    on the key note and a crash. The bar after the hit plays with a sub octave under the bass.
- **When it lands.** `SYNC` watches the attacking body's own update and takes the first of these, never before 0.2 s:
  - `Boss.strike` on the ground or in flight;
  - a shake of 5 or more;
  - a new projectile or hazard, timed to its `warn`/`wait` (the guardian itself only, not a part of it);
  - a return to a rest state.

  A follow-up attack keeps the silence held. With no landing found, the music fades back after 3 s (4.5 for an ultimate).
- **How often.** At most one drop every 9 to 13 s, so it stays an event.
  - Each three-phase guardian's ultimate always gets a drop, and its hit brings the choir and bell (`SYNC_ULT`: Sallow's
    witching, Garran's brand charge, Elda's wildfire, Aldren's Dawnbreak); the exception is within 1.5 s of another hit.
  - Ripostes never drop.
- **Phase changes.** A phase change drops the music and hits 0.6 s later.
  - If the boss starts a telegraphed attack inside that silence, the attack takes it over (`Music.adopt`).
  - If the phase changes mid-attack, that attack's landing plays the phase hit.
  - Aldren's second phase holds the silence for up to 3 s, waiting for his Dawnbreak (`Music.wait`). His last stand hits at
    1.15 s, with the burst.
  - The killing blow ends the score on a final hit (`Music.finish`).
  - While Aldren kneels spent after a Dawnbreak, the score is muffled (`Music.hush`).
  - The 'boss' score has three layers: phase 2 adds choir, toms, high brass and double-time drums; phase 3 adds a bell,
    a low choir and kick pickups.
- **A theme for each chapter** (v0.10.3; `BOSS_MUSIC` in 60_game.js picks the theme). All four have the same three phase
  layers, the same sync, and loudness within about 1 dB of each other. Each score's `bar` is its bar length in steps,
  so the hit always lands on a downbeat.
  - Chapter I, 'boss': D minor, 4/4 at 152, the Nameless motif on brass.
  - Chapter II, 'boss2' (the Drowned Coast): a sea-fight jig in 12/8 at 116, G minor, fiddle and cello lead, harp triplets.
    Phase 2 adds a drowned choir and a whistle; phase 3, Saint Elda's, adds the lighthouse bell.
  - Chapter III, 'boss3' (the Frost Peaks): an uneven march in 7/8 (2+2+3) at 144, E minor, a horn over a glass music box.
    Phase 2 adds the abbey monks' chant; phase 3, Lady Isolde's, adds the abbey bell and women's voices.
  - Chapter IV, 'boss4' (Castle Varek: Corvin and the Crowned Shadow): a royal march in C minor at 132, a brass fanfare
    over a military snare and organ. Phase 2 adds the court choir and the Nameless motif low in the brass.
  - Aldren keeps 'finale'.
- **Testing.** Tested by measurement and logs (`__api.SYNC`, `__api.Music`). In a 45 s real-time run against each of the
  18 guardians, every drop came back on a hit, with no timed fade-ins. The Brine Twins only drop on Odo's leap: Ness has no
  telegraphed attack, so after Odo falls only the phase escalation follows that fight.

## v0.10.4 (menus on handhelds; map zoom; a store-style README)
- **Missing glyphs.** The volume sliders' bar (■ □), the PlayStation face buttons (○ □ △), − × … and ✦ were missing from
  the pixel font and drew as "?". Any new character must be added to `GLYPHS` in 00d_font.js.
- **Fitting the screen (the owner's AYN Thor cut text off at the edges).**
  - Android: MainActivity pads the WebView by the system bars, the display cutout and about a third of the screen's
    rounded-corner radius (`fitToScreen`, from window insets; API 28+ for cutouts, 31+ for rounded corners), on a
    dark background. Built by CI only; not yet checked on a device.
  - Options → Display → **Screen border** (`SET.border`, 0–10): shrinks the game by 1% per step on every side, for any
    screen whose edges are hidden (overscan TVs, handheld bezels).
  - Narrow screens (4:3, the Thor's second screen): the field-menu tabs shrink or switch to short names
    (`FIELD_SHORT`), Ember Arts names and stats wrap, long titles in the Arts and Achievements tabs drop a size, and
    Options → Controls narrows its columns. A check rendered every screen at the Thor's 16:9 (731x411 @2.625) and at
    4:3, in touch and controller modes, and at 1080x1240 with a controller: no text is drawn off-screen.
- **Map zoom.** The map now opens fitted to the rooms you have walked (not the whole world), centred on you. Zoom
  with the mouse wheel (towards the pointer), + and −, LT/RT (L2/R2, ZL/ZR), a pinch, or the on-screen − + buttons;
  pan by dragging (mouse or finger) or with the stick, d-pad or arrow keys; Confirm centres on you again. The zoom
  level is kept for the session (`G.mapView`). Input: `Input.mouse.dx/dy` (drag this frame), `Input.mouse.pinch`
  (two-finger factor around `px/py`); touch fingers on menu screens are tracked in `TOUCH.menu`.
- **README.** A store-page top (banner, pitch, screenshots, features, requirements), then the usual README.
  `node tools/itch.js` now also renders `itch/banner.jpg` (the title art without the prompt, via `Title.clean`) and
  three more screenshots: the coast docks, the Ember Arts tab and the zoomed map.

## v0.10.5 (atmosphere: depth and light, after Death's Gambit's feel)
All drawing only (20_art.js, the "Atmosphere" section at the end; hooked into `drawWorld` in 60_game.js). Every new pass is
off with Options → Lighting: Simple (`atmoOn()`), for slow phones.
- **Far layers** (`bgFinish`, baked once per area): a rim of horizon light on each silhouette's upper edges, haze rising from
  its foot toward the fog colour, and a painterly grain, so flat mountains and walls read as lit, distant shapes.
- **Mist** (`drawMist`): a soft drifting band behind the terrain and a thin ground mist in front, per-area strength in `ATMO_K`.
- **Light shafts** (`drawShafts`): slow, swaying god rays in the area's `ray` colour, over the scene after the lighting.
- **Foreground** (`drawFG`, `fgTex`): out-of-focus near-black silhouettes at the top and bottom edges on a faster parallax
  (leaves, chains, stalactites, icicles, snowy pine boughs, ropes, banners; grass, rubble, rocks, reeds, snowy rocks).
- **Motes** (`drawMotes`): a few large, soft, out-of-focus specks drifting in front (embers, ash, snow, dust) by the area's `parts`.
- **Characters**: the top rim light takes the area's horizon colour (`areaRim`), and the strongest coloured light nearby
  (torch, fire, shrine, boss glow; last frame's `G.rimLights`) adds a coloured edge on the side facing it (`rimLight`).
  Soft contact shadows under the player, enemies and bosses fade with height (`drawShadows`).
- **Grade** (`drawGrade`): one multiply gradient per area (cool or warm top, fog-tinted middle, darker foot), weaker in dark areas.
- Cost: about one extra full-screen fill per pass. In headless software rendering a frame took about 45% longer; a GPU canvas
  should barely notice, but **check on the Android build and the AYN Thor** and use Lighting: Simple there if needed.
- **Character detail** (same sizes and hitboxes; drawn in the 2x sprite space):
  - The humanoid rig (`humanoid`) now adds, for every humanoid foe and boss:
    - knee guards and boot shafts with cuffs;
    - a bracer on each forearm and a shoulder cap;
    - two fabric folds and a chest highlight;
    - front and back flaps (tunic tails or faulds) that swing with the legs;
    - layered shoulder lames with a trim when `C.pauldron` is set.
  - Each part can be switched off per character with `C.knee`, `C.bracer`, `C.folds` or `C.skirt` set to `false`, or recoloured
    with `knee`, `bracer`, `skirt`, `skirtDk` and `trim`. Robed figures skip the flaps.
  - The player: a leather baldric with a brass buckle, a belt pouch and a stitched collar (`playerStrap`; armour chests replace it),
    and a sword with a fuller, wrapped grip, pommel and knobbed guard.
  - Foes: the Husk has ribs and rag flaps; the Hound has fur texture and a belly fringe; the Loyalist has steel faulds, a ridged
    cuirass with gold rivets and a gilt gorget.
  - **Chapter I guardians** (same sizes and moves): Brann has soot-blackened sockets and cracks in the skull mask (they glow in
    phase 2), fleece curls on the mantle, a rope bandolier of shepherd's bells, and a rope-wrapped crook with a red rag. Sallow has a
    fringed shawl, a patch and robe folds, a violet embroidered hem (glowing in phase 2), charms and a twig doll on her girdle, and age
    lines. Ossian has a riveted and scratched helm with breathing holes, steel faulds, gold knee guards, gold bells on his cape, and a
    wrapped grip. Gnasher's barding has rivets (`C.rivets` in `quad`), and he has scars on his muzzle and flank (`C.scars`). Captain Garran
    shares the Loyalist cuirass (`plateChest`) and adds an officer's chain and medallion.
  - **Chapter II guardians** (same sizes and moves): Admiral Morrow has a double row of brass buttons, braid, gold epaulette fringe,
    coat skirts, and barnacles and kelp on his coat, hat and cape. The Choir Matron has gown pleats, a gold embroidered collar, a sheet
    of music stuck to her gown, barnacles at the hem, and lace on her veil. Saint Elda has an apron with a pocket and a red-thread cross,
    a key ring at her belt, and a ring handle on her lamp. Each Brine Twin has a strap and a satchel with a red-sealed letter, and Ness
    also has a coil of rope. Old Gullet has scales and barnacles on his segments, two old harpoons with frayed rope in his back, barbels,
    and scars on his head.
  - **Chapter III guardians** (same sizes and moves): Abbot Kerrin has frost on his habit and hood, icicles in his beard, a rosary
    with an ice pendant, a faint ember glowing in his chest (the Prince's ember that keeps him alive; frost cracks glow over it in
    phase 2), rope cords, and a pierced, domed censer. The Rimehart Stag has fur strokes, a belly fringe, snow on its back, gold hoof
    bands, gold sacred markings on its flank (they burn in phase 2), and a faded red ribbon from the old royal hunt tied at its antler.
    Lady Isolde has pearls on her diadem, a lace edge on her veil, an embroidered bodice, a pearl necklace, a dried wedding rose, gown
    pleats with a lace hem, and a swept-hilt rapier. Hroth has a fur pelt with snow over his back shoulder, a bronze torc from the old
    king's war-band, woad runes and scars, icicles in his beard, and leather wraps. The Hollow Sentinel has faulds, gold knee cops, a
    crown on its breastplate, rust streaks, a hole where the ember shows through, ember light at the gorget, a riveted and cracked helm,
    and a halberd with langets, wraps, a back hook and a red tassel.
  - **NPCs** (same sizes): Halvard has robe folds, a darned patch, a dark hem, wooden beads and a flame stitched on his stole. Maren has
    a fringed shawl, and an apron with a pocket, a stain, stitching and ties. Tobin has tunic patches, a slingshot in his belt and a
    plaster on his cheek. Dace has ribbon bars, buttons, faulds and a wrapped spear. Pell has mismatched buttons, a patched coat,
    belt pouches with a coin and a feather in his hat. Agna has wax drips on her candle and an ember-thread hem. Wynn's dented helm and
    broken spear lie beside him. The kneeling castle Loyalists wear the Loyalist plate (`plateChest`).
  - **Chapter IV guardians** (same sizes and moves): Seneschal Corvin has a steward's coat with gold frogging and buttons, crimson
    cuffs, coat skirts, the castle's ring of keys, and the cloth he sweeps the throne room with. The Crowned Shadow has ember veins
    that pulse through its chest (brighter in phase 2), smoke rising from its shoulders, and dark cuffs and skirts. It deliberately
    gets none of the player's own gear (strap, pouch), only what the design already gives it. Aldren has a white-and-gold cuirass
    with a ridge, lames, rivets and engraving, faulds and knee cops, a riveted and engraved helm with breathing holes, a wrapped grip,
    a sun pommel and a fuller, and a small wooden token on a cord at his belt (the cooper's son). This finishes the character
    detail pass for every boss and NPC (the owner keeps the original character size; a 1.5x mock-up was rejected).
  - **Regular foes** (same sizes and moves; the Husk, Hound and Loyalist were done earlier):
    - Archer: a quiver strap and patch. Crow: a ragged ruff. Fallen Dawnguard: mail, faulds, rust and a broken arrow in the chest.
    - Toll-Warden: a chain of office with a toll token and a coin purse. Ember Wisp: circling sparks.
    - Drowned Deckhand: a striped sailor's shirt, rope wraps and barnacles. Choir Acolyte: a stole, a lace hem and weed.
    - Lamprey: a dorsal fin and spots. Sentry: a mail coif, a sun badge and a dispatch pouch.
    - Paladin: a ridged cuirass and a purity seal (red wax and parchment) on the chest and shield.
    - Penitent: iron manacles, a padlock where the chains cross and a knotted cord. White Wolf: scars.
    - Rime Wraith: a cracked ice mask and frost crystals. Pathfinder: a fur collar, a bolt bandolier, a sun badge and the
      crossbow slung on the back.
  - **Rooms** (`renderRoom`, `terrainShade` and `buildBG` in 20_art.js). The checker-dithered fill is gone; each area has a material
    (`TERRAIN_MAT`), with tones chosen per block, cell or band and light from the upper left:
    - masonry for crypt, tower, chapel, abbey, well, lighthouse and castle (`MASONRY` sets block sizes): mortar, bevels, chipped
      corners, cracks and moss near the top;
    - boulders for coast, deep, tide, bridge, snow and glacier (larger ice blocks with streaks), with a weed crust on the coast;
    - earth strata for village, fields, camp, road and mill, with embedded stones, pebbles and roots hanging from ceilings.
    Ground tops have a ragged lip with drips and a cast shadow line under it; snowy areas get a thicker cap with icicle drips.
    Floors get pebbles and rubble. Backgrounds:
    - jagged snow-capped mountains (`peak`) and firs with snow on the boughs (`pine`) in the Frost Peaks;
    - a castle skyline (`castleSil`) with conical roofs, pennants, crenels, slit windows and a lit gate;
    - timber-framed cottages with smoke (`cottage`) in Wenhollow and on the coast.
    The pixel loops live in small top-level functions (`terField`, `terrainShade`, `terVor`): closures over the big arrays inside
    `renderRoom` made V8 run them about 5x slower. All 60 rooms now prerender in about 1.5 s headless (1.1 s before).

## Controls (v0.6)
- Keyboard and mouse, left hand around WASD: jump Space, roll Shift, light attack left click, heavy right click,
  block Q, skill E, heal R, interact F, bow C, grapple G (or middle click), map Tab, pause Esc. Weapons are equipped from the Inventory.
  Each action's second key is a keyboard-only right-hand layout (J K L U H I O). Old saves keep custom bindings.
- Gamepads: all connected pads are merged. A Steam Controller or Steam Deck works through Steam Input, which presents
  an Xbox-layout pad; Valve pads get Steam Deck labels (L1/R1/L2/R2). **For the Steam release:** in Steamworks set
  the game's default Steam Input configuration to the Gamepad template, so the Steam Controller's trackpads and grips
  map to the stick, d-pad and face buttons; outside Steam the original Steam Controller acts as a mouse and keyboard,
  which the left-hand layout covers.

## Next, in the owner's priority order
0. **A full playthrough by hand** of Chapters II–IV (the bot only fights bosses there), and the full-route bot run
   for Chapters II–IV (it needs grapple, swim and climb pathing).
1. **Boss and attack ideas from the owner's latest reference video** (largely used for Aldren now) (a Death's Gambit fight against a winged,
   armoured knight; take the ideas, not the character):
   - Summoned spectral weapons: blades that appear, hover in a line or ring, then strike one after another.
   - A radiant aura or wings as a phase-2 transformation, with the boss taking to the air for part of the fight.
   - Glowing orbs that drift or home in, with a small direction indicator before they launch.
   - Full-screen white flash on a decisive hit or a perfect parry; big blood/ash bursts on impact.
   - Player attacks with long crescent smears, a tall vertical slash, and dash-slashes that leave a trail.
   Good homes for these: the Heroic echoes (v0.10) could each get a move of their own on top of the echo strike.
2. More attack animation variety per weapon (dash attack, directional variants); the three v0.10 weapons have their own smears.
3. Charms (armour with weight classes is in since v0.10).
4. Steam pieces: Steamworks setup for the achievements (see above), store assets, Steam Deck check.
5. Balance from the owner's hand-play (every boss is tuned to Brann's difficulty; Aldren clearly harder; see above).
