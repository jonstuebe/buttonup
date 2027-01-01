// Compiles the Blood game to WebAssembly and puts it inside the page: `node build.mjs`.
// `node build.mjs --page` only remakes the page, around the WebAssembly already in dist/.
// Compiling needs Blood 0.0.25 (see mise.toml), and a clang and wasm-ld that can target wasm32,
// named by BLOOD_CC and BLOOD_WASM_LD.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
const root = import.meta.dirname, out = `${root}/dist`;
fs.mkdirSync(out, { recursive: true });
if (!process.argv.includes('--page')) execFileSync('mise', ['exec', '--', 'blood', 'build', 'count', '--opt', 's', '--target', 'wasm32-unknown-unknown', '--emit', 'cdylib', '-o', `${out}/count.wasm`],
	{ cwd: `${root}/game`, stdio: 'inherit' });
const wasm = fs.readFileSync(`${out}/count.wasm`);
const web = name => fs.readFileSync(`${root}/web/${name}`, 'utf8');
// Textures are files beside the page on the website, and inside the page in dist/.
const art = (html, to) => html.replace(/textures\/(\w+\.webp)/g, (_, name) => to(name));
let page = web('index.html');
for (const [mark, text] of [
	['<link rel="stylesheet" href="forest.css">', `<style>\n${web('forest.css')}</style>`],
	['<link rel="stylesheet" href="guide.css">', `<style>\n${web('guide.css')}</style>`],
	['<script src="forest.js"></script>', `<script>\n${web('forest.js')}</script>`],
	['<script src="guide.js"></script>', `<script>\n${web('guide.js')}</script>`],
	['"__WASM__"', JSON.stringify(wasm.toString('base64'))],
]) {
	if (page.split(mark).length !== 2) throw new Error(`web/index.html needs exactly one ${mark}`);
	page = page.replace(mark, () => text);
}
fs.writeFileSync(`${out}/index.html`, art(page, name => `data:image/webp;base64,${fs.readFileSync(`${root}/web/textures/${name}`, 'base64')}`));
// The website is the same page with its own description, icons, link preview and fonts, beside the files in
// site/. A service worker keeps a copy of it all for playing offline.
const meta = /<meta name="claude:search"[^>]*>/, url = 'https://buttonup.jonstuebe.com/';
const about = 'A cozy number puzzle. Place numbered buttons so neighbors count up, then clear the longest path you dare to grow. Play on and on, or follow the trail of levels. Free to play.';
if (!meta.test(page)) throw new Error('web/index.html has lost its claude:search tag');
fs.rmSync(`${root}/public`, { recursive: true, force: true });
fs.cpSync(`${root}/site`, `${root}/public`, { recursive: true });
fs.cpSync(`${root}/web/textures`, `${root}/public/textures`, { recursive: true });
const google = /<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>/;
if (!google.test(page)) throw new Error('web/index.html has lost its fonts link');
const site = page.replace(google, () => `<style>\n${web('fonts.css')}</style>`).replace('</body>', () => `<script>\n${web('offline.js')}</script></body>`).replace(meta, () => `<meta name="description" content="${about}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="Button Up">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta property="og:title" content="Button Up">
<meta property="og:description" content="${about}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${url}preview.png">
<meta name="twitter:card" content="summary_large_image">`);
fs.writeFileSync(`${root}/public/index.html`, art(site, name => `/textures/${name}`));
// The link preview and the licenses aren't part of playing. Any change to the rest makes a new version.
const files = fs.readdirSync(`${root}/public`, { recursive: true, withFileTypes: true }).filter(f => f.isFile() && !/^preview|\.txt$/.test(f.name))
	.map(f => `${f.parentPath}/${f.name}`.slice(`${root}/public`.length)).sort();
const hash = createHash('sha256').update(web('sw.js'));
for (const f of files) hash.update(f).update(fs.readFileSync(`${root}/public${f}`));
fs.writeFileSync(`${root}/public/sw.js`, web('sw.js').replace('__VERSION__', hash.digest('hex').slice(0, 12)).replace('["__FILES__"]', JSON.stringify(files.map(f => f === '/index.html' ? '/' : f))));
console.log(`dist/ and public/, with ${Math.round(wasm.length / 1024)} KB of WebAssembly`);
