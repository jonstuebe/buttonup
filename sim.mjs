// Plays the built game with simple bots, through the same WebAssembly the page uses: `node sim.mjs [games]`.
// Each bot drops a tile where it joins the longest path (a casual one often misses it), and clears
// a path once it is `want` long, or sooner when the board gets tight. They use power-ups when stuck:
// fresh buttons when nothing in the tray extends a path, and the other two on a nearly full board.
// `node sim.mjs 200 none` plays without them.
import fs from 'node:fs';
const games = +process.argv[2] || 200, powers = process.argv[3] !== 'none';
const { instance } = await WebAssembly.instantiate(fs.readFileSync(`${import.meta.dirname}/dist/count.wasm`), {});
const x = instance.exports, dec = new TextDecoder(); x.__wasm_call_ctors?.();
const SIZE = 1 << 16, buf = x.blood_alloc(SIZE, 16) >>> 0;
const look = h => JSON.parse(dec.decode(new Uint8Array(x.memory.buffer, buf, x.count_read(h, 0, buf, SIZE)).slice()));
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
for (const b of bots) {
	const moves = [], scores = [], tops = [], longest = []; let capped = 0, used = 0;
	for (let g = 0; g < games; g++) {
		x.count_restart(h, g * 7919 + 13);
		let m = 0, l = look(h);
		while (!l.over && m < CAP) {
			const room = l.cells.filter(v => !v).length;
			const p = l.lit.filter(p => p.cells.length >= b.want || room <= b.room)[0] ?? (l.full ? l.lit[0] : null);
			const taken = l.cells.flatMap((v, i) => v ? [i] : []), one = () => taken[Math.floor(rnd() * taken.length)];
			if (p) x.count_tap(h, p.cells[0]);
			else if (powers && l.powers[0] && Math.max(...l.reach.flat()) < 3 && x.count_power(h, 0, 0, 0)) used++;
			else if (room < 2 && (powers || l.full) && l.powers[1] && x.count_power(h, 1, one(), 0)) used++;
			else if (room < 2 && (powers || l.full) && l.powers[2] && x.count_power(h, 2, one(), one())) used++;
			else if (l.full) { if (!powers) break; continue; }
			else {
				const all = []; l.reach.forEach((r, i) => r.forEach((n, c) => n && all.push([rnd() < b.miss ? 1 : n, rnd(), i, c])));
				const [, , i, c] = all.sort((a, b) => b[0] - a[0] || a[1] - b[1])[0];
				x.count_place(h, i, c); m++;
			}
			l = look(h);
		}
		if (m >= CAP) capped++;
		moves.push(m); scores.push(l.score); tops.push(l.top); longest.push(l.longest);
	}
	const q = (a, f) => a.sort((a, b) => a - b)[Math.floor((a.length - 1) * f)];
	console.log(b.name.padEnd(22), `tiles ${q(moves, .1)}/${q(moves, .5)}/${q(moves, .9)}`, ` score ${q(scores, .1)}/${q(scores, .5)}/${q(scores, .9)}`, ` top ${q(tops, .5)}`, ` longest ${q(longest, .5)}`, ` capped ${capped}  power-ups a game ${(used / games).toFixed(1)}`);
}
