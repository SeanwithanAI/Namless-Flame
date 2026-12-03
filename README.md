<p align="center"><img src="itch/banner.jpg" alt="The Nameless Flame: a castle under a red moon, and an ash-haired figure on the hill" width="100%"></p>

<p align="center"><b>A dark 2D soulslike metroidvania by SCreativeStudio</b><br>
Windows · Android · any modern browser &nbsp;|&nbsp; keyboard and mouse, any controller, or touch</p>

<p align="center"><a href="https://github.com/SeanwithanAI/Namless-Flame/releases/tag/latest"><b>Download the latest build</b></a></p>

<p align="center"><img src="itch/2_brann.jpg" alt="Fighting Brann, the Burned Shepherd, among burning trees" width="100%"></p>

### You wake in a nameless tomb with ash-white hair and the hero's name. The March remembers otherwise.

Prince Varek's war burned the March of Elmorra for three years, until Aldren the Dawnblade met him on the castle wall
and both fell into the smoke. Now someone has come back.

Each guardian you defeat holds a flame that answers to you. **Take it** for its full power, or **spare** them and let
them live. The March will remember which.

<p align="center">
<img src="itch/1_wenhollow.jpg" alt="Wenhollow, the burned village, at a shrine" width="49%">
<img src="itch/7_docks.jpg" alt="The Drowned Coast: a shrine and a travelling merchant by the pier" width="49%">
<img src="itch/3_elda.jpg" alt="Saint Elda, Keeper of the Light, calls down a beam" width="49%">
<img src="itch/4_matron.jpg" alt="The Choir Matron in the flooded nave" width="49%">
<img src="itch/5_isolde.jpg" alt="Lady Isolde, the White Widow, rings the bell" width="49%">
<img src="itch/6_peaks.jpg" alt="The Frost Peaks: a white wolf on the high pass" width="49%">
<img src="itch/8_arts.jpg" alt="The Ember Arts menu: twelve active skills" width="49%">
<img src="itch/9_map.jpg" alt="The map, zoomed in on the rooms you have walked" width="49%">
</p>

## About the game

- **Four chapters:** the burning Cinder March, the Drowned Coast, the Frost Peaks and Castle Varek.
- **18 guardians**, seven of them optional: a burned shepherd, a witch who sings lullabies, a drowned admiral, a white
  widow in a bell-tower, and whatever waits in the castle.
- **Committed, readable combat:** light and heavy attacks, parries and rolls through danger. Six weapons (longsword,
  greatsword, spear, twin daggers, scythe and ember gauntlets) each have their own moves and skill, and armour ranges
  from light to heavy.
- **A world that opens up:** double jump, shadow dash, grapple, swim and climb, and old paths open as your power returns.
- **Mercy shapes the story:** three endings, then New Game+.
- **Grow your way:** a talent tree, twelve Ember Arts (active skills on cooldowns) and weapon reinforcement.
- **Heroic rematches:** once a chapter is done, wake its guardians again at any shrine, fiercer than before.
- **83 pieces of lore** to find, **42 achievements** (also on Steam) and three save slots.
- **An original score, made in code:** each chapter's guardians have their own fight theme, and the music cuts out
  when a guardian winds up a big attack, then crashes back in on the hit.
- **Play it your way:** every control can be remapped; Xbox, PlayStation, Nintendo and Steam Deck layouts are
  recognised; on-screen touch controls on phones and tablets; assist options for damage taken, enemy speed and parry
  timing.

*What does the ash remember?*

### Requirements

| | |
|---|---|
| **Windows** | Windows 10 or 11, 64-bit |
| **Android** | Android 7.0 or newer: phones, tablets and handhelds such as the AYN Thor |
| **Browser** | any current Chrome, Edge, Firefox or Safari |

Everything runs offline: no account, no downloads after install, and no audio or image files (the art and music are
drawn and played by the game itself).

---

# For players and developers

The rest of this page is the usual project README: how to install, where saves live, and how to build the game
yourself. Repository: [SeanwithanAI/Namless-Flame](https://github.com/SeanwithanAI/Namless-Flame) (formerly
*CinderWake*). The game is inspired by Death's Gambit; all of its art, music and story are original.

## Download and play (Windows and Android)

Download the **[latest build](https://github.com/SeanwithanAI/Namless-Flame/releases/tag/latest)** from the Releases page:

- `NamelessFlame-<version>-win-x64.zip`: extract it and run `The Nameless Flame.exe`, or
- `NamelessFlame-<version>-portable.exe`: a single file you can run directly.
- `NamelessFlame-android.apk`: open it on an Android phone or tablet (allow installs from your browser or files app
  when asked). It has on-screen touch controls, which hide themselves whenever a controller is connected (a handheld's
  built-in one, such as the AYN Thor's, or a Bluetooth pad). If the edges of the picture are hidden on your screen,
  Options → Display → *Screen border* shrinks the game inside them.

**Saves:** installing a newer build over an older one keeps your saves (Windows keeps them in
`%APPDATA%\The Nameless Flame`, whichever folder you run the game from). Saves stay on the device they were made on.

Windows may warn that the app is unrecognised because it is not code-signed: choose **More info**, then **Run anyway**.
A new build is published automatically on every push.

**Browser:** open `desktop/app/index.html` in any modern browser (touch controls appear on a touch screen), or unzip
`NamelessFlame-web.zip` from the release. To put the game on itch.io, see `docs/ITCH.md`.

Keyboard, mouse and controller (Xbox, PlayStation, Nintendo layouts detected automatically)
are fully remappable in Options → Controls. F11 or Alt+Enter toggles fullscreen.

## Get the source

    git clone https://github.com/SeanwithanAI/Namless-Flame.git

A clone made before the rename still works, because GitHub redirects the old address. To point it at the new name:

    git remote set-url origin https://github.com/SeanwithanAI/Namless-Flame.git

## Build the desktop apps yourself

**On GitHub:** the *Build Windows and Android apps* workflow builds the portable `.exe`, the `.zip` and the Android `.apk` on every push and
pull request, and publishes pushes as the *latest* Release. It can also be started from Actions →
Build Windows and Android apps → Run workflow.

**On Linux (e.g. Arch):** needs Node.js 20+ (`sudo pacman -S nodejs npm`).

    ./build.sh
    cd desktop
    npm install
    npm start              # run in a desktop window
    npm run dist:linux     # release/*.AppImage and release/*.tar.gz

The AppImage needs FUSE 2 on Arch (`sudo pacman -S fuse2`), or extract the `.tar.gz` instead.

**Android:** `android/build-apk.sh` builds the APK locally (JDK 17+, Gradle 8.9+, Android SDK).

**Screenshots:** the images on this page and the itch.io store images come from the game itself:
`./build.sh && node tools/itch.js` renders them into `itch/`.

## Project layout

| Path | What it is |
|---|---|
| `game/src/` | The game, split by system (see `CLAUDE.md`). Concatenated into one HTML file. |
| `build.sh` | Builds `desktop/app/index.html`, the page the browser, Electron and Android builds all load. |
| `desktop/` | Electron wrapper: native window, fullscreen and window-size control, Steam achievements. |
| `android/` | Android WebView app around the same page. |
| `tools/` | Map validator, reachability check, lore placement check, headless playtest, combat-feel timings, character gallery, combat bot, store and achievement images. |
| `docs/DESIGN.md` | Design bible: story, twist, endings, regions, bosses. |
| `docs/NEXT_SESSION.md` | Current state, the decisions behind it, and what comes next. |
| `docs/ITCH.md`, `docs/STEAM_ACHIEVEMENTS.md` | Putting the game on itch.io; the Steam achievement list. |
| `itch/`, `steam/` | Store images (also used on this page) and achievement icons. |
