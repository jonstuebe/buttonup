// Plays the built game with simple bots, through the same WebAssembly the page uses: `node sim.mjs [games]`.
// Each bot drops a tile where it joins the longest path (a casual one often misses it), and clears
// a path once it is `want` long, or sooner when the board gets tight. They use power-ups when stuck:
// fresh buttons when nothing in the tray extends a path, and the other two on a nearly full board.
// `node sim.mjs 200 none` plays without them.
// `node sim.mjs levels [games]` plays Challenge's levels: how often each bot passes, and with how many buttons.
import fs from 'node:fs';
const levels = process.argv[2] === 'levels', games = +process.argv[levels ? 3 : 2] || 200, powers = process.argv[3] !== 'none';
const { instance } = await WebAssembly.instantiate(fs.readFileSync(`${import.meta.dirname}/dist/count.wasm`), {});
const x = instance.exports, dec = new TextDecoder(); x.__wasm_call_ctors?.();
const SIZE = 1 << 16, buf = x.blood_alloc(SIZE, 16) >>> 0;
// Reading can grow the memory, which replaces its buffer, so the buffer is looked up after.
const look = h => { const n = x.count_read(h, 0, buf, SIZE); return JSON.parse(dec.decode(new Uint8Array(x.memory.buffer, buf, n).slice())); };
let s = 1; const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
const bots = [
	{ name: 'hasty: clears at 3', want: 3, room: 0, miss: .25 },
	{ name: 'casual: grows to 4', want: 4, room: 6, miss: .25 },
	{ name: 'casual: grows to 5', want: 5, room: 6, miss: .25 },
	{ name: 'greedy: grows to 7', want: 7, room: 4, miss: .25 },
	{ name: 'careful: grows to 5', want: 5, room: 6, miss: 0 },
	{ name: 'random tiles', want: 3, room: 0, miss: 1 },
];
const h = x.count_new(1, 0, 0), CAP = 1500;
const q = (a, f) => a.sort((a, b) => a - b)[Math.floor((a.length - 1) * f)];
// Plays one game to its end, and returns the last look and how many tiles and power-ups it took.
function play(b) {
	let m = 0, used = 0, l = look(h);
	while (!l.over && !l.won && m < CAP) {
		const inside = l.cells.map((_, i) => i % 6 < l.side && i / 6 < l.side);
		const room = l.cells.filter(v => !v).length, spent = l.level && !l.spare;
		// In a level, a bot grows paths to the goal's length and no further.
		const want = l.level ? l.length || l.ready : b.want;
		const p = l.lit.find(p => p.cells.length >= want || room <= b.room) ?? (l.full || spent ? l.lit[0] : null);
		const taken = l.cells.flatMap((v, i) => v && v < 10 ? [i] : []), one = () => taken[Math.floor(rnd() * taken.length)];
		if (p) x.count_tap(h, p.cells[0]);
		else if (powers && l.powers[0] && Math.max(...l.reach.flat()) < 3 && (!l.level || m > 3) && x.count_power(h, 0, 0, 0)) used++;
		else if ((room < 2 || spent) && (powers || l.full) && l.powers[1] && x.count_power(h, 1, one(), 0)) used++;
		else if ((room < 2 || spent) && (powers || l.full) && l.powers[2] && x.count_power(h, 2, one(), one())) used++;
		else if (l.full || spent) { if (!powers) break; continue; }
		else {
			const all = []; l.reach.forEach((r, i) => r.forEach((n, c) => n && inside[c] && all.push([rnd() < b.miss ? 1 : n, rnd(), i, c])));
			const [, , i, c] = all.sort((a, b) => b[0] - a[0] || a[1] - b[1])[0];
			x.count_place(h, i, c); m++;
		}
		l = look(h);
	}
	return { l, m, used };
}
if (levels) {
	for (let n = 1; n <= look(h).levels; n++) {
		const out = [];
		for (const b of [bots[1], bots[4]]) {
			const wins = [], stars = [0, 0, 0, 0];
			for (let g = 0; g < games; g++) { x.count_level(h, n); const { l, m } = play(b); if (l.won) wins.push(m); stars[l.stars]++; }
			out.push(`${b.name.split(':')[0]} passes ${String(Math.round(wins.length / games * 100)).padStart(3)}% with ${[.1, .3, .5, .9].map(f => q(wins, f)).join('/')}, three stars ${Math.round(stars[3] / games * 100)}%`);
		}
		x.count_level(h, n);
		console.log(`level ${String(n).padStart(2)}, ${look(h).spare} buttons: ${out.join('   ')}`);
	}
} else for (const b of bots) {
	const moves = [], scores = [], tops = [], longest = []; let capped = 0, used = 0;
	for (let g = 0; g < games; g++) {
		x.count_restart(h, g * 7919 + 13);
		const r = play(b);
		if (r.m >= CAP) capped++;
		used += r.used; moves.push(r.m); scores.push(r.l.score); tops.push(r.l.top); longest.push(r.l.longest);
	}
	console.log(b.name.padEnd(22), `tiles ${q(moves, .1)}/${q(moves, .5)}/${q(moves, .9)}`, ` score ${q(scores, .1)}/${q(scores, .5)}/${q(scores, .9)}`, ` top ${q(tops, .5)}`, ` longest ${q(longest, .5)}`, ` capped ${capped}  power-ups a game ${(used / games).toFixed(1)}`);
}
