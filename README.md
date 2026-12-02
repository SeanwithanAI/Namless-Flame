# The Nameless Flame

A 2D soulslike metroidvania in the spirit of Death's Gambit. You wake in a nameless tomb,
believing you are the fallen hero returning to finish the war. The March remembers otherwise.

**Status:** Chapter I, *The Cinder March* (about a quarter of the planned 10–15 hour game).
Five bosses (three optional), mercy choices, a talent tree, 41 pieces of lore, three save slots, 20 rooms.

## Play

- **Browser:** open `desktop/app/index.html` in any modern browser (after `./build.sh`).
- **Desktop app:** see *Build the desktop apps* below.

Keyboard, mouse and controller (Xbox, PlayStation, Nintendo layouts detected automatically)
are fully remappable in Options → Controls. F11 or Alt+Enter toggles fullscreen.

## Build the desktop apps (Windows .exe and Linux)

**On GitHub (both platforms):** the *Build desktop apps* workflow runs on every pull request,
on `v*` tags, and from Actions → Build desktop apps → Run workflow. Download the
`nameless-flame-windows-latest` (portable `.exe` and `.zip`) and `nameless-flame-ubuntu-latest`
(`.AppImage` and `.tar.gz`) artifacts from the run.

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
