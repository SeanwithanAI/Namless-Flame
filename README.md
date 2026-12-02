# The Nameless Flame

A 2D soulslike metroidvania in the spirit of Death's Gambit. You wake in a nameless tomb,
believing you are the fallen hero returning to finish the war. The March remembers otherwise.

**Status:** the whole story is playable, from the Nameless Tomb to Castle Varek: four chapters, 60 rooms,
18 bosses (seven optional), mercy choices that decide between three endings, New Game+, a talent tree,
six weapons with their own movesets, armour in three weight classes, weapon reinforcement, twelve Ember Arts (active skills on cooldowns), Heroic rematches of every guardian,
83 pieces of lore, 42 achievements (also on Steam) and three save slots.

## Download and play (Windows and Android)

Open this repository's **Releases** page and download the **latest build**:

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

## Project layout

| Path | What it is |
|---|---|
| `game/src/` | The game, split by system (see `CLAUDE.md`). Concatenated into one HTML file. |
| `build.sh` | Builds `desktop/app/index.html`. |
| `desktop/` | Electron wrapper: native window, fullscreen and window-size control. |
| `tools/` | Map validator, reachability check, lore placement check, headless playtest. |
| `docs/DESIGN.md` | Design bible: story, twist, endings, regions, bosses. |
