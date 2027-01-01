// Compiles the Blood game to WebAssembly and puts it inside the page: `node build.mjs`.
// `node build.mjs --page` only remakes the page, around the WebAssembly already in dist/.
// Compiling needs Blood 0.0.25 (see mise.toml), and a clang and wasm-ld that can target wasm32,
// named by BLOOD_CC and BLOOD_WASM_LD.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const root = import.meta.dirname, out = `${root}/dist`;
fs.mkdirSync(out, { recursive: true });
if (!process.argv.includes('--page')) execFileSync('mise', ['exec', '--', 'blood', 'build', 'count', '--opt', 's', '--target', 'wasm32-unknown-unknown', '--emit', 'cdylib', '-o', `${out}/count.wasm`],
	{ cwd: `${root}/game`, stdio: 'inherit' });
const wasm = fs.readFileSync(`${out}/count.wasm`);
const web = name => fs.readFileSync(`${root}/web/${name}`, 'utf8');
let page = web('index.html');
for (const [mark, text] of [
	['<link rel="stylesheet" href="themes.css">', `<style>\n${web('themes.css')}</style>`],
	['<script src="themes.js"></script>', `<script>\n${web('themes.js')}</script>`],
	['"__WASM__"', JSON.stringify(wasm.toString('base64'))],
]) {
	if (page.split(mark).length !== 2) throw new Error(`web/index.html needs exactly one ${mark}`);
	page = page.replace(mark, () => text);
}
fs.writeFileSync(`${out}/index.html`, page);
// The website is the same page with its own description, icons and link preview, beside the files in site/.
const meta = /<meta name="claude:search"[^>]*>/, url = 'https://buttonup.jonstuebe.com/';
const about = 'A cozy number puzzle. Place numbered buttons so neighbors count up, then clear the longest path you dare to grow. Five themes, free to play.';
if (!meta.test(page)) throw new Error('web/index.html has lost its claude:search tag');
fs.rmSync(`${root}/public`, { recursive: true, force: true });
fs.cpSync(`${root}/site`, `${root}/public`, { recursive: true });
fs.writeFileSync(`${root}/public/index.html`, page.replace(meta, () => `<meta name="description" content="${about}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="Button Up">
<meta property="og:title" content="Button Up">
<meta property="og:description" content="${about}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${url}preview.png">
<meta name="twitter:card" content="summary_large_image">`));
console.log(`dist/ and public/, with ${Math.round(wasm.length / 1024)} KB of WebAssembly`);
