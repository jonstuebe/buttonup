<img src="assets/icon.svg" width="64" height="64" alt="">

# button up

Created in [T3 Code](https://t3.codes).

A cozy number puzzle: place numbered buttons so neighbors count up, then tap a lit path of three or more to clear it.

- `game/` holds the rules, scoring, undo and saves, in Blood. Run the tests with `blood test` from that folder.
- `web/index.html` draws the game and handles input, sound and settings. The game always fills the screen and never scrolls: the board takes whatever space the rest leaves. How to play is a sheet behind the ? button, and opens by itself on a first visit. Saves use localStorage keys starting `count-`, from the game's first name; keep them, or people lose their games.
- `web/themes.css` and `web/themes.js` are the five themes. To add one, give it a class in the first and a line in `THEMES` in the second.
- `build.mjs` compiles the game into `dist/index.html`. After changing only `web/`, run `node build.mjs --page`, which needs no WebAssembly compiler.
- On the website only, `web/sw.js` keeps a copy of the whole game so it opens offline, and `web/offline.js` shows a small message when a new version is ready. The build gives each version its own name from its contents. Service workers need `https` or `localhost`.
- Power-ups come at 300, 900, 1800, 3000 points and so on: new buttons, remove, then switch, and around again.
- Numbers are dealt from a bag with two of each per round, and the three on offer are never all the same. Fairer dealing makes games much longer, so run `sim.mjs` after changing it.
- The website serves its own fonts from `site/fonts/`. They're under the Open Font License, in `LICENSES.txt` there.
- `sim.mjs` plays the built game with bots.
- `site/` has the website's icons, manifest and link preview. The build copies it into `public/` with the page.

## Deploying

The game is at https://buttonup.jonstuebe.com, as static files on Cloudflare Workers:

```sh
node build.mjs --page && cf deploy public
```
