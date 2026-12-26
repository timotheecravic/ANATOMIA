/** Contrôles anatomiques des mouvements et des attaches : amplitudes plausibles, os qui ne se traversent pas, attaches du bon côté. */
import { readFileSync, readdirSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { couches } from '@/services/assets/binaire'
import { MeshoptDecoder as M } from 'meshoptimizer/decoder'
import { beforeAll, describe, expect, it } from 'vitest'
import { Atlas, type V3 } from '@/data/atlas'
import { MOUVEMENTS } from '@/data/mouvements'
import { add, qi, qr, sub } from '@/engine/skeleton/quat'
import { Squelette, type Donnees } from '@/engine/skeleton/squelette'
const D: Donnees = JSON.parse(readFileSync('public/data/squelette.json', 'utf8')), sq = new Squelette(D), a = new Atlas(JSON.parse(readFileSync('public/data/atlas.json', 'utf8')))
/** Amplitudes articulaires admises en degrés, [min, max], un peu au-delà des valeurs moyennes d'un adulte souple. */
const LIMITES: Record<string, [number, number]> = { cheville: [-52, 41], 'poignet.flex': [-91, 80], 'poignet.dev': [-36, 33], 'hanche.flex': [-30, 140], 'hanche.abd': [-28, 50], 'hanche.rot': [-46, 46], genou: [-1, 152], coude: [-1, 150], 'epaule.rot': [-100, 112], prono: [-6, 166], sousTalaire: [-16, 29] }
/** Positions extrêmes voulues : assise en tailleur (les trois rotations de la hanche se combinent) retour du bras au crawl, rotation externe passive contre un mur. */
const EXTREMES: Record<string, Record<string, [number, number]>> = { 'etirement-adducteurs': { 'hanche.flex': [0, 146], 'hanche.abd': [0, 61], 'hanche.rot': [-50, 0] }, 'etirement-pectoraux': { 'epaule.rot': [-108, 0] }, crawl: { 'epaule.rot': [-116, 112] } }
const instants = (n: number) => Array.from({ length: n }, (_, i) => (i + 0.5) / n)
describe('mouvements', () => {
  it('gardent toutes les articulations dans des amplitudes humaines', () => {
    const d: string[] = []
    for (const m of MOUVEMENTS) for (const u of instants(24)) { const im = m.image(u); sq.poser(im.P, im.O); for (const [k, x] of Object.entries(sq.P)) { const n = k.replace(/\.[dg]$/, ''), l = EXTREMES[m.id]?.[n] ?? LIMITES[n]; if (n === 'epaule.rot' && (sq.P[k.replace('rot', 'elev')] ?? 0) > 150) continue /* bras à la verticale : plan et rotation se confondent */; if (l && !(x! >= l[0] && x! <= l[1])) d.push(`${m.id}@${u.toFixed(2)} ${k} ${x!.toFixed(0)}°`) } }
    expect(d.slice(0, 10)).toEqual([])
  })
  it('donnent des positions finies, des rotations pures et un déroulement sans à-coup', () => {
    const d: string[] = []
    for (const m of MOUVEMENTS) { let avant: V3[] | null = null; for (const u of instants(60)) { const im = m.image(u); sq.poser(im.P, im.O); const c = D.j.map((l, i) => add(qr(sq.q[i], l.c), sq.t[i])); c.forEach((p, i) => { const q = sq.q[i]; if (!p.every(Number.isFinite) || Math.abs(Math.hypot(...q) - 1) > 1e-3) d.push(`${m.id}@${u} ${D.ordre[i]}`) }); if (avant) { let x = 0; c.forEach((p, i) => (x = Math.max(x, Math.hypot(...sub(p, avant![i]))))); if (x / (m.duree / 60) > 12) d.push(`${m.id}@${u.toFixed(2)} ${(x / (m.duree / 60)).toFixed(0)} m/s`) } avant = c } }
    expect(d.slice(0, 10)).toEqual([])
  })
})
describe('os pendant les mouvements', () => {
  /** Sommets de chaque os, par segment ; champ de distance signé publié pour l'affichage. */
  const os = new Map<number, V3[]>(), o = D.o!, brut = couches(new Uint8Array(gunzipSync(readFileSync('public/models/rig/obstacles.bin'))), o.n[0] * o.n[1])
  const champ = (k: number, p: V3) => { const nom = D.ordre[k], c = o.s[nom.replace(/-l$/, '-r')], x = ((nom.endsWith('-l') ? -p[0] : p[0]) - c[0]) / 0.003, y = (p[1] - c[1]) / 0.003, z = (p[2] - c[2]) / 0.003; if (x < 0 || y < 0 || z < 0 || x >= c[3] - 1 || y >= c[4] - 1 || z >= c[5] - 1) return 0.012; const i = Math.round(x), j = Math.round(y), l = Math.round(z); return (brut[((c[8] + j) * o.n[1] + c[7] + l) * o.n[0] + c[6] + i] / 255) * 0.032 - 0.02 }
  beforeAll(async () => {
    await M.ready
    for (const f of readdirSync('public/models/leger').filter((x) => x.startsWith('squelette'))) {
      const b = readFileSync(`public/models/leger/${f}`), n = b.readUInt32LE(12), g = JSON.parse(b.subarray(20, 20 + n).toString()), bin = new Uint8Array(b.buffer, b.byteOffset + 28 + n)
      const V = g.bufferViews.map((v: any) => { const e = v.extensions.EXT_meshopt_compression, r = new Uint8Array(e.count * e.byteStride); M.decodeGltfBuffer(r, e.count, e.byteStride, bin.subarray(e.byteOffset, e.byteOffset + e.byteLength), e.mode, e.filter); return r })
      for (const nd of g.nodes) {
        const A = g.accessors[g.meshes[nd.mesh].primitives[0].attributes.POSITION], v = V[A.bufferView] as Uint8Array, pas = v.length / A.count, vue = new DataView(v.buffer), w = new Uint8Array(A.count * 8); M.decodeVertexBuffer(w, A.count, 8, readFileSync(`public/models/rig/l-${nd.name}.bin`))
        const u = A.normalized ? 65535 : 1
        for (let i = 0; i < A.count; i += 2) { const s = w[i * 8]; if (!o.s[D.ordre[s].replace(/-l$/, '-r')]) continue; const p = [0, 2, 4].map((k, x) => nd.translation[x] + (vue.getUint16(i * pas + k, true) / u) * nd.scale[0]) as V3; if (!os.has(s)) os.set(s, []); os.get(s)!.push(p) }
      }
    }
  })
  it('les sommets lus sont bien sur leurs os', () => { expect(os.size).toBeGreaterThan(80); let n = 0, h = 0; for (const [s, l] of os) for (const p of l) { n++; if (Math.abs(champ(s, p)) > 0.007) h++ } expect(h / n).toBeLessThan(0.05) })
  it('ne se traversent pas de plus de quelques millimètres', () => {
    const S = [...os.keys()], boule = new Map(S.map((s) => { const l = os.get(s)!, c = l.reduce<V3>((t, p) => add(t, p), [0, 0, 0]).map((x) => x / l.length) as V3; return [s, { c, r: Math.max(...l.map((p) => Math.hypot(...sub(p, c)))) }] })), d: string[] = [], repos = new Map<string, Float32Array>()
    for (const m of MOUVEMENTS) for (const u of [0.25, 0.5]) {
      const im = m.image(u); sq.poser(im.P, im.O); const C = new Map(S.map((s) => [s, add(qr(sq.q[s], boule.get(s)!.c), sq.t[s])]))
      for (const s of S) for (const k of S) {
        if (s === k || Math.hypot(...sub(C.get(s)!, C.get(k)!)) > boule.get(s)!.r + boule.get(k)!.r) continue
        const cle = `${s} ${k}`, l = os.get(s)!, r0 = repos.get(cle) ?? Float32Array.from(l, (p) => champ(k, p)); repos.set(cle, r0); let pire = 0
        const q = qi(sq.q[k]); l.forEach((p, i) => { const x = champ(k, qr(q, sub(add(qr(sq.q[s], p), sq.t[s]), sq.t[k]))); pire = Math.max(pire, Math.min(0, r0[i]) - x) })
        if (pire > 0.008) d.push(`${m.id}@${u} ${D.ordre[s]} dans ${D.ordre[k]} : ${(pire * 1000).toFixed(1)} mm`)
      }
    }
    expect(d.slice(0, 12)).toEqual([])
  }, 30_000) // gros calcul : plus de 5 secondes quand la machine travaille à autre chose
})
describe('attaches des muscles', () => {
  const att = a.structures.filter((s) => s.attache), de = (m: string) => att.filter((s) => s.c >= 0 && a.concepts[s.c].id === m), os = (m: string, b: 'o' | 'e') => new Set(de(m).filter((s) => s.attache!.bout === b).map((s) => a.concepts[s.attache!.os]?.id))
  it('sont du même côté du corps que leur muscle', () => { expect(att.length).toBeGreaterThan(700); expect(att.filter((s) => (s.cote === 'r' && s.ctr[0] > 0.004) || (s.cote === 'l' && s.ctr[0] < -0.004)).map((s) => s.attache!.muscle)).toEqual([]) })
  it.each([['pectoralis-minor-muscle', 'third-rib', 'scapula'], ['scalenus-anterior-muscle', 'vertebra-c4', 'first-rib'], ['serratus-anterior-muscle', 'fifth-rib', 'scapula'], ['descending-part-of-trapezius-muscle', 'occipital-bone', 'clavicle'], ['obliquus-inferior-capitis-muscle', 'axis-c2', 'atlas-c1'], ['brachialis-muscle', 'humerus', 'ulna'], ['levator-scapulae', 'vertebra-c3', 'scapula']] as const)('%s : origine et terminaison dans le bon sens', (m, ori, ter) => { expect([...os(m, 'o')]).toContain(ori); expect([...os(m, 'e')]).toContain(ter); expect([...os(m, 'o')]).not.toContain(ter) })
  it('les trois parties du trapèze sont à leur place', () => { const y = (id: string) => { const s = a.structures.find((x) => x.c >= 0 && a.concepts[x.c].id === id && !x.attache)!; return s.ctr[1] }; expect(y('descending-part-of-trapezius-muscle')).toBeGreaterThan(y('transverse-part-of-trapezius-muscle')); expect(y('transverse-part-of-trapezius-muscle')).toBeGreaterThan(y('ascending-part-of-trapezius-muscle')) })
})
