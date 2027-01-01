<img src="assets/icon.svg" width="64" height="64" alt="">

# button up

Created in [T3 Code](https://t3.codes).

A cozy number puzzle: place numbered buttons so neighbors count up, then tap a lit path of three or more to clear it. Classic goes on for as long as you can. Challenge is a trail of levels, each with a goal and only so many buttons.

- `game/` holds the rules, scoring, undo and saves, in Blood. Run the tests with `blood test` from that folder.
- `web/index.html` draws the game and handles input, sound and settings. The game always fills the screen and never scrolls: the board takes whatever space the rest leaves. How to play is a sheet behind the ? button, and opens by itself on a first visit. Saves use localStorage keys starting `count-`, from the game's first name; keep them, or people lose their games.
- `game/levels.blood` has Challenge's levels: goal, board, buttons, power-ups and what earns each star. A level deals the same every time. To add one, describe it there, raise `LEVELS`, and give it a name in `NAMES` in `web/index.html`. Then run `node sim.mjs levels`, which says how often bots pass each level and with how many buttons. Where the goal is to clear the starting buttons (`length: 0`), the ones still there glow blue.
- Classic's save is `count-blood`, as it was before Challenge, so old games and best scores carry on. The first start after the update also copies that save, as it is, to `count-before-challenge`, and a higher best in there is kept. Challenge keeps its level in `count-trail` and its stars in `count-stars`.
- `web/forest.css` and `web/forest.js` are the look: the forest, the trail and the snail.
- `web/textures/` has the board, pines, moss, bark, paper, leaf litter, dirt and dialog frame. `art/forest_tiles.blood` paints them with Bloodshot: copy it to `src/examples/flagship/` there, run `./scripts/bloodshot build forest_tiles && ./target/forest_tiles`, and turn the `.pam` files in `target/forest/` into WebP with `cwebp -q 80`. The website serves them as files; `dist/index.html` has them inside.
- `web/guide.css` and `web/guide.js` are the field guide: a friend for each five levels, worked out from `count-stars`, and badges, kept in `count-badges`. Each badge is a test of what the page shows before and after a move.
- `build.mjs` compiles the game into `dist/index.html`. After changing only `web/`, run `node build.mjs --page`, which needs no WebAssembly compiler.
- On the website only, `web/sw.js` keeps a copy of the whole game so it opens offline, and `web/offline.js` shows a small message when a new version is ready. The build gives each version its own name from its contents. Service workers need `https` or `localhost`.
- In Classic, power-ups come at 300, 900, 1800, 3000 points and so on: new buttons, remove, then switch, and around again.
- Numbers are dealt from a bag with two of each per round, and the three on offer are never all the same. Fairer dealing makes games much longer, so run `sim.mjs` after changing it.
- The website serves its own fonts from `site/fonts/`. Baloo 2, Caprasimo and Lexend are under the Open Font License, in `LICENSES.txt` there.
- `sim.mjs` plays the built game with bots.
- `site/` has the website's icons, manifest and link preview. The build copies it into `public/` with the page.

## Deploying

The game is at https://buttonup.jonstuebe.com, as static files on Cloudflare Workers:

```sh
node build.mjs --page && cf deploy public
```
