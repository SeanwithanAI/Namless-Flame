#!/bin/sh
# Builds the single-file game into desktop/app/index.html (used by the desktop app and the browser version).
cd "$(dirname "$0")"
mkdir -p desktop/app
S=game/src
cat $S/shell_top.html $S/00a_core.js $S/00b_audio.js $S/00c_parts.js $S/00d_font.js $S/00e_music.js \
    $S/10_world.js $S/20_art.js $S/30_entities.js $S/35_arts.js $S/40_bosses.js $S/50_story.js $S/55_life.js $S/58_touch.js $S/60_game.js \
    $S/shell_bot.html > desktop/app/index.html
echo "built desktop/app/index.html ($(wc -c < desktop/app/index.html) bytes)"
