// Assemble les structures en blocs (système x zone) et écrit des GLB compressés (EXT_meshopt_compression, KHR_mesh_quantization).
// public/models/leger/<systeme>.glb (toutes zones) et public/models/detail/<bloc>.glb
import fs from 'node:fs'
import { MeshoptEncoder as E } from 'meshoptimizer/encoder'
await E.ready
const W = new URL('../../sources/work/', import.meta.url), PUB = new URL('../../public/models/', import.meta.url), PK = new URL('pack/', W)
for (const d of ['leger/', 'detail/']) fs.mkdirSync(new URL(d, PUB), { recursive: true }); fs.mkdirSync(PK, { recursive: true })
const f32 = (f) => { const b = fs.readFileSync(new URL(f, W)); return new Float32Array(b.buffer, b.byteOffset, b.length / 4) }, u32 = (f) => { const b = fs.readFileSync(new URL(f, W)); return new Uint32Array(b.buffer, b.byteOffset, b.length / 4) }
const cat = JSON.parse(fs.readFileSync(new URL('catalogue.json', W))), lod = JSON.parse(fs.readFileSync(new URL('lod/lod.json', W)))
const pos = f32('lod/pos.f32'), nor = f32('lod/nor.f32'), mix = f32('lod/mix.f32'), ao = fs.readFileSync(new URL('lod/ao.u8', W)), I = { l: u32('lod/leger.u32'), d: u32('lod/detail.u32') }
const UN = new Set(['coeur', 'respiratoire', 'digestif', 'urinaire', 'genital', 'endocrinien', 'lymphatique', 'sens', 'snc', 'cavites'])
const blocs = new Map(); cat.structures.forEach((s, sid) => { const b = UN.has(s.sys) ? s.sys : `${s.sys}-${s.zone}`; if (!blocs.has(b)) blocs.set(b, []); blocs.get(b).push(sid); s.b = b })
const ranges = { l: {}, d: {} }
function build(b, sids, L) {
  const P = [], N = [], D = [], X = []; let nv = 0
  for (const sid of sids) {
    const m = lod[cat.structures[sid].i], idx = Uint32Array.from(I[L].subarray(m[L + '0'] * 3, (m[L + '0'] + m[L + 'n']) * 3)), [re, n] = E.reorderMesh(idx, true, true)
    ranges[L][sid] = [X.length, idx.length, nv, n]; const inv = new Uint32Array(n); re.forEach((r, v) => { if (r !== 0xffffffff) inv[r] = v })
    for (const x of idx) X.push(x + nv)
    for (const v of inv) { const g = m.v0 + v; P.push(pos[g * 3], pos[g * 3 + 1], pos[g * 3 + 2]); N.push(nor[g * 3], nor[g * 3 + 1], nor[g * 3 + 2]); D.push(sid, (Math.round(Math.min(1, mix[g]) * 255) << 8) | ao[g]) }
    nv += n
  }
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < P.length; i++) { lo[i % 3] = Math.min(lo[i % 3], P[i]); hi[i % 3] = Math.max(hi[i % 3], P[i]) }
  const sc = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]), qp = new Uint16Array(nv * 4), qn = new Int8Array(nv * 4)
  for (let v = 0; v < nv; v++) for (let c = 0; c < 3; c++) { qp[v * 4 + c] = Math.round(((P[v * 3 + c] - lo[c]) / sc) * 65535); qn[v * 4 + c] = Math.round(N[v * 3 + c] * 127) }
  fs.writeFileSync(new URL(`${b}.${L}.pos.f32`, PK), new Uint8Array(new Float32Array(P).buffer)); fs.writeFileSync(new URL(`${b}.${L}.sid.u16`, PK), new Uint8Array(new Uint16Array(D.filter((_, i) => !(i & 1))).buffer))
  return { b, nv, ni: X.length, lo, sc, qp, qn, qd: new Uint16Array(D), qi: new Uint32Array(X), max: hi }
}
const u8 = (a) => new Uint8Array(a.buffer, a.byteOffset, a.byteLength)
function glb(url, parts) {
  const bufs = []; let off = 0; const g = { asset: { version: '2.0', generator: 'ANATOMIA', copyright: 'Z-Anatomy CC BY-SA 4.0 ; BodyParts3D CC BY 4.0 ; HuBMAP CC BY 4.0 — voir LICENSES.md' }, extensionsUsed: ['EXT_meshopt_compression', 'KHR_mesh_quantization'], extensionsRequired: ['EXT_meshopt_compression', 'KHR_mesh_quantization'], scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], accessors: [], bufferViews: [], buffers: [] }
  let raw = 0
  const view = (data, count, stride, mode, target) => { const enc = mode === 'ATTRIBUTES' ? E.encodeVertexBuffer(u8(data), count, stride) : E.encodeIndexBuffer(u8(data), count, stride); const pad = (4 - (enc.length % 4)) % 4; bufs.push(enc, new Uint8Array(pad)); g.bufferViews.push({ buffer: 1, byteOffset: raw, byteLength: count * stride, ...(mode === 'ATTRIBUTES' ? { byteStride: stride } : {}), target, extensions: { EXT_meshopt_compression: { buffer: 0, byteOffset: off, byteLength: enc.length, byteStride: stride, count, mode } } }); off += enc.length + pad; raw += count * stride; return g.bufferViews.length - 1 }
  for (const p of parts) {
    const a = g.accessors.length, short = p.nv <= 65535, ix = short ? new Uint16Array(p.qi) : p.qi, mx = p.max.map((x, c) => Math.round(((x - p.lo[c]) / p.sc) * 65535))
    g.accessors.push({ bufferView: view(p.qp, p.nv, 8, 'ATTRIBUTES', 34962), componentType: 5123, normalized: true, count: p.nv, type: 'VEC3', min: [0, 0, 0], max: mx }, { bufferView: view(p.qn, p.nv, 4, 'ATTRIBUTES', 34962), componentType: 5120, normalized: true, count: p.nv, type: 'VEC3' }, { bufferView: view(p.qd, p.nv, 4, 'ATTRIBUTES', 34962), componentType: 5123, count: p.nv, type: 'VEC2' }, { bufferView: view(ix, p.ni, short ? 2 : 4, 'TRIANGLES', 34963), componentType: short ? 5123 : 5125, count: p.ni, type: 'SCALAR' })
    g.scenes[0].nodes.push(g.nodes.length); g.nodes.push({ name: p.b, mesh: g.meshes.length, translation: p.lo, scale: [p.sc, p.sc, p.sc] }); g.meshes.push({ name: p.b, primitives: [{ attributes: { POSITION: a, NORMAL: a + 1, _ETAT: a + 2 }, indices: a + 3 }] })
  }
  g.buffers = [{ byteLength: off }, { byteLength: raw, extensions: { EXT_meshopt_compression: { fallback: true } } }]
  let js = new TextEncoder().encode(JSON.stringify(g)); js = new Uint8Array([...js, ...new Array((4 - (js.length % 4)) % 4).fill(32)])
  const h = new Uint32Array([0x46546c67, 2, 12 + 8 + js.length + 8 + off, js.length, 0x4e4f534a]), out = Buffer.concat([u8(h), js, u8(new Uint32Array([off, 0x004e4942])), ...bufs]); fs.writeFileSync(url, out); return out.length
}
const sizes = {}, parSys = {}, info = {}; let tl = 0, td = 0
for (const [b, sids] of blocs) {
  const l = build(b, sids, 'l'), d = build(b, sids, 'd'), sys = cat.structures[sids[0]].sys; (parSys[sys] ??= []).push(l)
  sizes[b] = glb(new URL(`detail/${b}.glb`, PUB), [d]); info[b] = { sys, n: sids.length, l: [l.nv, l.ni / 3], d: [d.nv, d.ni / 3], od: sizes[b] }; tl += l.ni / 3; td += d.ni / 3
}
const leg = {}; for (const [s, parts] of Object.entries(parSys)) leg[s] = glb(new URL(`leger/${s}.glb`, PUB), parts)
for (const x of cat.structures) { const sid = cat.structures.indexOf(x); x.l = ranges.l[sid]; x.dr = ranges.d[sid] }
fs.writeFileSync(new URL('pack.json', PK), JSON.stringify({ blocs: info, leger: leg, l: ranges.l, d: ranges.d, b: cat.structures.map((s) => s.b) }))
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0); console.table(leg); console.log('léger', (sum(leg) / 1e6).toFixed(2), 'Mo', tl, 'triangles ; détail', (sum(sizes) / 1e6).toFixed(2), 'Mo', td, 'triangles,', blocs.size, 'blocs ; plus gros', Object.entries(sizes).sort((a, b) => b[1] - a[1]).slice(0, 8))
