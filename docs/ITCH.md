# Putting The Nameless Flame on itch.io

Everything comes from the GitHub **Releases → latest** build, which the workflow makes on every push:

| File | itch.io "Kind" | Notes |
|---|---|---|
| `NamelessFlame-web.zip` | HTML (*This file will be played in the browser*) | `index.html` at the root of the zip |
| `NamelessFlame-<version>-win-x64.zip` | Windows | extract, run `The Nameless Flame.exe` |
| `NamelessFlame-<version>-portable.exe` | Windows (optional) | one file, nothing to extract |
| `NamelessFlame-android.apk` | Android | players download and open it |

Store images are in `itch/` (made by `node tools/itch.js`): `cover.png` (630x500), `banner.jpg` (1280x720, the title art,
also the README header) and nine 1920x1080 screenshots from Chapters I–III (six in play, the Drowned Coast docks, the
Ember Arts menu and the map). None of them show the castle.

## Upload, step by step
1. itch.io → **Upload new project**. Title *The Nameless Flame*. **Kind of project: HTML.**
2. Classification: *Games*. Release status: *Released* (or *In development*). Pricing: free, or *No payments* /
   *Donate*, as you like.
3. **Uploads:**
   - `NamelessFlame-web.zip`: tick **This file will be played in the browser**.
   - The Windows `.zip` (and the portable `.exe` if you want it): tick **Windows**.
   - `NamelessFlame-android.apk`: tick **Android**.
4. **Embed options:** viewport **960 × 540**, tick **Mobile friendly** with **Landscape** orientation,
   tick **Fullscreen button**, and leave *Automatically start on page load* off (the click to start lets the sound
   play straight away).
5. Paste the description below, add the cover image and screenshots, pick the genre (*Action*) and tags.
6. Visibility: **Restricted** (only people with the link, or a secret URL) while you show friends; **Public** later.

Optional: itch's command-line uploader `butler` pushes updates without the web page:
`butler push NamelessFlame-web.zip <you>/the-nameless-flame:html5` (and `:windows`, `:android` channels).

## Good to know (worth a line on the page)
- **Saves** in the browser live in that browser on that device. Clearing site data deletes them, and a different
  browser starts fresh. The Windows and Android apps keep their own saves and keep them across updates.
- **Windows** may warn that the app is unrecognised (it is not code-signed): *More info → Run anyway*.
- **Android:** allow installing from your browser or files app when asked. Touch controls appear on the screen and
  hide themselves when a controller is connected (handhelds such as the AYN Thor, or a Bluetooth pad).
- **Controllers** work everywhere (Xbox, PlayStation, Nintendo and Steam Deck layouts are recognised); every
  control can be rebound in Options → Controls.

## Suggested tags
Soulslike, Metroidvania, Dark Fantasy, 2D, Action, Boss battle, Story Rich, Singleplayer, Controller support,
Multiple Endings.

## Description (ready to paste)

> **You wake in a nameless tomb with ash-white hair and the hero's name. The March remembers otherwise.**
>
> *The Nameless Flame* is a dark 2D soulslike metroidvania. Prince Varek's war burned the March of Elmorra for three
> years, until Aldren the Dawnblade met him on the castle wall and both fell into the smoke. Now someone has come back.
> Each guardian you defeat holds a flame that answers to you. **Take it** for its full power, or **spare** them and
> let them live. The March will remember which.
>
> - Four chapters: the burning Cinder March, the Drowned Coast, the Frost Peaks and Castle Varek
> - 18 guardians, from a burned shepherd and a witch who sings lullabies to a drowned admiral and a white widow in a
>   bell-tower, and what waits in the castle
> - Committed, readable combat: light and heavy attacks, parries, rolls through danger, six weapons (longsword, greatsword,
>   spear, twin daggers, scythe and ember gauntlets), each with its own moves and skill, and armour from light to heavy
> - Double jump, shadow dash, grapple, swim, climb: old paths open as your power returns
> - Mercy shapes the story: three endings, then New Game+
> - A talent tree and twelve Ember Arts to learn, weapon reinforcement, 83 pieces of lore and 42 achievements
> - Heroic rematches: once a chapter is done, wake its guardians again at any shrine, fiercer than before
> - Original soundtrack and art, all made in code
> - Keyboard and mouse, any controller, or touch
>
> *What does the ash remember?*
>
> Made by SCreativeStudio. Thank you for playing.
