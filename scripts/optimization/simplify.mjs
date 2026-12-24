// Deux niveaux de détail par pièce (erreur géométrique absolue bornée), réparti sur plusieurs fils.
// Entrée : sources/work/geo — Sortie : sources/work/lod (sommets du niveau détaillé + index détaillés et légers)
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads'
import fs from 'node:fs'
import { MeshoptSimplifier as S } from 'meshoptimizer/simplifier'
const G = new URL('../../sources/work/geo/', import.meta.url), O = new URL('../../sources/work/lod/', import.meta.url)
const shared = (f) => { const b = fs.readFileSync(new URL(f, G)); const s = new SharedArrayBuffer(b.length); new Uint8Array(s).set(b); return s }
if (isMainThread) {
  const { pieces } = JSON.parse(fs.readFileSync(new URL('pieces.json', G)))
  const data = { pos: shared('pos.f32'), nor: shared('nor.f32'), mix: shared('mix.f32'), idx: shared('idx.u32'), fixe: shared('fixe.u8') }
  const order = pieces.map((p, i) => [p.tn, i]).sort((a, b) => b[0] - a[0]).map((x) => x[1]), n = 6
  const out = new Array(pieces.length)
  await Promise.all(Array.from({ length: n }, (_, k) => new Promise((ok, no) => {
    const jobs = order.filter((_, i) => i % n === k).map((i) => { const p = pieces[i]; const L = p.lines; let r = 0; if (L) { const a = L.flatMap((l) => l.r).sort((x, y) => x - y); r = a[a.length >> 1] || 0 } return { i, fin: p.chain.includes('Heart.g'), v0: p.v0, vn: p.vn, t0: p.t0, tn: p.tn, r, d: Math.hypot(...p.max.map((x, j) => x - p.min[j])), fil: /^Bronchioles/.test(p.name), gras: p.prim === 'Fat' || p.prim === 'Dermis', kind: p.kind, sec: !!p.sec, prim: p.prim } })
    new Worker(new URL(import.meta.url), { workerData: { jobs, data } }).on('message', (m) => { out[m.i] = m }).on('error', no).on('exit', ok)
  })))
  fs.mkdirSync(O, { recursive: true })
  let V = 0, D = 0, L = 0; const meta = out.map((m) => { const r = { v0: V, vn: m.use.length, d0: D, dn: m.d.length / 3, l0: L, ln: m.l.length / 3 }; V += r.vn; D += r.dn; L += r.ln; return r })
  const pos = new Float32Array(data.pos), nor = new Float32Array(data.nor), mix = new Float32Array(data.mix)
  const op = new Float32Array(V * 3), on = new Float32Array(V * 3), ox = new Float32Array(V), od = new Uint32Array(D * 3), ol = new Uint32Array(L * 3)
  out.forEach((m, i) => { const r = meta[i], b = pieces[i].v0; m.use.forEach((u, j) => { for (let c = 0; c < 3; c++) { op[(r.v0 + j) * 3 + c] = pos[(b + u) * 3 + c]; on[(r.v0 + j) * 3 + c] = nor[(b + u) * 3 + c] } ox[r.v0 + j] = mix[b + u] }); od.set(m.d, r.d0 * 3); ol.set(m.l, r.l0 * 3) })
  for (const [f, a] of [['pos.f32', op], ['nor.f32', on], ['mix.f32', ox], ['detail.u32', od], ['leger.u32', ol]]) fs.writeFileSync(new URL(f, O), new Uint8Array(a.buffer))
  fs.writeFileSync(new URL('lod.json', O), JSON.stringify(meta))
  const g = {}; pieces.forEach((p, i) => { const k = p.kind === 'a' ? 'attaches' : (p.chain.at(-1) ?? '?'); const e = (g[k] ??= [0, 0, 0]); e[0] += p.tn; e[1] += meta[i].dn; e[2] += meta[i].ln })
  console.table(Object.fromEntries(Object.entries(g).map(([k, v]) => [k, { source: v[0], detail: v[1], leger: v[2] }]))); console.log('sommets', V, 'détail', D, 'léger', L)
} else {
  await S.ready
  S.useExperimentalFeatures = true
  const { jobs, data } = workerData
  for (const j of jobs) {
    const pos = new Float32Array(data.pos, j.v0 * 12, j.vn * 3).slice(), nor = new Float32Array(data.nor, j.v0 * 12, j.vn * 3), mix = new Float32Array(data.mix, j.v0 * 4, j.vn), fx = new Uint8Array(data.fixe, j.v0, j.vn).slice(), fixe = fx.some(Boolean) ? fx : null
    const idx = new Uint32Array(data.idx, j.t0 * 12, j.tn * 3).slice()
    const at = new Float32Array(j.vn * 4); for (let i = 0; i < j.vn; i++) { at[i * 4] = nor[i * 3]; at[i * 4 + 1] = nor[i * 3 + 1]; at[i * 4 + 2] = nor[i * 3 + 2]; at[i * 4 + 3] = mix[i] }
    const lim = (e, k) => { let x = Math.min(e, j.d * k); if (j.r) x = Math.min(x, j.r * (k > .008 ? .55 : .28)); return Math.max(x, 1e-6) }
    const run = (I, e, w) => S.simplifyWithAttributes(I, pos, 3, at, 4, [w, w, w, j.sec ? w * 1.5 : 0], fixe, 0, e, ['ErrorAbsolute', ...(j.kind === 'a' ? ['LockBorder'] : [])])[0]
    const ed = j.fil ? .00004 : j.gras ? .0002 : lim(.00022, .003), el = j.fil ? .00018 : j.gras ? .0013 : j.fin ? lim(.00035, .006) : lim(.0011, .014) // cœur : parois fines, le niveau léger reste précis
    // la simplification ne doit pas raccourcir une pièce fine : on resserre l'erreur tant que l'encombrement change trop
    const boite = (I) => { const b = [9, 9, 9, -9, -9, -9]; for (const v of I) for (let c = 0; c < 3; c++) { const x = pos[v * 3 + c]; if (x < b[c]) b[c] = x; if (x > b[c + 3]) b[c + 3] = x } return b }, B = boite(idx)
    const fidele = (I, e, w, tol) => { for (let k = 0; k < 5; k++) { const r = run(I, e, w); if (r.length && boite(r).every((x, c) => Math.abs(x - B[c]) <= tol)) return r; e /= 3; w /= 3 } return I }
    let d = fidele(idx, ed, ed * .9, .001), l = fidele(d, el, el * .55, Math.max(.004, Math.min(.012, j.d * .04)))
    if (!d.length) d = idx; if (!l.length) l = d
    const map = new Int32Array(j.vn).fill(-1), use = []; const re = (I) => I.map((v) => (map[v] < 0 ? ((map[v] = use.length), use.push(v), map[v]) : map[v]))
    d = re(new Uint32Array(d)); l = re(new Uint32Array(l)); parentPort.postMessage({ i: j.i, d, l, use: new Uint32Array(use) })
  }
}
