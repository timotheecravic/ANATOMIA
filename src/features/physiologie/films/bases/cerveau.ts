/** Une tranche de cerveau et une tranche de moelle épinière : où est le gris, où est le blanc. */
import * as THREE from 'three'
import { courbe } from '../commun'
import { dans, film, hasard, lis, nom, P, plan, sur, vue, type Repere, type Schema, type V3 } from './briques'

const GRIS = '#B79C96', GRIS2 = '#A98A86', BLANC = '#FFF8EC', AXE = '#E3B23C', LCS = '#7DB8E8', TAU = Math.PI * 2, Z = 0.03, YB = 0.055, YM = -0.175
type P2 = [number, number]
const plaque = (S: Schema, l: P2[], col: string, z0: number, z1: number) => {
  const s = new THREE.Shape(l.map(([x, y]) => new THREE.Vector2(x, 1 + y)))
  const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false, curveSegments: 1 }); g.translate(0, 0, z0); return S.forme(g, col, 1, col === BLANC ? 0.3 : 0.12)
}
const ovale = (x: number, y: number, a: number, b: number, inc = 0, n = 40): P2[] => Array.from({ length: n }, (_, i) => { const t = (i / n) * TAU, c = a * Math.cos(t), s = b * Math.sin(t); return [x + c * Math.cos(inc) - s * Math.sin(inc), y + c * Math.sin(inc) + s * Math.cos(inc)] })
/** Forme fermée et douce passant par quelques points. */
const douce = (p: P2[], n = 80): P2[] => new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal').getSpacedPoints(n).slice(0, n).map((v) => [v.x, v.y])

/** Les plis d'un hémisphère : milieu et demi-largeur de chaque sillon (en angle), profondeur. L'angle 0 regarde vers le côté, 180° vers le milieu. */
const SILLONS: [number, number][] = [[-8, 0.056], [17, 0.021], [38, 0.03], [58, 0.024], [79, 0.032], [100, 0.022], [128, 0.027], [152, 0.02], [252, 0.02], [274, 0.026], [297, 0.022], [320, 0.029], [336, 0.018]]
const EP = 0.0085, CX = 0.079, CY = YB + 0.004
/** Rayon du contour lisse, sans les plis. */
const base = (a: number) => { const c = Math.cos(a), s = Math.sin(a), A = c < 0 ? 0.0755 : 0.081, B = s < 0 ? 0.099 : 0.106, n = c < 0 ? 3.4 : 2.3; return (Math.abs(c / A) ** n + Math.abs(s / B) ** n) ** (-1 / n) }
/** Contour de la surface (gris) ou de la limite entre gris et blanc. */
function contour(cote: number, blanc: boolean): P2[] {
  const n = 1080, l: P2[] = []; for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU, d = (a / TAU) * 360; let creux = 0, pres = 180; for (const [m, p] of SILLONS) { const e = Math.abs(((d - m + 540) % 360) - 180), w = blanc ? 6.4 : 0.8, f = blanc ? 3.4 : 0.9; pres = Math.min(pres, e); creux = Math.max(creux, p * (1 - lis(w - f, w + f, e))) }
    const R = base(a) - creux - (blanc ? EP : 0) - (blanc ? 0.6 : 1) * 0.0055 * Math.exp(-pres / 3.2); l.push([cote * (CX + R * Math.cos(a)), CY + R * Math.sin(a)])
  } return l
}
const coupe = (S: Schema) => {
  const h = hasard(41), g: THREE.Object3D[] = []; const f = (l: P2[], col: string, z0: number, z1: number) => { const x = plaque(S, l, col, z0, z1); g.push(x.obj); return x }
  for (const c of [-1, 1]) { f(contour(c, false), GRIS, -Z, Z); f(contour(c, true), BLANC, -Z, Z + 0.0008) }
  // le pont entre les deux moitiés, puis le centre
  f(douce([[-0.03, YB + 0.03], [0.03, YB + 0.03], [0.03, YB - 0.01], [-0.03, YB - 0.01]]), BLANC, -Z, Z + 0.0004)
  f(douce([[-0.05, YB + 0.03], [-0.025, YB + 0.0385], [0, YB + 0.036], [0.025, YB + 0.0385], [0.05, YB + 0.03], [0.045, YB + 0.02], [0.02, YB + 0.0255], [0, YB + 0.0235], [-0.02, YB + 0.0255], [-0.045, YB + 0.02]]), BLANC, -Z, Z + 0.0016)
  f(douce([[-0.034, YB - 0.002], [0, YB + 0.004], [0.034, YB - 0.002], [0.036, YB - 0.024], [0.02, YB - 0.04], [0.015, YB - 0.062], [-0.015, YB - 0.062], [-0.02, YB - 0.04], [-0.036, YB - 0.024]]), BLANC, -Z, Z + 0.0014)
  for (const c of [-1, 1]) {
    f(douce([[c * 0.0035, YB + 0.018], [c * 0.02, YB + 0.0215], [c * 0.036, YB + 0.018], [c * 0.039, YB + 0.009], [c * 0.026, YB + 0.0125], [c * 0.012, YB + 0.009]]), LCS, -Z, Z + 0.0022)
    f(ovale(c * 0.0445, YB + 0.0095, 0.0068, 0.0092, c * 0.5), GRIS2, -Z, Z + 0.0024)
    f(ovale(c * 0.0185, YB - 0.0125, 0.0135, 0.0155), GRIS2, -Z, Z + 0.0026)
    f(douce([[c * 0.041, YB - 0.016], [c * 0.06, YB + 0.004], [c * 0.072, YB - 0.001], [c * 0.075, YB - 0.017], [c * 0.066, YB - 0.029]]), GRIS2, -Z, Z + 0.0024)
  }
  f(ovale(0, YB - 0.017, 0.0021, 0.0175), LCS, -Z, Z + 0.003)
  // la moelle : le papillon gris est au centre
  const m = (l: P2[]): P2[] => l.map(([x, y]) => [x * 1.12, YM + y * 1.12]), rond = Array.from({ length: 120 }, (_, i): P2 => { const a = (i / 120) * TAU, fe = 0.014 * Math.exp(-(((a - 1.5 * Math.PI) / 0.05) ** 2)) + 0.007 * Math.exp(-(((a - 0.5 * Math.PI) / 0.04) ** 2)); return [(0.0525 - fe) * Math.cos(a), (0.0435 - fe) * Math.sin(a)] })
  f(m(rond), BLANC, -0.045, Z); f(m(douce([[0, 0.0045], [0.008, 0.007], [0.0165, 0.019], [0.0215, 0.0335], [0.0255, 0.033], [0.0225, 0.014], [0.019, 0.0], [0.0275, -0.008], [0.0275, -0.0215], [0.017, -0.0255], [0.0095, -0.015], [0.007, -0.005], [0, -0.0045], [-0.007, -0.005], [-0.0095, -0.015], [-0.017, -0.0255], [-0.0275, -0.0215], [-0.0275, -0.008], [-0.019, 0.0], [-0.0225, 0.014], [-0.0255, 0.033], [-0.0215, 0.0335], [-0.0165, 0.019], [-0.008, 0.007]], 160)), GRIS2, -0.045, Z + 0.0014); f(m(ovale(0, 0, 0.0021, 0.0021)), LCS, -0.045, Z + 0.0022)
  const RA = S.cables(6, 40, 10), sortie = (c: number): V3[] => courbe([P(c * 0.054, YM - 0.02, 0), P(c * 0.078, YM - 0.024, 0), P(c * 0.1, YM - 0.012, 0), P(c * 0.17, YM - 0.014, 0)], 40), entree = (c: number): V3[] => courbe([P(c * 0.17, YM - 0.008, 0.002), P(c * 0.11, YM - 0.002, 0.002), P(c * 0.085, YM + 0.026, 0.002), P(c * 0.05, YM + 0.033, 0.002)], 40), GA = S.nuage(2, 1)
  ;[-1, 1].forEach((c, i) => { RA.poser(i * 3, sortie(c), 0.0042, AXE); RA.poser(i * 3 + 1, entree(c), 0.0042, '#E9C66A'); RA.cacher(i * 3 + 2); GA.teinter(i, '#D9A53A'); GA.poser(i, P(c * 0.0925, YM + 0.0145, 0.002), [0.0115, 0.0092, 0.009]) }); RA.fini(); GA.fini()
  // corps de neurones dans le ruban gris, fils dans le blanc
  const NC = 560, C = S.nuage(NC, 0.0015), pts: V3[] = []; for (let i = 0; i < NC; i++) { const c = i % 2 ? 1 : -1, d = h() * 360, a = (d / 360) * TAU, pres = SILLONS.some(([s]) => Math.abs(((d - s + 540) % 360) - 180) < 5.5) || (d > 140 && d < 252); const R = base(a) - EP * (0.32 + 0.4 * h()); pts.push(P(c * (CX + R * Math.cos(a)), CY + R * Math.sin(a), Z + 0.0014)); C.teinter(i, '#5D3E8E'); C.poser(i, pts[i], pres ? 0 : 1) } C.fini()
  const V: V3[][] = []; for (const c of [-1, 1]) for (const d of [27, 48, 68, 89, 114]) { const a = (d / 360) * TAU, R = base(a) - 0.011; V.push(courbe([P(c * (CX + R * Math.cos(a)), CY + R * Math.sin(a), Z + 0.0022), P(c * (0.062 + 0.03 * Math.cos(a)), YB + 0.034 + 0.02 * Math.sin(a), Z + 0.0024), P(c * 0.05, YB - 0.0 + 0.004, Z + 0.003), P(c * 0.0345, YB - 0.026, Z + 0.0034), P(c * 0.012, YB - 0.058, Z + 0.003)], 60)) }
  const pont = [0, 1, 2].map((i) => { const x = 0.105 - i * 0.016, y = YB + 0.052 + i * 0.012; return courbe([P(-x, y, Z + 0.0026), P(-0.05, YB + 0.036, Z + 0.003), P(0, YB + 0.0295 + i * 0.0014, Z + 0.0036), P(0.05, YB + 0.036, Z + 0.003), P(x, y, Z + 0.0026)], 60) }), T = [...V, ...pont], K = S.cables(T.length, 60, 6), G = S.nuage(T.length * 3, 0.0024); T.forEach((l, i) => K.poser(i, l, 0.00085, i < V.length ? AXE : '#D98A3A')); K.fini(); for (let i = 0; i < T.length * 3; i++) G.teinter(i, '#FF8A00')
  const GM = S.nuage(8, 0.0032); for (let i = 0; i < 8; i++) GM.teinter(i, i % 2 ? '#2F6FDB' : '#FF8A00')
  return plan((u, t) => {
    const on = lis(0.28, 0.34, u); T.forEach((l, i) => { for (let k = 0; k < 3; k++) { const s = (t * 0.32 + i * 0.137 + k / 3) % 1, p = sur(l, s); G.poser(i * 3 + k, [p[0], p[1], p[2] + 0.001], (u < 0.28 ? 0.6 : 0.6 + 0.6 * on) * Math.min(1, s * 8, (1 - s) * 8)) } }); G.fini()
    for (let i = 0; i < 8; i++) { const c = i % 4 < 2 ? -1 : 1, s = (t * 0.3 + i * 0.21) % 1, p = sur(i % 2 ? entree(c) : sortie(c), s); GM.poser(i, [p[0], p[1], p[2] + 0.004], u > 0.76 ? Math.min(1, s * 8, (1 - s) * 8) : 0) } GM.fini()
  }, (u) => {
    const r: Repere[] = [], cx = (d: number, k: number): P2 => { const a = (d / 360) * TAU, R = base(a) - k; return [CX + R * Math.cos(a), CY + R * Math.sin(a)] }
    if (u < 0.28) r.push(nom('Gyrus : un pli', ...cx(27, 0.001), Z), nom('Sillon', ...cx(58, 0.012), Z), nom('Deux moitiés', 0, YB + 0.085, Z), nom('Moelle épinière', 0.04, YM + 0.02, Z))
    if (dans(u, 0.28, 0.52)) r.push(nom('Gris : les corps des neurones', ...cx(68, 0.004), Z), nom('Blanc : leurs longs fils', 0.092, YB + 0.03, Z), nom('Sillon', ...cx(38, 0.02), Z, true))
    if (dans(u, 0.52, 0.76)) r.push(nom('Corps calleux', -0.004, YB + 0.031, Z + 0.002), nom('Ventricule : du liquide', 0.024, YB + 0.017, Z + 0.002), nom('Noyaux gris', 0.063, YB - 0.012, Z + 0.002), nom('Thalamus', -0.019, YB - 0.012, Z + 0.002))
    if (u >= 0.76) r.push(nom('Gris au centre', 0.022, YM - 0.018, Z), nom('Blanc autour', 0.045, YM + 0.012, Z), nom('Message qui entre', 0.092, YM + 0.022, 0.006), nom('Ordre qui sort', -0.08, YM - 0.024, 0.004), nom('Côté du dos', 0.012, YM + 0.047, 0.01, true), nom('Ganglion spinal', -0.0925, YM + 0.0145, 0.008, true))
    return r
  })
}
export const FILMS = [
  film({ id: 'cerveau-coupe', duree: 34, sources: ['cortex', 'substanceGrise', 'moelleCoupe'], micro: coupe, vue: vue(0, -0.04, 1.02, 0.18, 1.4), large: 1.05, cams: { 1: vue(0.082, YB + 0.045, 0.4, 0.14, 1.42), 2: vue(0, YB + 0.004, 0.42, 0.12, 1.42), 3: vue(0, YM, 0.46, 0.2, 1.34) }, etapes: `0 | Une tranche de cerveau | Coupé de face, le cerveau montre ses deux moitiés et ses plis.
0.28 | Gris dehors, blanc dedans | Le ruban gris contient les corps des neurones. Le blanc contient leurs fils entourés de myéline.
0.52 | Au centre | Le corps calleux relie les deux moitiés. Des noyaux gris entourent des cavités pleines de liquide.
0.76 | La moelle : l’inverse | Dans la moelle épinière, le gris est au centre et le blanc autour.` }),
]
