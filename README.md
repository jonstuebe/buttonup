<img src="assets/icon.svg" width="64" height="64" alt="">

# button up

Created in [T3 Code](https://t3.codes).

A cozy number puzzle: place numbered buttons so neighbors count up, then tap a lit path of three or more to clear it.

- `game/` holds the rules, scoring, undo and saves, in Blood. Run the tests with `blood test` from that folder.
- `web/index.html` draws the game and handles input, sound and settings. The game always fills the screen and never scrolls: the board takes whatever space the rest leaves. How to play is a sheet behind the ? button, and opens by itself on a first visit. Saves use localStorage keys starting `count-`, from the game's first name; keep them, or people lose their games.
- `web/themes.css` and `web/themes.js` are the five themes. To add one, give it a class in the first and a line in `THEMES` in the second.
- `build.mjs` compiles the game into `dist/index.html`. After changing only `web/`, run `node build.mjs --page`, which needs no WebAssembly compiler.
- `sim.mjs` plays the built game with bots.
- `site/` has the website's icons, manifest and link preview. The build copies it into `public/` with the page.

## Deploying

The game is at https://buttonup.jonstuebe.com, as static files on Cloudflare Workers:

```sh
node build.mjs --page && cf deploy public
```
