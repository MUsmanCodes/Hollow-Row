// Real people. The body, faces, hair and clothes come from the free MakeHuman data (CC0). This file loads that data,
// gives each person their own shape, fits the clothes to it, and hangs everything on the same skeleton the game moves.
import * as T from 'three';
import { WEAK } from './art.js';
const SRC = 'https://cdn.jsdelivr.net/npm/ara3d-data@1.4.0/assets/', TA = { Uint16Array, Uint32Array, Float32Array, Uint8Array, Int16Array };
async function bytes(u) { for (let i = 0; ; i++) try { const r = await fetch(SRC + u); if (!r.ok) throw Error(u + ' ' + r.status); return new Uint8Array(await r.arrayBuffer()); } catch (e) { if (i > 1) throw e; await new Promise((f) => setTimeout(f, 700)); } }
// One data file: a short header, then plain number lists
async function pack(u) {
  let b = await bytes(u); if (b[0] === 31 && b[1] === 139) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const n = new DataView(b.buffer).getUint32(4, true), h = JSON.parse(new TextDecoder().decode(b.subarray(8, 8 + n))), a = {}; for (const q of h.arrays) a[q.name] = new TA[q.type](b.buffer, 8 + n + q.offset, q.length); return { m: h.meta, a };
}
const got = {}, once = (u) => (got[u] ||= pack(u));
const texs = {}; const tex = (n, srgb = 1) => (texs[n] ||= new Promise((ok, no) => new T.TextureLoader().load(SRC + n, (t) => { t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.anisotropy = WEAK ? 2 : 8; ok(t); }, undefined, () => no(Error(n)))));
// Which of our bones each source bone belongs to
const BONE = (n) => { const s = n.endsWith('.L') ? 'L' : 'R'; if (/^finger1|^metacarpal|^wrist/.test(n)) return 'hand' + s; if (/^finger[2-5]-1/.test(n)) return 'finA' + s; if (/^finger[2-5]/.test(n)) return 'finB' + s; if (/^lowerarm/.test(n)) return 'fore' + s; if (/^upperarm/.test(n)) return 'arm' + s; if (/^(shoulder|clavicle|breast|spine0[12])/.test(n)) return 'chest'; if (/^spine0[34]/.test(n)) return 'spine'; if (/^(spine05|root|pelvis)/.test(n)) return 'hips'; if (/^upperleg/.test(n)) return 'leg' + s; if (/^lowerleg/.test(n)) return 'shin' + s; if (/^(foot|toe)/.test(n)) return 'foot' + s; return /^neck/.test(n) ? 'neck' : 'head'; };
const HEADS = { hips: 'root____head', spine: 'spine04____head', chest: 'spine02____head', neck: 'neck01____head', head: 'head____head' }; for (const s of 'LR') Object.assign(HEADS, { ['arm' + s]: `upperarm01.${s}____head`, ['fore' + s]: `lowerarm01.${s}____head`, ['hand' + s]: `wrist.${s}____head`, ['finA' + s]: `finger3-1.${s}____head`, ['finB' + s]: `finger3-2.${s}____head`, ['leg' + s]: `upperleg01.${s}____head`, ['shin' + s]: `lowerleg01.${s}____head`, ['foot' + s]: `foot.${s}____head` });
export const BONES = Object.keys(HEADS), UP = { spine: 'hips', chest: 'spine', neck: 'chest', head: 'neck' }; for (const s of 'LR') Object.assign(UP, { ['arm' + s]: 'chest', ['fore' + s]: 'arm' + s, ['hand' + s]: 'fore' + s, ['finA' + s]: 'hand' + s, ['finB' + s]: 'finA' + s, ['leg' + s]: 'hips', ['shin' + s]: 'leg' + s, ['foot' + s]: 'shin' + s });
let base, index;
async function shape(P, list) { // list: [target name, amount]
  await Promise.all(list.map(async ([n, k]) => { const f = index.targets[n]; if (!f || !k) return; const { m, a } = await once('web/targets/' + f), [o, c, q] = m.targets[n], s = (lo, hi, i) => ((lo[i] | hi[i] << 8) << 16 >> 16); let v = 0, x = 0, y = 0, z = 0; for (let i = o; i < o + c; i++) { v += a.idx[i]; x += s(a.xlo, a.xhi, i); y += s(a.ylo, a.yhi, i); z += s(a.zlo, a.zhi, i); P[v * 3] += (x << 16 >> 16) * q * k; P[v * 3 + 1] += (y << 16 >> 16) * q * k; P[v * 3 + 2] += (z << 16 >> 16) * q * k; } }));
}
export async function start() { [base, index] = await Promise.all([once('base.pack'), bytes('web/index.json').then((b) => JSON.parse(new TextDecoder().decode(b)))]); }
// Turn faces of any size with separate picture points into triangles
function mesh(P, W, f, skip) {
  const key = new Map(), pos = [], uv = [], si = [], sw = [], I = [], add = (v, u) => { const k = v * 65536 + u; let i = key.get(k); if (i === undefined) { i = pos.length / 3; key.set(k, i); pos.push(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]); uv.push(f.uvs[u * 2], f.uvs[u * 2 + 1]); for (let j = 0; j < 4; j++) { si.push(W.i[v * 4 + j]); sw.push(W.w[v * 4 + j]); } } return i; };
  let o = 0; const n = f.faceSizes?.length || f.faceVerts.length / 4; for (let k = 0; k < n; k++) { const s = f.faceSizes?.length ? f.faceSizes[k] : 4; let out = 0; for (let j = 0; j < s; j++) if (skip && skip[f.faceVerts[o + j]]) out = 1; if (!out) { const q = []; for (let j = 0; j < s; j++) q.push(add(f.faceVerts[o + j], f.faceUVs[o + j])); for (let j = 1; j < s - 1; j++) if (q[0] !== q[j] && q[j] !== q[j + 1] && q[0] !== q[j + 1]) I.push(q[0], q[j], q[j + 1]); } o += s; }
  // Smooth slopes are worked out on the joined surface, so picture seams don't show
  const N = new Float32Array(P.length), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(); o = 0; for (let k = 0; k < n; k++) { const s = f.faceSizes?.length ? f.faceSizes[k] : 4, v = (j) => f.faceVerts[o + j] * 3; for (let j = 1; j < s - 1; j++) { const i0 = v(0), i1 = v(j), i2 = v(j + 1); a.set(P[i1] - P[i0], P[i1 + 1] - P[i0 + 1], P[i1 + 2] - P[i0 + 2]); b.set(P[i2] - P[i0], P[i2 + 1] - P[i0 + 1], P[i2 + 2] - P[i0 + 2]); c.crossVectors(a, b); for (const i of [i0, i1, i2]) { N[i] += c.x; N[i + 1] += c.y; N[i + 2] += c.z; } } o += s; }
  const nor = new Float32Array(pos.length); for (const [k, i] of key) { const v = Math.floor(k / 65536) * 3, l = Math.hypot(N[v], N[v + 1], N[v + 2]) || 1; nor[i * 3] = N[v] / l; nor[i * 3 + 1] = N[v + 1] / l; nor[i * 3 + 2] = N[v + 2] / l; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('skinIndex', new T.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4)); g.setIndex(I); return g;
}
const top4 = (w) => { const L = Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 4), s = L.reduce((a, b) => a + b[1], 0) || 1; return L.map(([b, v]) => [+b, v / s]); };
const REST = { arm: [.39, -.92, -.02], fore: [.33, -.94, .1] }; // how the arms hang when nothing moves them
// spec: { h height, shape: [[target, amount]], wear: [[file, material options]], body: material, hide }
export async function person(spec) {
  const src = base.a, P = new Float32Array(src.positions); await shape(P, spec.shape); const packs = await Promise.all(spec.wear.map(([f]) => once('proxies/' + f + '.pack'))), nb = src.wOff.length - 1;
  // Height and floor
  let lo = 1e9, hi = -1e9; for (let v = 0; v < 13380; v++) { lo = Math.min(lo, P[v * 3 + 1]); hi = Math.max(hi, P[v * 3 + 1]); }
  const k = spec.h / (hi - lo); for (let i = 0; i < P.length; i += 3) { P[i] *= k; P[i + 1] = (P[i + 1] - lo) * k; P[i + 2] *= k; }
  const joint = (n) => { const L = base.m.joints[n], r = [0, 0, 0]; for (const v of L) for (let i = 0; i < 3; i++) r[i] += P[v * 3 + i] / L.length; return r; }, J = {}; for (const b of BONES) J[b] = joint(HEADS[b]); const tip = { L: joint('finger3-3.L____tail'), R: joint('finger3-3.R____tail') };
  const mapB = base.m.bones.map((b) => BONES.indexOf(BONE(b.name))), wt = (v, k2, w) => { for (let i = src.wOff[v]; i < src.wOff[v + 1]; i++) { const b = mapB[src.wBone[i]]; w[b] = (w[b] || 0) + src.wVal[i] * k2; } };
  const W0 = { i: new Uint16Array(nb * 4), w: new Float32Array(nb * 4) }; for (let v = 0; v < nb; v++) { const w = {}; wt(v, 1, w); top4(w).forEach(([b, s], j) => { W0.i[v * 4 + j] = b; W0.w[v * 4 + j] = s; }); }
  const skip = new Uint8Array(nb), parts = []; packs.forEach((p) => { const d = p.a.deleteVerts || p.a.deleted || p.a.delete; if (d) if (d.length === nb) d.forEach((x, i) => { if (x) skip[i] = 1; }); else for (const v of d) skip[v] = 1; });
  packs.forEach((p, n) => { const c = p.m.vertexCount, Q = new Float32Array(c * 3), W = { i: new Uint16Array(c * 4), w: new Float32Array(c * 4) }, sc = p.m.scale.map((s, i) => (s ? Math.abs(P[s[0] * 3 + i] - P[s[1] * 3 + i]) / s[2] : k)), puff = spec.wear[n][1]?.puff || 0, { refs, weights, offsets } = p.a;
    for (let v = 0; v < c; v++) { const w = {}; for (let i = 0; i < 3; i++) { let s = offsets[v * 3 + i] * sc[i]; for (let j = 0; j < 3; j++) s += P[refs[v * 3 + j] * 3 + i] * weights[v * 3 + j]; Q[v * 3 + i] = s; } for (let j = 0; j < 3; j++) if (weights[v * 3 + j] > 0) wt(refs[v * 3 + j], weights[v * 3 + j], w); if (spec.wear[n][1]?.bone) { for (const b in w) delete w[b]; w[BONES.indexOf(spec.wear[n][1].bone)] = 1; } top4(w).forEach(([b, s], j) => { W.i[v * 4 + j] = b; W.w[v * 4 + j] = s; }); }
    parts.push([Q, W, p.a, null, spec.wear[n][1] || {}, p.m, puff]); });
  parts.unshift([P, W0, src, skip, spec.body || {}, null, 0]);
  // Lower the arms from the pose they were modelled in to the way ours hang, elbows and hands with them
  const M = BONES.map(() => new T.Matrix4()), v0 = new T.Vector3(), v1 = new T.Vector3(), q = new T.Quaternion(), ONE = new T.Vector3(1, 1, 1); for (const s of 'LR') { const f = s === 'L' ? 1 : -1, A = 'arm' + s, F = 'fore' + s, H = 'hand' + s, turn = (n, from, to, dir, pre) => { v0.set(...to).sub(v1.set(...from)).applyMatrix4(new T.Matrix4().extractRotation(pre)).normalize(); q.setFromUnitVectors(v0, v1.set(f * dir[0], dir[1], dir[2]).normalize()); const c = new T.Vector3(...from), m = new T.Matrix4().makeTranslation(c.x, c.y, c.z).multiply(new T.Matrix4().makeRotationFromQuaternion(q)).multiply(new T.Matrix4().makeTranslation(-c.x, -c.y, -c.z)); return m; };
    const mA = turn(A, J[A], J[F], REST.arm, new T.Matrix4()), e2 = new T.Vector3(...J[F]).applyMatrix4(mA), h2 = new T.Vector3(...J[H]).applyMatrix4(mA), mF = turn(F, e2.toArray(), h2.toArray(), REST.fore, new T.Matrix4()).multiply(mA), h3 = new T.Vector3(...J[H]).applyMatrix4(mF), t3 = new T.Vector3(...tip[s]).applyMatrix4(mF), mH = turn(H, h3.toArray(), t3.toArray(), [.16, -.98, .1], new T.Matrix4()).multiply(mF);
    M[BONES.indexOf(A)] = mA; M[BONES.indexOf(F)] = mF; for (const b of [H, 'finA' + s, 'finB' + s]) M[BONES.indexOf(b)] = mH; }
  for (const [X, W] of parts) for (let v = 0; v < X.length / 3; v++) { v0.set(X[v * 3], X[v * 3 + 1], X[v * 3 + 2]); let x = 0, y = 0, z = 0; for (let j = 0; j < 4; j++) { const s = W.w[v * 4 + j]; if (!s) continue; v1.copy(v0).applyMatrix4(M[W.i[v * 4 + j]]); x += v1.x * s; y += v1.y * s; z += v1.z * s; } X[v * 3] = x; X[v * 3 + 1] = y; X[v * 3 + 2] = z; }
  BONES.forEach((b, i) => { J[b] = v0.set(...J[b]).applyMatrix4(M[i]).toArray(); });
  const skins = []; for (const [X, W, a, sk, o, meta] of parts) { const m = meta?.material || {}, sm = o.map || m.diffuse, web = (n) => (WEB.has(n) ? 'web/textures/' : 'textures/') + n, map = o.tex || (sm ? await tex(web(sm)) : null), nm = m.normal && !WEAK ? await tex(web(m.normal), 0) : null, cut = m.alpha && m.alpha !== 'opaque';
    const mat = (o.make || ((p) => new T.MeshStandardMaterial(p)))({ map, normalMap: nm, roughness: o.rough ?? m.roughness ?? .55, color: o.color || '#ffffff', side: m.doubleSided || cut ? T.DoubleSide : T.FrontSide, alphaTest: cut ? .4 : 0 }); mat.name = o.name || m.name || 'skin'; skins.push([mesh(X, W, a, sk), mat]); }
  return { J, skins, parts: [], human: 1 };
}
const WEB = new Set(); export const web = (list) => list.forEach((n) => WEB.add(n));
export { tex };
