/** Bloc de peau agrandi : les trois couches, puis renouvellement, chaleur, froid et toucher. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Forme, Schema } from '@/engine/physiology/schema'
import { hasard } from '@/engine/physiology/schema'
import { bosse, cadre, courbe, def, defauts, lis, mel, melCol, sang, type V } from './commun'
import { Essaim, HORS, oui, scene } from './schemas'
const P = (x: number, y: number, z = 0): V3 => [x, 1 + y, z], X = 0.25, Z = 0.07, F = Z + 0.001
const jonction = (x: number, z: number) => 0.072 + 0.0105 * Math.sin(x * 78 + 0.6) * (0.75 + 0.25 * Math.cos(z * 60)), surface = (x: number, z: number) => 0.128 + 0.0022 * Math.sin(x * 33) + 0.0014 * Math.sin(z * 70 + x * 12), fond = (x: number, z: number) => -0.055 + 0.007 * Math.sin(x * 26 + 1) + 0.003 * Math.sin(z * 50), bas = () => -0.165
/** Couche pleine entre deux surfaces ondulées. */
function couche(S: Schema, b: (x: number, z: number) => number, h: (x: number, z: number) => number, col: string) {
  const n = 150, k = 16, P3: number[] = [], I: number[] = [], nappe = (f: (i: number, j: number) => V3, a: number, c: number, inv: boolean) => { const o = P3.length / 3; for (let i = 0; i <= a; i++) for (let j = 0; j <= c; j++) P3.push(...f(i / a, j / c)); for (let i = 0; i < a; i++) for (let j = 0; j < c; j++) { const q = o + i * (c + 1) + j, r = q + c + 1; if (inv) I.push(q, r, q + 1, q + 1, r, r + 1); else I.push(q, q + 1, r, q + 1, r + 1, r) } }
  const x = (u: number) => -X + 2 * X * u, z = (v: number) => -Z + 2 * Z * v, cote = (X0: number, Z0: number, v: number): V3 => [X0, 1 + b(X0, Z0) + (h(X0, Z0) - b(X0, Z0)) * v, Z0]
  nappe((u, v) => [x(u), 1 + h(x(u), z(v)), z(v)], n, k, false); nappe((u, v) => [x(u), 1 + b(x(u), z(v)), z(v)], n, k, true); nappe((u, v) => cote(x(u), Z, v), n, 6, true); nappe((u, v) => cote(x(u), -Z, v), n, 6, false); nappe((u, v) => cote(X, z(u), v), k, 6, true); nappe((u, v) => cote(-X, z(u), v), k, 6, false)
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P3, 3)); g.setIndex(I); g.computeVertexNormals(); return S.forme(g, col, 1, 0.08)
}
/** Les normales d'un tube peuvent regarder vers l'intérieur : on le mesure sur son premier anneau (33 sommets). */
function sens(b: ArrayLike<number>, n: THREE.BufferAttribute) { let x = 0, y = 0, z = 0; for (let i = 0; i < 32; i++) { x += b[i * 3] / 32; y += b[i * 3 + 1] / 32; z += b[i * 3 + 2] / 32 } return (b[0] - x) * n.getX(0) + (b[1] - y) * n.getY(0) + (b[2] - z) * n.getZ(0) >= 0 ? 1 : -1 }
/** Tube dont on change l'épaisseur sans le reconstruire. */
function souple(f: Forme) { const p = f.obj.geometry.attributes.position as THREE.BufferAttribute, n = f.obj.geometry.attributes.normal as THREE.BufferAttribute, b = p.array.slice(), c = f.obj.geometry.attributes.position.count > 34 ? sens(b, n) : 1; let vu = 0; return (d: number) => { if (Math.abs(d - vu) < 2e-5) return; vu = d; d *= c; for (let i = 0; i < p.count; i++) p.setXYZ(i, b[i * 3] + n.getX(i) * d, b[i * 3 + 1] + n.getY(i) * d, b[i * 3 + 2] + n.getZ(i) * d); p.needsUpdate = true } }
const SUEUR = '#5AA9E6', NERF = '#E3B23C'
export const peau = def({
  id: 'peau', duree: 20, precision: 'schema', vue: cadre(P(0, -0.008), 1.02, 0.32, 1.3), large: 1.34, sources: ['peau', 'peau2', 'temperature', 'sensitif'],
  resume: 'La peau a trois couches : l’épiderme en surface, le derme au milieu, l’hypoderme en profondeur. Elle protège, règle la température et permet de sentir.',
  approfondi: 'L’épiderme n’a pas de vaisseaux : il est nourri par ceux du derme. Ses cellules naissent dans la couche basale, montent, se remplissent de kératine, s’aplatissent et finissent par se détacher. Le derme, riche en collagène, contient les vaisseaux, les nerfs, les follicules des poils et les glandes. L’hypoderme est surtout fait de graisse : il isole, amortit et sert de réserve. Il est souvent décrit à part de la peau proprement dite.',
  etapes: [
    { nom: 'Renouvellement', de: 0, a: 0.26, texte: 'Les cellules naissent au fond de l’épiderme, montent, s’aplatissent et se détachent en surface.' },
    { nom: 'Quand il fait chaud', de: 0.26, a: 0.52, texte: 'Les vaisseaux du derme s’élargissent et la sueur monte. En s’évaporant, elle emporte de la chaleur.' },
    { nom: 'Quand il fait froid', de: 0.52, a: 0.76, texte: 'Les vaisseaux se resserrent pour garder la chaleur. Un petit muscle redresse le poil : c’est la chair de poule.' },
    { nom: 'Toucher', de: 0.76, a: 1, texte: 'Une pression sur la peau active des récepteurs. Le message part dans le nerf, vers la moelle épinière puis le cerveau.' },
  ],
  limites: `${HORS} L’épiderme est montré bien plus épais qu’en réalité. L’épaisseur des couches change beaucoup d’une région du corps à l’autre.`,
  options: [oui('cellules', 'Cellules de l’épiderme'), oui('vaisseaux', 'Vaisseaux'), oui('glandes', 'Glandes et poil'), oui('nerf', 'Nerf et récepteurs'), oui('noms', 'Noms')],
  legende: [{ col: '#D9A27E', nom: 'Épiderme' }, { col: '#EFB9AE', nom: 'Derme' }, { col: '#F2D27A', nom: 'Hypoderme' }, { col: SUEUR, nom: 'Sueur' }, { col: NERF, nom: 'Nerf' }],
  async creer(a) {
    const S = await scene(a), s = sang(), al = hasard(21); let o: V = defauts(peau), t = 0, angle = 0
    couche(S, bas, fond, '#F4DC98'); couche(S, fond, jonction, '#EFB9AE'); couche(S, jonction, surface, '#E4B391')
    // graisse : lobules sur la face coupée
    const gr: [V3, number][] = []; for (let l = 0; l < 6; l++) for (let c = 0; c < 23; c++) { const x = -X + 0.013 + c * 0.0222 + (l % 2) * 0.011, y = -0.152 + l * 0.0185; if (x < X - 0.008 && y < fond(x, Z) - 0.011) gr.push([P(x + (al() - 0.5) * 0.004, y + (al() - 0.5) * 0.004, Z - 0.003), 0.92 + 0.2 * al()]) }
    const G = S.nuage(gr.length, 0.0118); gr.forEach(([p, e], i) => { G.poser(i, p, [e, e * 0.92, e * 0.6]); G.teinter(i, ['#F2CE6E', '#F5D889', '#EFC55E'][i % 3]) }); G.fini()
    // fibres de collagène
    const col: Forme[] = []; for (let i = 0; i < 15; i++) { const x = -0.235 + al() * 0.42, y = -0.036 + al() * 0.075, d = al() - 0.5; col.push(S.tube(courbe([P(x, y, F - 0.001), P(x + 0.02, y + 0.004 + d * 0.012, F), P(x + 0.045, y - 0.003 + d * 0.016, F - 0.001)], 14), 0.0011, '#E09E92')) }
    // cellules de l'épiderme : de la couche basale à la surface
    const L = 30, N = 9, C = S.nuage(L * N, 0.0078), dec = Array.from({ length: L }, () => al())
    // vaisseaux : réseau profond et anses vers les papilles
    const ligne = (y: number, z: number, d: number) => courbe([P(-X + 0.004, y, z), P(-0.12, y + d, z), P(0.0, y - d, z), P(0.12, y + d * 0.6, z), P(X - 0.004, y, z)], 60), art = ligne(-0.026, F, 0.004), vei = ligne(-0.041, F, -0.003), V1 = [S.tube(art, 0.0042, s.riche), S.tube(vei, 0.0052, s.pauvre)], anses: V3[][] = []
    for (const x of [-0.198, -0.118, 0.045, 0.123, 0.204]) { const m = x + 0.009, haut = jonction(m, Z) - 0.013, l = courbe([P(x, -0.026, F), P(x - 0.002, 0.012, F), P(x + 0.002, haut - 0.014, F + 0.001), P(m, haut, F + 0.001), P(x + 0.017, haut - 0.014, F + 0.001), P(x + 0.02, 0.01, F), P(x + 0.018, -0.041, F)], 60); anses.push(l); V1.push(S.tube(l.slice(0, 31), 0.0024, s.riche), S.tube(l.slice(30), 0.0024, s.pauvre)) }
    const enfle = V1.map(souple), glob = new Essaim(S, 0.0021, anses.map((p) => ({ p: [...art.filter((q) => q[0] < p[0][0] && q[0] > p[0][0] - 0.09), ...p, ...vei.filter((q) => q[0] > p[60][0] && q[0] < p[60][0] + 0.09)], col: '#FFE3DC', n: 7, v: 0.2 })))
    // poil, follicule, glande sébacée, muscle arrecteur
    const B: V3 = P(-0.036, -0.047, F), H = P(-0.012, surface(-0.012, Z), F), rf = (u: number): V3 => { const p = mel(B, H, u); return [p[0] - B[0], p[1] - B[1], 0] }, foll = S.tube(courbe([rf(0), rf(0.5), rf(0.93)], 30), (u) => 0.0092 - 0.0025 * u + 0.0045 * Math.exp(-((u / 0.09) ** 2)), '#C98B77'), gl: Forme[] = [foll]; foll.obj.position.set(...B)
    const rel = (u: number, w = 0): V3 => { const p = mel(B, H, u); return [p[0] - B[0] + w, p[1] - B[1], 0.0085] }, poil = S.tube(courbe([rel(0.02), rel(0.5), rel(1), rel(1.3, 0.006), rel(1.52, 0.016)], 50), (u) => 0.0038 * (1 - 0.72 * u), '#4A342C'); poil.obj.position.set(...B); gl.push(poil)
    for (const [x, y, r] of [[-0.036, 0.034, 0.0095], [-0.042, 0.023, 0.0085], [-0.031, 0.022, 0.0075]]) gl.push(S.sphere(P(x, y, F), r, '#F3E1A9', 1, [1, 1.15, 0.7])); gl.push(S.tube([P(-0.033, 0.03, F), P(-0.024, 0.045, F)], 0.0036, '#F3E1A9')); const musc = S.tube(courbe([P(-0.034, -0.016, F), P(-0.056, 0.012, F), P(-0.084, 0.05, F)], 24), 0.0042, '#B4453F'), epaissit = souple(musc); gl.push(musc)
    // glande sudoripare : peloton puis canal en spirale
    const pel: V3[] = []; for (let i = 0; i <= 60; i++) { const w = i / 60, A = w * Math.PI * 11; pel.push(P(0.088 + 0.018 * Math.cos(A * 0.62) * Math.sin(w * Math.PI * 0.9 + 0.3), -0.046 + 0.013 * Math.sin(A), F + 0.003 + 0.004 * Math.sin(A * 0.6))) } const can: V3[] = [pel[60]]; for (let i = 1; i <= 40; i++) { const w = i / 40, y = -0.03 + (surface(0.086, Z) + 0.03) * w, sp = lis(0.55, 0.7, w); can.push(P(0.086 + 0.0045 * sp * Math.sin(w * 60), y, F + 0.002 + 0.002 * sp * Math.cos(w * 60))) }
    const lig = courbe([...pel, ...can], 260); gl.push(S.tube(lig, 0.0031, '#8FBFE0', 1, false, 420)); const eau = new Essaim(S, 0.0031, [{ p: lig, col: '#1F78C8', n: 34, v: 0.13 }]), gout = S.nuage(9, 0.0075), gx = Array.from({ length: 9 }, (_, i) => [0.086 + (i ? (al() - 0.5) * 0.11 : 0), i ? (al() - 0.5) * 0.09 : Z - 0.004, al()]), vap = S.nuage(26, 0.0024), vx = Array.from({ length: 26 }, () => [0.02 + al() * 0.14, (al() - 0.5) * 0.12, al()]); for (let i = 0; i < 9; i++) gout.teinter(i, SUEUR); for (let i = 0; i < 26; i++) vap.teinter(i, '#A9D3F0')
    // récepteurs du toucher et nerf
    const rx = 0.166, ry = jonction(rx, Z) - 0.013, nerf = courbe([P(rx, ry - 0.008, F), P(rx - 0.004, 0.02, F), P(rx - 0.012, -0.018, F + 0.002), P(rx - 0.02, -0.06, F + 0.001), P(X - 0.02, -0.088, F), P(X - 0.002, -0.095, F)], 60), pac: V3 = P(0.197, -0.108, F), ne: Forme[] = [S.tube(nerf, 0.0033, NERF), S.sphere(P(rx, ry, F), 0.008, '#F0C95C', 1, [0.75, 1.25, 0.7]), S.sphere(pac, 0.0135, '#F6E2A6', 1, [1.35, 1, 0.7]), S.sphere([pac[0], pac[1], pac[2] + 0.004], 0.0085, '#E9C766', 1, [1.35, 1, 0.8]), S.tube(courbe([[pac[0] + 0.012, pac[1], F], P(0.222, -0.1, F), P(X - 0.012, -0.0925, F)], 16), 0.0024, NERF)]
    const pointe = new THREE.CapsuleGeometry(0.023, 0.3, 14, 36); pointe.translate(0, 0.15, 0); const doigt = new THREE.Group(), chair = S.forme(pointe, '#E7B79C').obj, ongle = S.sphere([0, 0.006, 0.0175], 0.0135, '#F6D9CC', 1, [0.95, 1.25, 0.55]).obj; doigt.add(chair, ongle); doigt.rotation.set(0.1, 0.35, -0.42); doigt.position.set(rx, 1, Z - 0.03); a.ajouter(doigt); const sig = S.nuage(5, 0.0056); for (let i = 0; i < 5; i++) sig.teinter(i, '#FF7A1A')
    return {
      image(u, dt) {
        t += dt; const chaud = bosse(0.2, 0.58, u), froid = bosse(0.5, 0.8, u), tou = lis(0.78, 0.83, u) * (1 - lis(0.955, 0.995, u))
        for (let i = 0; i < L; i++) for (let j = 0; j < N; j++) { const x = -X + 0.0085 + (i * (2 * X - 0.017)) / (L - 1), w = (((j + dec[i] * 0.5 + t * 0.16) / N) % 1 + 1) % 1, b0 = jonction(x, Z) + 0.006, h = surface(x, Z) + 0.0015 - b0, y = b0 + h * (1 - (1 - w) ** 1.35), pl = 1 - 0.74 * lis(0.25, 0.92, w), v = o.cellules ? Math.min(1, w * 14) * (1 - lis(0.965, 1, w)) : 0; const k = i * N + j; C.poser(k, P(x + 0.002 * Math.sin(j * 2.1 + i), y, F - 0.002), [v * (1 + 0.28 * lis(0.3, 0.9, w)), v * 0.8 * pl, v * 0.55]); C.teinter(k, melCol('#C77A6B', '#EED3B4', lis(0, 0.85, w))) }
        C.fini(); enfle.forEach((f, i) => f((i < 2 ? 0.0022 : 0.0017) * chaud - (i < 2 ? 0.0021 : 0.0013) * froid)); glob.image(t * (1 + 0.8 * chaud - 0.6 * froid), o.vaisseaux ? 0.9 + 0.4 * chaud - 0.45 * froid : 0)
        eau.image(t, o.glandes ? 1.15 * lis(0.05, 0.35, chaud) : 0); gx.forEach(([x, z, d], i) => { const e = o.glandes ? lis(0.3 + d * 0.3, 0.8 + d * 0.15, chaud) * (0.75 + 0.5 * d) : 0; gout.poser(i, P(x, surface(x, z) + 0.001, z), [e, e * 0.6, e]) }); gout.fini(); vx.forEach(([x, z, d], i) => { const w = (t * 0.28 + d) % 1; vap.poser(i, P(x + 0.004 * Math.sin(w * 9 + d * 7), surface(x, z) + 0.006 + 0.07 * w, z), o.glandes ? lis(0.55, 0.95, chaud) * Math.sin(Math.PI * w) : 0) }); vap.fini()
        poil.obj.rotation.z = foll.obj.rotation.z = 0.135 * lis(0.05, 0.75, froid); angle = poil.obj.rotation.z; epaissit(0.0016 * lis(0.05, 0.75, froid)); doigt.position.y = 1 + surface(rx, Z) + 0.0225 + 0.06 * (1 - tou); doigt.visible = u > 0.755 && u < 0.998 && !!o.nerf
        for (let i = 0; i < 5; i++) { const w = (((t * 0.55 + i / 5) % 1) + 1) % 1, k = w * 60, j = Math.min(59, Math.floor(k)); sig.poser(i, [...mel(nerf[j], nerf[j + 1], k - j).slice(0, 2), F + 0.004] as V3, o.nerf ? lis(0.9, 1, tou) * Math.min(1, w * 8, (1 - w) * 8) : 0) } sig.fini()
      },
      options(v) { o = { ...v }; for (const f of V1) f.obj.visible = !!o.vaisseaux; for (const f of gl) f.obj.visible = !!o.glandes; for (const f of ne) f.obj.visible = !!o.nerf },
      reperes: () => (o.noms ? [{ t: 'Épiderme', p: P(-0.236, 0.1, Z), fixe: true }, { t: 'Derme', p: P(-0.236, 0.015, Z), fixe: true }, { t: 'Hypoderme', p: P(-0.236, -0.11, Z), fixe: true }, ...(o.glandes ? [{ t: 'Poil', p: ((q: V3): V3 => [B[0] + q[0] * Math.cos(angle) - q[1] * Math.sin(angle), B[1] + q[0] * Math.sin(angle) + q[1] * Math.cos(angle), F])(rel(1.28, 0.005)), fixe: true }, { t: 'Glande sébacée', p: P(-0.04, 0.027, F), fixe: true }, { t: 'Muscle arrecteur du poil', p: P(-0.075, 0.038, F), fixe: true, doux: true }, { t: 'Glande sudoripare', p: P(0.088, -0.047, F), fixe: true }] : []), ...(o.vaisseaux ? [{ t: 'Vaisseaux du derme', p: P(-0.15, -0.026, F), fixe: true }] : []), ...(o.nerf ? [{ t: 'Récepteur du toucher', p: P(rx, ry, F), fixe: true }, { t: 'Corpuscule de Pacini', p: pac, fixe: true, doux: true }] : [])] : []),
    }
  },
})
