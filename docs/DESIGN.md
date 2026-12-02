# The Nameless Flame — Design Bible (v4)

(Formerly "Cinderwake".) Updated 2026-12-01 (v0.5 plan).

## Core pillars
- **Target length:** 10–15 hours, Death's Gambit–level difficulty.
- **Assists (opt-in):** damage taken, enemy speed, a wider parry window and keeping Ash on death, in Options → Gameplay. The default stays hard, and assists never change the story or endings.
- **Release:** Steam, with Chapter I as the public demo.
- **Structure:** 3 regions plus the castle, Metroidvania-style ability gating, and 17 bosses (11 required, 6 optional) with Heroic rematches.
- **Story:** the player believes they are the returning hero until the final fight, where they learn they are Prince Varek.
- **Title:** *The Nameless Flame*. Tagline: "What does the ash remember?" The title screen shows the Prince's castle on its cliff under a red moon, with the knight looking toward it.
- **Platform:** Windows and Linux desktop builds (Electron), plus a browser version. Supports 16:9 to 32:9, full graphics options, three save slots (copy and delete), and remappable keyboard, mouse and controller. No on-screen touch controls.
- **Feel:** fast and fluid. A close camera, quick attacks with cancel windows, big white slash smears, damage numbers, snappy jumps, and smooth motion on high-refresh monitors.
- **Art direction:** Death's Gambit–inspired, not a copy.
  - Outlined, shaded sprites.
  - Organic rock terrain with moss and roots.
  - Twisted trees with crimson canopies (the March's "bloodleaf" elms) and red leaf litter.
  - 4–6 parallax layers with atmospheric fog.
  - An ornate HUD with item slots.

## World canon (established in Chapter I lore)
- **Elmorra and the March:** the March was a land of wheat and bells under **King Edmar the Kind**, who "gave us the bell and the bridge". He believed a crown is a hearth and the king only the one who keeps it lit.
- **Prince Varek:** Edmar's son, crowned at nineteen to seventeen strokes of the coronation bell (one per year of his father's peace). He did not smile once. Within a year the March was burning. No one living has seen his face; his portrait's face has been cut out.
  - **Human touches:** he once paid double for every apple at Wenhollow's market and "looked so tired, for someone so young".
  - His loyalists call him "the One Who Sleeps".
- **The Hearth faith:** every soul carries a spark of the First Fire, and at death the spark flies home. The Prince's fire holds the sparks of the dead, which is why husks walk.
- **The pact (Sallow's contract):** "the flame of the undersigned [is] divided among his faithful… so that while one ember burns he shall not truly die." The price was the March. Witnessed by Sallow of the Coven of the Mill.
  - **Player reading:** destroy the vessels to make the Prince mortal.
  - **Truth:** you are reclaiming your own flame.
- **The Dawnguard:** an order sworn to the rising sun. **Aldren** is a cooper's son from outside Corran.
  - Corran fell. Both men went over the wall into the smoke.
  - Orders signed "A." send the vanguard ahead, and Wynn calls you "Commander".
  - A Dawnguard cloak and fresh bootprints at the Drowned Road show the real Aldren passed recently.
- **Gnasher's collar:** "GOOD BOY. — V."

## Story frame
- **The legend everyone knows:** the Dawnblade and Prince Varek fell together at Corran. Neither body was found. The people pray for the hero's return.
- **What the player assumes:** you wake in a hidden tomb with no memory, your hair burned ash-white. Power returns to you with every boss. You must be the fallen Dawnblade.
- **The truth:** you are Varek. Loyalists hid your body and tended your grave (offerings, "SOON", tally marks scratched inside the lid). The real Aldren survived and is only rumoured until the castle.
- **The ash-white hair (since v0.5):** the player has no helmet. In life Varek's hair was dark (the defaced portrait keeps dark paint at the edge of the cut). Death and the divided flame left it ash-white with a cold blue sheen, so no one alive knows the face beneath it. This is also the tagline's question: *what does the ash remember?*
  - Later hints can lean on it: in Region 3 Isolde might say "You wore it dark, once"; in the castle the uncut portrait settles it.
- **Memory flashes:** you remember being run through by a knight too bright to see. The player reads this as "the Prince killed me." It is the reverse.
- **The reveal:** in the castle you defeat "the Crowned Shadow" and believe you have slain the Prince. Then the golden knight arrives and calls you Varek.

### Hint escalation (slow burn)
- **Region 1 (built):** subtle. The defaced tomb, a scorched shield whose emblem is burned away, the horned-crown sigil, and Halvard's "warmer than morning". Sallow's "Do you know what you are, lamb?", Tobin's questions ("your hair's all white, but that's just ash", "you never say your name"), the "V." collar and the contract.
- **Region 2:** noticeable. Dawnguard soldiers hesitate around you. A priestess's relic burns when you touch it.
- **Region 3:** strong. Lady Isolde knows you, but speaks in riddles.
- **Castle:** loyalists kneel to you. Then the reveal.

## Endings (decided by mercy choices)
After each boss: **Take** their flame (full power) or **Spare** them (half the Ash, no bonus stat; they survive as NPCs with their own dialogue).
- **The Tyrant Returns** (took nearly every flame): you defeat Aldren and take the throne.
- **The Second Fall** (mixed): you and Aldren both fall again, and the cycle repeats.
- **Ash and Dawn** (true ending; spared most, including Aldren): Varek lays down the crown and gives his flame back to heal the March.
- **Rule:** progression abilities and weapons are always granted.

## Player (built)
- **Class:** Knight only. Sword and scorched shield.
- **Look (since v0.5):** no armour. A slate travelling tunic, linen forearm wraps, tall boots, a crimson scarf, and ash-white hair with a blue sheen that trails when you move. The face is visible; the eyes carry a faint ember glint.
- **Gear (planned):** armour pieces found in the world change the look, add protection and add weight. Weight classes (light / medium / heavy) slow rolls, movement and stamina recovery, so heavier armour is a trade-off. The player rig draws the unarmoured body first so gear can layer over it.
- **Light and heavy attacks (v0.5):** light attacks chain into a combo. Heavy (H / C, controller Y) is a slower, committed swing that hits about 2.4× harder and breaks guards: sword overhead chop, greatsword slam that sends fire along the ground, spear lunge. A light combo can finish with a heavy, the blade glints just before a heavy lands, and a heavy in the air becomes a plunge that bursts on landing. Weapon swap moved to R3 on controllers.
- **Block and parry:** a parry in the first ~0.17 s staggers the attacker and reflects projectiles.
- **Commitment ("committed but fair"):** attack wind-ups commit you. Recovery can be cancelled into a roll, block or jump; a light hit into a roll or air dash; a roll's tail into another roll, a block or an attack. Presses are buffered for 0.2 s, and the buffer pauses during hit-stop. Slow-motion slows the world, never the player. The timings are named constants at the top of `30_entities.js`.
- **Roll:** a real forward roll: dip, a tucked tumble over the shoulder (hair and scarf whip around), rise.
- **Perfect dodge:** rolling through an attack briefly slows time.
- **Talents:** 12, in three branches (Oath, Cinder, Hunt). Talent points come from Ember Sigils hidden around the map (7 in Chapter I: Old Well, belltower, Blackwheat Rise, Sallow Road, chapel balcony, Undercroft, Edmar's Bridge; two need no abilities). Levelling up raises stats only. Talents can be reset for free at any shrine.
- **Weapons:** sword, bow, greatsword (Ossian), spear (Gnasher).
- **Death cost:** you drop your Ash Shards and one Ember Draught stays locked until you reclaim them.
- **Traversal abilities, in order:** double jump → air dash → grapple → dive → wall climb/jump → ember shield.

## Enemies (built, v0.5 movesets)
Every foe's Journal entry has a second paragraph on how it came to be what it is, backed by lore in the world:
- **Husk:** the trapped spark smoulders through cracks in the skin and rises with the arms on a wind-up.
- **Hound / Gnasher:** fed live coals from the Prince's iron glove (Kennelmaster's Ledger); Gnasher was the runt he raised himself.
- **Archer:** wardens who took the Prince's masks so the March would not know them (Warden's Mask, Mill Road).
- **Loyalist:** each swore holding a live coal until it died; most fell at Corran, the oath did not (Loyalist's Oath-Book, Blackwheat Fields).
- **Brann:** wears the skull of Big Rowan, his lead ram, so the flock will know him in the dark.
- **Sallow:** no one remembers her young; no feet beneath her skirts, only smoke (Children's Drawings).
- **Ossian:** the coronation bell's clapper is beaten into his helm, so the bell cannot ring while he lives (The Coronation Bell).

Every attack has a readable tell (pose, glowing eyes or visor) and ends in a recovery the player can punish.
- **Ashen Husk:** a swipe that can chain into a ground-shaking overhead slam, and a crouching lunge from mid-range.
- **Cinder Hound:** a leap, a quick bite or two up close, then a hop back to reset spacing.
- **Hollow Archer:** an aimed shot; hops back when crowded; a long-drawn three-arrow volley at range.
- **Carrion Crow:** a swoop, sometimes a quick second swoop after a miss.
- **Loyalist:** a thrust combo, a shield bash that must be rolled, an overhead spear sweep, and a charge from mid-range. Blocks frontal hits until its guard breaks.
- **Look:** organic silhouettes (manes, hair, tatters that move), rim-lit, with ember or violet glows for telegraphs. Inspired by Death's Gambit's readability, with our own designs.

**Readability rules:**
- A red "!" diamond over an attacker, with its own warning sound, means the move it is starting cannot be blocked: Loyalist shield bash, Brann's leap and ember rain (and his phase-2 slam fire), Sallow's roots and scythe, Ossian's toll, Gnasher's howl. Ground hazards also show where they will land. The first one shows a tip.
- Every regular enemy wind-up has its own sound: husk groan (swing) or hiss (lunge), hound snarl, bowstring creak (longer for a volley), crow caw, Loyalist armour clank (thrust), rising ring (sweep) and stamps (charge). Cues only play within about a screen of the player.

## Menus (built)
- **Pause:** Resume, Options, Quit. Nothing else.
- **Field menu** (map button): Map, Talents and Journal as sections of one screen, switched with Q/E or the shoulder buttons. Gear and charms will become sections here.

## Music and sound (built)
- **The Nameless theme:** a leitmotif (D–F–E | D–C–D) carries the identity mystery.
  - It appears on cello on the title screen, as a distant bell in the tomb, and on brass in boss fights.
  - It becomes a major-key cello line on the Drowned Road and a choir and bell in the memory vision.
  - On a second playthrough it is recognisably the Prince's theme.
- **Per-area scores:**
  - **Nameless Tomb:** drone, choir and a slow heartbeat.
  - **Wenhollow:** a folk lament on flute over a lute in 3/4.
  - **Blackwheat Fields:** tremolo strings, horn swells and a distant war drum.
  - **Belltower:** organ and the coronation bell.
  - **Well and Kennels:** echoing plucks over a low drone.
  - **Sallow Mill:** a detuned music-box waltz of the witch's lullaby, with a tritone choir.
  - **Drowned Road:** dawn keys.
- **Boss music:** taiko, string ostinato and brass motif. **Phase 2** adds a choir, toms and high strings.
- **Ambience per area:**
  - **Tomb:** drips and stone scrapes.
  - **Village:** fire crackle.
  - **Fields:** wind, crows and howls.
  - **Tower:** rain and thunder, with lightning flashes.
  - **Mill:** creaks.
  - **Road:** waves and gulls.
- **Low health:** a heartbeat with a red vignette pulse. Resting at a shrine plays a bell sting.

## Onboarding (built)
- **In-world prompts:** the tomb, catacombs and village show prompts placed in the world, with real button glyphs.
- **Auto-detected input:** keyboard keycaps, mouse, Xbox, PlayStation (✕○□△) or Nintendo layouts, switching instantly with the last device used.
- **Glyphs everywhere:** the same glyphs are used in tips, "Talk/Read/Rest" prompts and the HUD slots.

## Living world (built)
- **Reactive grass** sways in the wind and bends as people pass.
- **Critters:**
  - Fireflies in the well and fields.
  - Rats that scatter in the crypt.
  - Crows that take off when approached.
  - Moths around torches and sparks over campfires.
  - Bats crossing the tower and crypt.
- **NPC idle actions:** Tobin practises sword swings, Maren stirs the pot, Halvard's lantern sways.

## Regions and bosses (★ = optional)

### Boss design rules (v0.5)
Taken from what makes Death's Gambit bosses read well, applied to our own designs: bosses tower over the player (2–3× height), have one strong silhouette idea and one glowing accent colour, layered detail (plates, fleece, tatters, gold trim), an oversized signature weapon, and at least one signature move tied to their story.
- **Brann** (orange): ram skull with two great curled horns, fleece mantle, an ember heart glowing behind charred ribs; burns from behind in phase 2. Moves: sweep and back-swing (catches jumps), slam, leap (doubled in phase 2), hook-and-reel grab (roll out before the slam), ember rain, and *The Flock Answers*: he shakes the clapperless bell and his burned flock stampedes across the fold (jump them).
- **Mother Sallow** (violet): tall and gaunt, hair to the floor, twig crown, claw hands, a gown that dissolves into smoke; in phase 2 shadow arms unfold and her hair rises as if underwater. Moves: thorn volley, grasping shadow hands, crows, teleport, scythe sweep, and *Lullaby*: rings of song roll outward and the dead get up.
- **Ser Ossian** (gold): a towering knight in steel plate with gold trim, bronze bell-helm, royal-blue cloak and a bell-bronze greatsword. Moves: combo, lunge, parry stance and riposte, tolls at 75/50/25%, *Knell* (leaping slam that rings out a shockwave) and, in phase 2, *Toll of Ages* (spinning advance).
- **Gnasher** (ember): the Prince's war hound in iron barding with the horned crown, a spiked muzzle and a broken chain dragging from its collar. Moves: double bite, charge into the wall, pounce, howl (hounds and falling rocks), *Ember Breath* along the ground, and in phase 2 a frenzy of three chained pounces.

### 1. The Cinder March (~3 h) — BUILT (Chapter I), expansion planned for v0.5
- Brann, the Burned Shepherd → double jump
- Mother Sallow, Witch of the Mill → air dash
- ★ Ser Ossian, the Bell-Knight → greatsword
- ★ Gnasher, the Prince's Hound → spear
- ★ Captain Garran, the Bridge-Ward → Oath-Ember (blocking drains less stamina; parries restore stamina). Shield Wall blocks frontal hits (heavy attacks break through); war-horn bolt rain; shield charge; phase-2 Brand sends fire along the ground.
- **Lore:** 41 readable lore objects across the 20 rooms. Every NPC has stage-based dialogue with rotating repeat lines.
- **Journal:** Lore, People, Foes and Arms.
- **v0.5 expansion (built):**
  - **New areas:** Edmar's Bridge (the king's half-collapsed bridge over a gorge; vertical climbing, Loyalist ambushes), the Dawnguard camp (the abandoned vanguard camp; orders signed "A."), and the Hearth chapel beneath Wenhollow (ossuaries, a priest NPC, quiet twist hints). The Bloodleaf orchard was considered and left out.
  - **New enemies:** Fallen Dawnguard (camp: raised Dawnguard with sun-gilt shield and spear), Toll-Warden (bridge: Loyalist crossbowman behind a pavise), Ember Wisp (chapel: a stray spark of the dead that drifts, then bursts).
  - **New optional boss:** the Loyalist captain who holds Edmar's Bridge, with Take/Spare and a charm reward (name to be decided).
  - **Charms:** 3 slots, changed at shrines, 6–8 charms hidden in Chapter I. Heroic rematches will reward more later.

### 2. The Drowned Coast (~3.5 h) — port of Saltmere and a sunken cathedral — BUILT (v0.6)
Owner's decisions (2026-12-02): build Chapter II fully before III; *dive* means swimming underwater; Tobin,
Sister Agna and spared bosses follow you with their own arcs; the twist stays at "noticeable" here.

- Captain Morrow, the Drowned Admiral → grapple
- The Choir Matron → dive (swim)
- Saint Elda of the Lighthouse (key mercy choice; Halvard sends a message to her)
- ★ The Brine Twins
- ★ Old Gullet

**What happened here.** Saltmere was Edmar's port. When the Dawnguard fleet sailed for the castle, the Prince's
admiral, **Morrow**, scuttled his own ships across the harbour mouth to stop them, and drowned with them. The
sea came over the sea-wall that night and took the lower town and the **Cathedral of the First Fire**, the Hearth
faith's oldest seat, with its choir still singing inside. The drowned cannot go home: the Prince's fire holds their
sparks, so the harbour is full of the dead going about their old work.
Three of the Prince's faithful each keep an ember of the pact here:
- **Morrow** (sea-green, lantern-eyed): kept his oath to "let no ship reach the castle". Fights on the listing
  deck of his flagship: anchor-chain swing and hook-pull, cutlass combo, a broadside of cannonballs (dodge the
  marked spots), a tide surge across the deck (jump). Phase 2 the drowned crew boards. Reward: **grapple**.
- **The Choir Matron** (pale blue-white): led the choir that sang at the coronation. She kept them singing as
  the water rose, and she is still conducting. Hymn notes (slow homing orbs), *Requiem* pillars of cold light,
  a summoned choir of acolytes, and a held high note that pushes you back. Reward: **dive**.
- **Saint Elda** (lamp-gold): keeper of the lighthouse, Halvard's sister, and the Prince's childhood nurse. She took
  his ember so "the boy can find his way home", and keeps the great lamp lit with it. Half-blind from the lamp,
  she talks to the light rather than to you. The key mercy choice of the chapter. Reward: **Lantern-Ember**
  (+1 Ember Draught) either way; she lives on as keeper if spared.
- ★ **The Brine Twins** (tide caves): Ness and Odo, smugglers who ran the Prince's letters through the sea caves.
  A two-boss fight: one hangs back with a harpoon, one closes in with hooks; when one falls the other rages.
- ★ **Old Gullet** (harbour floor, underwater): the great eel the drowned feed with sparks. An underwater fight.

**Regular foes.** Drowned Deckhand (cutlass combo, leaping chop), Choir Acolyte (sings slow notes, bursts into
spray when it dies), Lamprey (water only: swims and lunges), and **Dawnguard Sentry**: living vanguard soldiers
who *hesitate* when they first see you, lower their spears for a breath, then attack ("...Commander?").

**Twist hints (noticeable).**
- Dawnguard sentries hesitate. Their orders, signed "A.", say: *a knight with ash-white hair will come east.
  He is not what he seems. Do not speak with him. Hold the road.* (The player reads "an impostor".)
- The cathedral's relic, the Hearth-Lamp, burns your hand when you read it; it never burned a pilgrim.
- Saint Elda calls the lamp "little one" and asks it whether he has eaten.
- Sister Agna: your spark is "the loudest she has known since the night the old king brought his son down".
- The second memory: the coronation bell counting seventeen, a crown far too heavy, and a nurse's hand.

**People.**
- **Tobin** ran away from Wenhollow to follow the hero and stowed away to Saltmere. He carries Halvard's letter
  to his sister Elda. After the lighthouse he stays as Elda's apprentice if she is spared; if not, he keeps
  the lamp himself and will not look at you.
- **Sister Agna** makes a pilgrimage to the sunken cathedral. She notices that the sparks you take go to *you*,
  not home, and asks you to give one back some day (the seed of *Ash and Dawn*).
- **Spared bosses:** Garran keeps watch at Saltmere's gate; Ossian kneels in the cathedral; Gnasher has
  found Tobin and guards him on the docks. Taken bosses are absent.

**Rooms.** Drowned Strand → Saltmere Gate (shrine) → Saltmere Docks (shrine, hub) → the Scuttled Fleet →
the Admiral's Deck (Morrow) → Gull Cliffs (grapple) → Cathedral Nave (shrine) → the Choir Loft (Matron) →
the Drowned Nave (dive) → Tide Caves → the Smugglers' Grotto (★ Twins) → Harbour Floor (★ Gullet) → the Sea Gate →
Lighthouse Stair (shrine) → the Lantern (Elda). Then the second memory and the end of Chapter II.

### 3. The Frost Peaks (~3.5 h) — Hallowmere monastery — BUILT (v0.7)
- Abbot Kerrin, the Frozen Penitent → wall climb
- The Rimehart Stag → ember shield
- Lady Isolde, the White Widow (key mercy choice)
- ★ Hroth the Frost-Giant
- ★ The Hollow Sentinel

**What happened here.** Above the lighthouse the coast road climbs into the Frost Peaks to Hallowmere, the
monastery where the royal house made its confessions. The night before Corran the Prince rode up alone and
confessed to Abbot Kerrin; no one knows what he said. The Dawnguard came through a month ago, Aldren at their head,
and Aldren went to the Abbot too. Twist hints are **strong** here, but still never say it outright.
- **Abbot Kerrin** (ice-blue): heard the Prince's last confession and absolved him. In penance he walked into the
  glacier and let it close over him; the Prince's ember keeps him alive inside the ice. Fights with a censer on a
  long chain and ice that grows from the floor. Phase 2 the ice cracks and he moves faster. Reward: **wall climb**
  (cling to walls and wall-jump).
- **The Rimehart Stag** (white and gold): the sacred stag of the peaks. As a boy on a royal hunt the Prince refused
  to shoot it, and it followed the hunt home. Its antlers hold his ember and burn. Charges, antler sweeps, a stamp
  that drops icicles, a leap. Reward: **ember shield** (a fire around you: melts ice walls, shrugs off the
  freezing wind).
- **Lady Isolde, the White Widow** (silver and black): she was to marry the Prince. She has kept vigil in the
  bell-tower of Hallowmere in her wedding mourning ever since Corran. She knows you, and speaks in riddles:
  "You wore it dark, once." The chapter's key mercy choice. Ends the chapter with the third memory.
- ★ **Hroth the Frost-Giant**: an old giant under the glacier who held the high pass for the Prince's father, and
  still does. Huge, slow, a fist that breaks the floor, boulders, a freezing breath.
- ★ **The Hollow Sentinel**: an empty suit of the royal guard, filled with nothing but an ember. It guards the
  reliquary where the Prince's boyhood things are kept: a wooden sword, a hunting horn, a small crown of paper.

**Regular foes.** Penitent (a monk in chains: flail swings, self-flagellating rage), White Wolf (fast, hunts in
pairs, a lunge and a circling feint), Rime Wraith (a flying cold spirit: shard volleys, a freezing touch), and
Dawnguard Pathfinder (living, a crossbow and a hand-axe; they no longer hesitate. Their orders now say "Kill on sight").

**Mechanics.** Freezing wind zones drain health and stop stamina until you have the ember shield; ice walls
block the way until the ember shield melts them; tall shafts need wall climb.

**People.** Sister Agna comes to Hallowmere's chapel ("this is where the old king's son was confessed"); spared
Chapter II bosses appear as witnesses (Morrow at the foot of the pass, the Matron's children singing in the
monastery choir). Tobin stays at the lighthouse and sends a letter up with a Dawnguard deserter.

**Twist hints (strong).** Isolde's riddles; the Abbot: "I absolved you once. I will not do it twice." A
portrait in the reliquary with the face scraped out but the hair left: dark. The Pathfinders' new orders. The third
memory: the night before Corran, a confession you cannot hear, and your own hands, dark-haired, on the altar rail.

### 4. Castle Varek (~2 h) — BUILT (v0.8)
**The final scene (owner's request, 2026-12-02): lowering the sword.** Built on the in-engine cutscene system
(letterbox bars, scripted camera, posed characters; `G.cine` in `60_game.js`).
1. In phase 2 of the Aldren fight, after his first *Dawnbreak* (a full-screen white flash), a prompt appears under
   his health bar for a few seconds at a time: *{block} Lower your sword*. Holding it makes Varek stop, plant the
   blade point-down and kneel; Aldren's next blow is held at the last instant.
2. The bars close in. The camera pulls in on the two of them in the rain on the broken wall, the same framing as
   the first memory, but seen from the side now: the bright knight and the ash-haired one.
3. **If you spared enough** (most bosses, *and* Saint Elda and Lady Isolde): Aldren lowers his blade too. He takes
   off his helm. Neither speaks for a long moment. Then: "Varek." The bell (the Nameless theme, now plainly the
   Prince's) plays once. Varek lays the sword on the stones and puts his hand on his own chest: the flames he
   took rise out of him as sparks and drift out over the March, one per spared or taken boss, each in its colour.
   The last one is his own. Fade to *Ash and Dawn*.
4. **If not:** Aldren's blade comes down anyway. "You don't get to stop now." *The Second Fall*: the same fall from
   the wall as the first memory, and the tomb lid closing.
5. Never lowering the sword and winning the fight leads to *The Tyrant Returns*.
Boss intros already use this system: every boss gets bars, a camera pan, its signature pose and its name card.
- Seneschal Corvin, the Last Loyalist
- The Crowned Shadow (false victory)
- **FINAL:** Aldren, the Dawnblade

**Owner's decisions (2026-12-02).** True ending needs Elda *and* Isolde spared *and* at least half of the other
bosses you defeated. After an ending: credits (only "SCreativeStudio", and a thank-you to the players), then back
into the world at the castle shrine; New Game+ from the title screen for a finished save. The Crowned Shadow is
the pact's last vessel. Aldren is the hardest fight in the game: three phases and a last stand at 10%.

**The road.** From Isolde's bell-chamber a rope bridge crosses to the castle on its cliff above the sea, under the
red moon of the title screen. Corran, the city below, is still burning. The Dawnguard are storming the castle;
the old Loyalists inside **kneel** as you pass ("Highness"), and the Dawnguard fight you.
Rooms: Rope Bridge → Castle Gate (shrine; Sister Agna's last visit) → Outer Bailey → Ramparts → the Steward's Hall
(Corvin) → the Portrait Gallery (a portrait under a cloth) → the Throne Room (the Crowned Shadow) → the Broken Wall
(Aldren), plus the Oubliette under the bailey (optional: a sigil, ore, lore).
- **Seneschal Corvin** (crimson and black): the steward who has kept the throne room swept and the fire lit for
  three years. Two sabres, thrown knives, a leaping cross-cut, and he calls the household guard. At the kneel his
  old eyes clear: "Highness? No... forgive me. I am old."
- **The Crowned Shadow** (black and ember): the last ember of the pact, grown into the Prince's shape, wearing his
  crown. It fights with *your* moves (combo, heavy, rising slash, roll, air dash, Ember Rise) and its hair is dark.
  No mercy choice: when it falls, the last flame comes home to you, whole. Then Aldren walks in, takes off his helm,
  and says your name. **The fourth memory** plays: the wall, the rain, his blade. You are Varek.
- **Aldren, the Dawnblade** (gold and white): on the broken wall in the rain, where it began. Phase 1 sword-work
  (combo, dash-slash with a trail, crescent wave, parry stance). Phase 2 (66%) radiant wings: spectral blades that
  hover in a line and strike one after another, homing orbs with a warning arrow, a dive from the air, and
  *Dawnbreak* (a full-screen flash, then a burst). Phase 3 (33%) faster, a ring of blades around you.
  Last stand (10%): "Not yet!", constant aura, everything faster and harder.
  From phase 2 on, after each Dawnbreak, *hold {interact}: lower your sword*.
- **Endings.** Lower your sword: with enough mercy → *Ash and Dawn*; without → *The Second Fall*. Beat him: Take
  his flame → *The Tyrant Returns*; Spare him → *Ash and Dawn* with enough mercy, otherwise *The Second Fall*.

**Heroic rematches:** harder versions with new moves, unlocked at shrines after each region. They give unique charms. (Not built yet.)

## Build status (v0.5, in progress)
**v0.5 done:**
- Player redesign (no helmet or armour, ash-white hair), organic redraw of every enemy and boss, fuller enemy movesets.
- Pause menu reduced to settings; Map, Talents and Journal moved into one tabbed field menu.
- Title moon and HUD weapon-label fixes.
- Combat feel pass: the cancel windows above, a longer input buffer that survives hit-stop, a shorter roll, and the player no longer slowed by slow-motion.
- Opt-in assists.

- Chapter I expansion: the Hearth Chapel and Undercroft (beneath Wenhollow, through the Old Well; Sister Agna), the Dawnguard Camp (above Blackwheat Rise, double jump), Edmar's Bridge and the Tollgate (Captain Garran). New enemies: Fallen Dawnguard, Toll-Warden, Ember Wisp. Ash caches as rewards; one new Ember Fragment.

**v0.5 next:** gear and charms (as field-menu sections), and Steam demo pieces (end-of-demo screen, credits, achievements).

**v0.4 done:**
- Everything in v0.3.
- The composed soundtrack and ambience.
- The low-health heartbeat.
- Button prompts that switch between keyboard and controller automatically.
- The living-world pass.
- The project moved to GitHub with a CI build for Windows and Linux.

**After v0.5:**
- Heroic rematches.
- Chapter II: The Drowned Coast.

## Open questions
- Heroic rematch rewards: which charms?
- The bridge captain's name, and what sparing them leads to.
- Recurring NPC arcs: which village characters travel with you across the regions?
- Should the final Aldren fight have phases where you can choose to stop fighting?
