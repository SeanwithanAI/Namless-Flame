# The Nameless Flame

A 2D soulslike metroidvania in the spirit of Death's Gambit, by SCreativeStudio. You wake in a nameless tomb,
believing you are the fallen hero returning to finish the war. The March remembers otherwise.

Repository: [SeanwithanAI/Namless-Flame](https://github.com/SeanwithanAI/Namless-Flame) (formerly *CinderWake*).

**Status:** the whole story is playable, from the Nameless Tomb to Castle Varek:
- four chapters, 60 rooms and 18 bosses (seven optional);
- mercy choices that decide between three endings, and New Game+;
- a talent tree, twelve Ember Arts (active skills on cooldowns), six weapons with their own movesets, armour in three
  weight classes and weapon reinforcement;
- Heroic rematches of every guardian;
- 83 pieces of lore, 42 achievements (also on Steam) and three save slots;
- a synthesised score with no audio files. Each chapter's guardians have their own fight theme, and the music cuts out
  when a guardian winds up a big attack, then crashes back in on the hit.

## Download and play (Windows and Android)

Download the **[latest build](https://github.com/SeanwithanAI/Namless-Flame/releases/latest)** from the Releases page:

- `NamelessFlame-<version>-win-x64.zip`: extract it and run `The Nameless Flame.exe`, or
- `NamelessFlame-<version>-portable.exe`: a single file you can run directly.
- `NamelessFlame-android.apk`: open it on an Android phone or tablet (allow installs from your browser or files app
  when asked). It has on-screen touch controls, which hide themselves whenever a controller is connected (a handheld's
  built-in one, such as the AYN Thor's, or a Bluetooth pad).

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
| `itch/`, `steam/` | Store images and achievement icons. |
