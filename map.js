// HOLLOW ROW: the whole place as a grid. One cell is 1.6 metres. Level 0 is the cellar, 1 the ground and the street, 4 the attic.
export const S = 1.6, H = 3.2, GW = 64, GD = 58, HX = 21, HZ = 4;
export const yOf = (lv) => (lv - 1) * H;
const plans = [
  ['GGGGGHHHHHHHHH', 'GGGGGHHHHHHHHH', 'GGGGGHHFFFFFFs', 'GGGGGHHFFFFFFs', 'HHHHHHHFFFFFFs', 'JJJJJHHFFFFFF#', 'JJJJJHHHHHHHHH', 'JJJJJHHWWWWWW#', 'JJJJJHHWWWWWW#', 'JJJJJHHWWWWWW#'],
  ['KKKKKPPHDDDDDD', 'KKKKKPPHDDDDDD', 'KKKKKPPHDDDDDv', 'KKKKKHHHDDDDDv', 'HHHHHHHHHHHHHv', 'LLLLLLHHHsssHH', 'LLLLLLHHHHHHHH', 'LLLLLLHHHWWWWW', 'LLLLLLHHHWWWWW', 'LLLLLLHHHWWWWW'],
  ['BBBBBTTHNNNNNN', 'BBBBBTTHNNNNNN', 'BBBBBTTHNNNNNN', 'BBBBBTTHNNNNNN', 'HHHHHHHHHHHHHH', 'RRRsssHHHvvvHH', 'RRRRRRHHHHHHHH', 'RRRRRRHHHMMMMM', 'RRRRRRHHHMMMMM', 'RRRRRRHHHMMMMM'],
  ['OOOOOOHCCCCCCC', 'OOOOOOHCCCCCCC', 'OOOOOOHCCCCCCC', 'OOOOOOHCCCCCCC', 'HHHHHHHHHHHHHH', 'HHHvvvHHHHsssH', 'EEEEEEHHHHHHHH', 'EEEEEEHHHQQQQQ', 'EEEEEEHHHQQQQQ', 'EEEEEEHHHQQQQQ'],
  ['AAAAAAAYYYYYYY', 'AAAAAAAYYYYYYY', 'AAAAAAAYYYYYYY', 'AAAAAAAYYYYYYY', 'AAAAAAAAAAAAAA', 'AAAAAAAAAAvvvA', 'AAAAAAAAAAAAAA', 'XXXXXAAAAAAAAA', 'XXXXXAAAAAAAAA', 'XXXXXAAAAAAAAA'],
];
export const ROOM = { '0H': 'the cellar', '0G': 'the generator room', '0F': 'the furnace room', '0J': 'the cells', '0W': 'the workshop', '0U': 'the tunnel', '1K': 'the kitchen', '1P': 'the pantry', '1H': 'the hall', '1D': 'the dining room', '1L': 'the living room', '1W': 'the sewing room', '1Z': 'the crypt', '1Q': 'the ballroom', '1B': 'the boathouse', '1T': 'the net shed', '1F': 'the ferryman\u2019s hut', '2B': 'the guest bedroom', '2T': 'the bathroom', '2N': 'the nursery', '2H': 'the first floor landing', '2R': 'the study', '2M': 'the master bedroom', '3O': 'the sick room', '3H': 'the second floor landing', '3C': 'the gallery', '3E': 'the trophy room', '3Q': 'the maid\u2019s room', '4A': 'the attic', '4Y': 'the clock room', '4X': 'the attic store' };
export const FLOOR = ['in the cellar', 'on the ground floor', 'on the first floor', 'on the second floor', 'in the attic'];
export const OUT = 'grybjw';
export const grid = plans.map(() => Array.from({ length: GD }, () => Array(GW).fill('#')));
plans.forEach((p, l) => p.forEach((r, z) => [...r].forEach((c, x) => { grid[l][z + HZ][x + HX] = c; })));
// The street, the yards and the graveyard
export const HOUSES = [[1, 2, 5, 5, 8], [3, 9, 5, 5, 8], [5, 15, 5, 4, 8], [9, 37, 5, 5, 8], [11, 43, 5, 4, 8], [2, 2, 23, 5, 7], [4, 9, 23, 5, 7], [6, 16, 23, 5, 7], [8, 23, 23, 6, 7], [10, 31, 23, 6, 7], [12, 39, 23, 6, 7]];
for (let z = 1; z < 33; z++) for (let x = 1; x < GW - 1; x++) if (!(x >= HX && x < HX + 14 && z >= HZ && z < HZ + 10)) grid[1][z][x] = x >= 49 ? 'y' : z >= 17 && z <= 20 ? 'r' : 'g';
for (const [, x, z, w, d] of HOUSES) for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) grid[1][z + j][x + i] = '#';
for (let x = 56; x <= 61; x++) for (let z = 9; z <= 12; z++) grid[1][z][x] = 'Z'; for (let x = 56; x < 59; x++) grid[1][10][x] = 'v';
for (let x = 35; x <= 55; x++) grid[0][10][x] = 'U'; for (let x = 56; x < 59; x++) grid[0][10][x] = 's';
// The river, south of the graveyard: a muddy bank, three huts, a jetty and the water. b = bank, j = jetty, w = water
export const shore = (x) => 44 + Math.round(1.3 * Math.sin(x * .35) + .9 * Math.sin(x * .83 + 1)), BANK = [24, 61], HUTS = [['B', 26, 36, 6, 4], ['T', 44, 35, 4, 3], ['F', 56, 36, 5, 4]], JETTY = [38, 39, 48];
grid[1][33][54] = 'b'; for (let x = BANK[0]; x <= BANK[1]; x++) for (let z = 34; z < GD - 1; z++) grid[1][z][x] = z < shore(x) ? 'b' : 'w';
for (const [c, x, z, w, d] of HUTS) for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) grid[1][z + j][x + i] = c; for (let x = JETTY[0]; x <= JETTY[1]; x++) for (let z = shore(x) - 1; z <= JETTY[2]; z++) grid[1][z][x] = 'j';
// The ballroom of Hollow House
export const HALL = [2, 35, 18, 20]; for (let x = 0; x < HALL[2]; x++) for (let z = 0; z < HALL[3]; z++) grid[1][z + HALL[1]][x + HALL[0]] = 'Q';
// Stairs: lower level, first cell, direction going up. Each one is three cells long.
const h = (l, x, z, dx, dz) => ({ lv: l, x: x + HX, z: z + HZ, dx, dz });
export const STAIRS = [h(0, 13, 2, 0, 1), h(1, 9, 5, 1, 0), h(2, 5, 5, -1, 0), h(3, 10, 5, 1, 0), { lv: 0, x: 56, z: 10, dx: 1, dz: 0 }];
const strip = {}, hole = {}; STAIRS.forEach((s) => { for (let i = 0; i < 3; i++) { const k = `${s.x + s.dx * i},${s.z + s.dz * i}`; strip[s.lv + ':' + k] = s; hole[s.lv + 1 + ':' + k] = s; } });
export const stripAt = (l, x, z) => strip[l + ':' + x + ',' + z], holeAt = (l, x, z) => hole[l + ':' + x + ',' + z];
export const cell = (l, x, z) => (x < 0 || z < 0 || x >= GW || z >= GD || !grid[l] ? '#' : grid[l][z][x]);
export const isOut = (c) => OUT.includes(c);
// Doors: level, x, z, side (0 = east edge of the cell, 1 = south edge), options
const D = [
  [1, 7, 9, 1, { lock: 'brass', n: 'front door' }], [1, 2, -1, 1, { boards: 1, n: 'back door' }], [1, 2, 3, 1], [1, 5, 2, 1], [1, 7, 2, 0], [1, 10, 3, 1], [1, 2, 4, 1], [1, 5, 7, 0, { arch: 1 }], [1, 9, 6, 1],
  [2, 2, 3, 1], [2, 5, 3, 1], [2, 10, 3, 1], [2, 7, 1, 0], [2, 2, 4, 1], [2, 5, 7, 0], [2, 9, 6, 1], [3, 2, 3, 1], [3, 5, 1, 0], [3, 10, 3, 1], [3, 2, 5, 1], [3, 5, 8, 0], [3, 9, 6, 1], [4, 10, 3, 1], [4, 4, 8, 0, { lock: 'store', n: 'attic store' }],
  [0, 4, 2, 0], [0, 4, 6, 0], [0, 6, 3, 0], [0, 8, 6, 1], [0, 13, 6, 0, { boards: 1, n: 'tunnel' }],
].map(([l, x, z, d, o]) => ({ lv: l, x: x + HX, z: z + HZ, d, ...o })).concat([{ lv: 1, x: 60, z: 12, d: 1, lock: 'crypt', n: 'crypt' }, { lv: 1, x: 54, z: 32, d: 1, lock: 'river', boards: 1, n: 'river gate' }, { lv: 1, x: 28, z: 39, d: 1 }, { lv: 1, x: 31, z: 37, d: 0 }, { lv: 1, x: 45, z: 37, d: 1 }, { lv: 1, x: 55, z: 37, d: 0 }]);
export const doors = D.map((d, i) => ({ ...d, i, open: d.arch ? 1 : 0, want: d.arch ? 1 : 0 }));
const dk = {}; doors.forEach((d) => { dk[`${d.lv}:${d.x}:${d.z}:${d.d}`] = d; });
export const gate = { x: 0, z: 18, open: 0 };
// What stands between two cells: '' (nothing), wall, rail, fence, door, low (top of a stair, seen from below)
export function edge(l, x, z, d) {
  const k = dk[`${l}:${x}:${z}:${d}`]; if (k) return { t: 'door', door: k }; const X = x + (d ? 0 : 1), Z = z + (d ? 1 : 0), a = cell(l, x, z), b = cell(l, X, Z); if (a === '#' && b === '#') return null;
  const sa = stripAt(l, x, z), sb = stripAt(l, X, Z), va = holeAt(l, x, z), vb = holeAt(l, X, Z);
  if (sa || sb) { if (sa === sb) return null; const s = sa || sb, [ox, oz] = sa ? [X, Z] : [x, z]; if (ox === s.x - s.dx && oz === s.z - s.dz) return null; if (ox === s.x + s.dx * 3 && oz === s.z + s.dz * 3) return { t: 'low' }; return { t: 'wall' }; }
  if (va || vb) { if (va === vb) return null; const s = va || vb, [ox, oz] = va ? [X, Z] : [x, z]; if (ox === s.x + s.dx * 3 && oz === s.z + s.dz * 3) return null; return { t: 'HAZ'.includes(cell(l, ox, oz)) ? 'rail' : 'wall' }; }
  if (a === b) return null; if (isOut(a) && isOut(b)) return a === 'w' || b === 'w' ? { t: 'bank' } : a === 'y' || b === 'y' ? (a === 'r' || b === 'r' ? null : { t: 'fence' }) : null; return { t: 'wall' };
}
const E = {}; export const edgeAt = (l, x, z, d) => { const k = ((l * 64 + z + 1) * 128 + x + 1) * 2 + d; return k in E ? E[k] : (E[k] = edge(l, x, z, d)); };
const between = (l, x, z, dx, dz) => (dx === 1 ? edgeAt(l, x, z, 0) : dx === -1 ? edgeAt(l, x - 1, z, 0) : dz === 1 ? edgeAt(l, x, z, 1) : edgeAt(l, x, z - 1, 1));
const DIR = [[1, 0], [-1, 0], [0, 1], [0, -1]]; export const heavy = new Set(), tight = new Set(); // cells filled by big furniture
export const key = (l, x, z) => (l * GD + z) * GW + x;
// Neighbours a walker can reach. Ghosts ignore locks and boards.
export function near(l, x, z, ghost) {
  const out = [], s = stripAt(l, x, z);
  for (const [dx, dz] of DIR) { const e = between(l, x, z, dx, dz), X = x + dx, Z = z + dz; if (s && e?.t === 'low') { out.push([l + 1, X, Z]); continue; } if (e && !(e.t === 'door' && (ghost || (!e.door.lock && !e.door.boards)))) continue; if (cell(l, X, Z) === '#') continue; const v = holeAt(l, X, Z); if (v) { out.push([l - 1, X, Z]); continue; } if (heavy.has(key(l, X, Z)) || tight.has(key(l, x, z) + ':' + dx + dz)) continue; out.push([l, X, Z]); }
  return out;
}
export function path(a, b, ghost, max = 6000) {
  const goal = key(...b), start = key(...a); if (goal === start) return []; const from = new Map([[start, null]]), q = [a]; let i = 0;
  while (i < q.length && i < max) { const c = q[i++]; for (const n of near(...c, ghost)) { const k = key(...n); if (from.has(k)) continue; from.set(k, c); if (k === goal) { const p = [n]; let u = c; while (u && key(...u) !== start) { p.push(u); u = from.get(key(...u)); } return p.reverse(); } q.push(n); } } return null;
}
export function flood(a, ghost, far = 40) { const d = new Map([[key(...a), 0]]), q = [a], out = []; for (let i = 0; i < q.length; i++) { const c = q[i], n0 = d.get(key(...c)); out.push([c, n0]); if (n0 >= far) continue; for (const n of near(...c, ghost)) { const k = key(...n); if (!d.has(k)) { d.set(k, n0 + 1); q.push(n); } } } return out; }
export const at = (v) => Math.floor(v / S), mid = (c) => (c + .5) * S;
export function groundY(l, x, z) { const cx = at(x), cz = at(z), s = stripAt(l, cx, cz); if (!s) return yOf(l); const p = s.dx ? (s.dx > 0 ? x - s.x * S : (s.x + 1) * S - x) : (s.dz > 0 ? z - s.z * S : (s.z + 1) * S - z); return yOf(l) + Math.max(0, Math.min(1, p / (S * 3))) * H; }
// True when nothing blocks a straight look between two points on one level
export function sees(l, x0, z0, x1, z1) { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / .35); let cx = at(x0), cz = at(z0); for (let i = 1; i <= n; i++) { const X = at(x0 + (x1 - x0) * i / n), Z = at(z0 + (z1 - z0) * i / n); if (X === cx && Z === cz) continue; const block = (e) => e && e.t !== 'rail' && e.t !== 'fence' && e.t !== 'bank' && !(e.t === 'door' && e.door.open > .5); if (X !== cx && block(between(l, cx, cz, X - cx, 0))) return false; if (Z !== cz && block(between(l, X, cz, 0, Z - cz))) return false; cx = X; cz = Z; if (cell(l, cx, cz) === '#') return false; } return true; }
