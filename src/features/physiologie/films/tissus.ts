/** Deux coupes agrandies : une papille gustative et la structure d'un muscle, du muscle entier à la myofibrille. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Forme, Schema } from '@/engine/physiology/schema'
import { hasard } from '@/engine/physiology/schema'
import { bosse, cadre, courbe, def, defauts, lis, mel, melCol, type V } from './commun'
import { Essaim, HORS, oui, scene } from './schemas'
const P = (x: number, y: number, z = 0): V3 => [x, 1 + y, z]
// --- goût : papille circumvallée coupée en deux, avec son sillon et ses bourgeons
const X = 0.25, Z = 0.06, F = Z + 0.0012, RP = 0.092, RS = 0.122, PROF = 0.098
/** Hauteur de la surface : la papille au centre, le sillon autour, la langue au-delà. */
const relief = (x: number, e = 0) => { const a = Math.abs(x); if (a < RP - e) return 0.058 - e + 0.008 * (1 - (a / RP) ** 2) - 0.02 * lis(RP - 0.028, RP, a); if (a < RS + e) return 0.052 - PROF - e * 0.9; return 0.05 - e - 0.012 * (1 - lis(RS, RS + 0.03, a)) }
function bloc(S: Schema, e: number, z: number, bas: number, col: string) {
  const s = new THREE.Shape(), n = 260; s.moveTo(-X, 1 + bas); for (let i = 0; i <= n; i++) { const x = -X + (2 * X * i) / n; s.lineTo(x, 1 + relief(x, e)) } s.lineTo(X, 1 + bas); s.closePath()
  const g = new THREE.ExtrudeGeometry(s, { depth: 2 * z, bevelEnabled: false, curveSegments: 1 }); g.translate(0, 0, -z); return S.forme(g, col, 1, 0.07)
}
const GOUTS: [string, string][] = [['#E9C46A', 'sucré'], ['#6AB7E9', 'salé'], ['#B7D968', 'acide'], ['#9B72CF', 'amer'], ['#E58A5A', 'umami']], NERF = '#E3B23C'
export const gout = def({
  id: 'gout', duree: 14, precision: 'schema', vue: cadre(P(0.0, -0.02), 0.9, 0.28, 1.32), large: 1.2, sources: ['gout', 'gout2'], structures: ['tongue', 'vallate-papillae', 'fungiform-papillae', 'foliate-papillae'],
  resume: 'Les petits reliefs visibles sur la langue sont des papilles. Certaines portent des bourgeons du goût, de minuscules groupes de cellules qui détectent ce qui est dissous dans la salive.',
  approfondi: 'Chaque bourgeon réunit une cinquantaine à une centaine de cellules disposées comme les quartiers d’une orange. Leurs prolongements atteignent la surface par un pore. Les cellules vivent une dizaine de jours et sont sans cesse remplacées. Les cinq goûts reconnus sont le sucré, le salé, l’acide, l’amer et l’umami. Toutes les zones de la langue qui portent des bourgeons peuvent détecter les cinq : la « carte de la langue » des anciens manuels est fausse. L’essentiel de ce qu’on appelle le goût d’un plat vient en réalité de l’odorat.',
  etapes: [
    { nom: 'Dissoudre', de: 0, a: 0.28, texte: 'La salive dissout les molécules des aliments et les entraîne dans le sillon qui entoure la papille.' },
    { nom: 'Détecter', de: 0.28, a: 0.55, texte: 'Les molécules entrent par le pore du bourgeon et touchent les cellules du goût.' },
    { nom: 'Transmettre', de: 0.55, a: 0.82, texte: 'Les cellules activent les fibres nerveuses à leur base. Le message part vers le tronc cérébral, puis le cortex.' },
    { nom: 'Rincer', de: 0.82, a: 1, texte: 'De petites glandes versent un liquide au fond du sillon. Il est nettoyé et prêt pour un nouveau goût.' },
  ],
  limites: `${HORS} La papille est coupée en deux. Une vraie papille circumvallée mesure 1 à 2 mm et porte plus de cent bourgeons ; quelques-uns seulement sont dessinés.`,
  options: [oui('molecules', 'Molécules sapides'), oui('nerfs', 'Fibres nerveuses'), oui('glandes', 'Glandes'), oui('noms', 'Noms')], legende: [...GOUTS.slice(0, 5).map(([col, nom]) => ({ col, nom: nom[0].toUpperCase() + nom.slice(1) })), { col: NERF, nom: 'Nerf' }],
  async creer(a) {
    const S = await scene(a), al = hasard(9); let o: V = defauts(gout), t = 0
    bloc(S, 0, Z - 0.0015, -0.16, '#E08C8C'); bloc(S, 0.0135, Z, -0.158, '#F3C1B6'); for (let i = 0; i < 26; i++) { const x = -0.235 + 0.47 * al(), y = -0.14 + 0.09 * al(); S.tube(courbe([P(x, y, F - 0.0006), P(x + 0.018, y + 0.006 * (al() - 0.5), F), P(x + 0.04, y + 0.004 * (al() - 0.5), F - 0.0006)], 10), 0.0009, '#E3A093') }
    for (let i = 0; i < 9; i++) { const x = -0.075 + 0.15 * (i / 8); S.tube(courbe([P(x * 0.9, 0.0, F), P(x + 0.004, 0.026, F), P(x, 0.044, F)], 10), 0.0016, '#D98A86') }
    // bourgeons : dans les deux parois du sillon, l'axe tourné vers le sillon
    const bour: { c: V3; s: number }[] = []; for (const cote of [-1, 1]) for (const [y, dedans] of [[0.022, 1], [-0.004, 1], [-0.03, 1], [0.004, 0], [-0.024, 0]] as [number, number][]) bour.push({ c: P(cote * (dedans ? RP - 0.0135 : RS + 0.0135), y, F), s: cote * (dedans ? 1 : -1) })
    const cel: { f: Forme; b: number; k: number }[] = [], fond: Forme[] = []
    bour.forEach((b, i) => { fond.push(S.sphere([b.c[0], b.c[1], b.c[2] - 0.001], 0.0128, '#F7DDB9', 1, [1.06, 0.86, 0.32])); for (let k = 0; k < 6; k++) { const v = (k - 2.5) / 2.5, l = courbe([[b.c[0] - b.s * 0.0118, b.c[1] + v * 0.0036, b.c[2] + 0.0014], [b.c[0] - b.s * 0.001, b.c[1] + v * 0.0092, b.c[2] + 0.0042], [b.c[0] + b.s * 0.0092, b.c[1] + v * 0.0036, b.c[2] + 0.003], [b.c[0] + b.s * 0.0148, b.c[1] + v * 0.001, b.c[2] + 0.001]], 18); cel.push({ f: S.tube(l, (u) => 0.0006 + 0.0021 * Math.sin(Math.PI * Math.min(1, u * 1.1)) ** 0.8, k % 2 ? '#E9A15B' : '#C96F4A'), b: i, k }) } })
    // nerfs : chaque bourgeon rejoint un tronc sous la papille
    const nf: V3[][] = bour.map((b) => { const d = Math.sign(b.c[0]), x0 = b.c[0] - b.s * 0.0125, int = b.s === d; return courbe(int ? [[x0, b.c[1], F], [x0 - d * 0.012, b.c[1] - 0.012, F], P(d * 0.05, -0.055, F), P(d * 0.02, -0.1, F), P(d * 0.006, -0.156, F)] : [[x0, b.c[1], F], [x0 + d * 0.011, b.c[1] - 0.016, F], P(d * 0.15, -0.07, F), P(d * 0.085, -0.112, F), P(d * 0.012, -0.156, F)], 50) }), NF = nf.map((l) => S.tube(l, 0.0021, NERF)); NF.push(S.tube([P(0.004, -0.135, F), P(0, -0.162, F)], 0.0062, NERF)); const sig = S.nuage(nf.length * 3, 0.0046); for (let i = 0; i < sig.n; i++) sig.teinter(i, '#FF7A1A')
    // glandes au fond du sillon
    const gl: Forme[] = []; for (const d of [-1, 1]) { const x = d * (RP + RS) / 2; gl.push(S.tube(courbe([P(x, 0.053 - PROF - 0.002, F), P(x + d * 0.004, -0.072, F), P(x + d * 0.016, -0.092, F)], 20), 0.0032, '#8FBFE0')); for (let k = 0; k < 6; k++) gl.push(S.sphere(P(x + d * 0.022 + 0.011 * Math.cos(k * 1.05), -0.103 + 0.009 * Math.sin(k * 1.05), F), 0.0072, '#A8CDE6', 1, [1, 1, 0.6])) }
    const eau = new Essaim(S, 0.0028, [-1, 1].map((d) => { const x = d * (RP + RS) / 2; return { p: [P(x + d * 0.02, -0.1, F + 0.003), P(x + d * 0.004, -0.07, F + 0.003), P(x, -0.044, F + 0.002), P(x, 0.0, F), P(x, 0.05, F), P(x + d * 0.03, 0.078, F)], col: '#4FA3DA', n: 22, v: 0.35 } }))
    // molécules : tombent de la bouche, entrent dans le sillon, se posent sur un pore
    const M = Array.from({ length: 70 }, (_, i) => { const b = i < 44 ? bour[i % bour.length] : null, d = b ? Math.sign(b.c[0]) : al() < 0.5 ? -1 : 1, m = (RP + RS) / 2; return { b: b ? i % bour.length : -1, g: i % 5, r: al(), l: b ? [P(d * (0.02 + 0.2 * al()), 0.16 + 0.05 * al(), F - 0.02 * al()), P(d * (m + (al() - 0.5) * 0.02), 0.075, F), P(d * (m + (al() - 0.5) * 0.01), (b.c[1] - 1) + 0.016, F), [b.c[0] + b.s * 0.0162, b.c[1] + (al() - 0.5) * 0.003, F + 0.002] as V3] : [P(-X + 2 * X * al(), 0.17 + 0.04 * al(), F - 0.04 * al()), P(-X + 2 * X * al(), 0.1, F - 0.03 * al()), P(-X + 2 * X * al(), 0.09, F - 0.02 * al())] } }), CH = M.map((m) => courbe(m.l as V3[], 40)), mo = S.nuage(M.length, 0.0046, new THREE.IcosahedronGeometry(1, 0)); M.forEach((m, i) => mo.teinter(i, GOUTS[m.g][0]))
    return {
      image(u, dt) {
        t += dt; const rinc = bosse(0.8, 1, u)
        CH.forEach((l, i) => { const v = lis(0.02 + 0.12 * M[i].r, 0.3 + 0.16 * M[i].r, u), k = v * 40, j = Math.min(39, Math.floor(k)), q = mel(l[j], l[j + 1], k - j), s = o.molecules ? lis(0, 0.04, u) * (1 - lis(0.84, 0.93, u)) : 0; mo.poser(i, [q[0] + 0.002 * Math.sin(t * 2 + i), q[1] + 0.002 * Math.cos(t * 1.7 + i * 2) + 0.05 * lis(0.82, 0.93, u) * (M[i].b >= 0 ? 1 : 0.3), q[2]], s) }); mo.fini()
        for (const c of cel) { const act = lis(0.34 + 0.03 * (c.b % 4), 0.48 + 0.03 * (c.b % 4), u) * (1 - lis(0.78, 0.86, u)); c.f.couleur(melCol(c.k % 2 ? '#E9A15B' : '#C96F4A', '#FFC23D', act * (0.6 + 0.4 * Math.sin(t * 5 + c.k + c.b)))) }
        nf.forEach((l, i) => { for (let k = 0; k < 3; k++) { const w = (((t * 0.5 + k / 3 + i * 0.13) % 1) + 1) % 1, x = w * 50, j = Math.min(49, Math.floor(x)); sig.poser(i * 3 + k, [...mel(l[j], l[j + 1], x - j).slice(0, 2), F + 0.003] as V3, o.nerfs ? lis(0.52, 0.6, u) * (1 - lis(0.8, 0.86, u)) * Math.min(1, w * 8, (1 - w) * 8) : 0) } }); sig.fini(); eau.image(t, o.glandes ? rinc : 0)
      },
      options(v) { o = { ...v }; for (const f of NF) f.obj.visible = !!o.nerfs; for (const f of gl) f.obj.visible = !!o.glandes },
      reperes: () => (o.noms ? [{ t: 'Papille', p: P(0, 0.03, F), fixe: true }, { t: 'Sillon', p: P((RP + RS) / 2, 0.052, F), fixe: true }, { t: 'Bourgeon du goût', p: bour[1].c, fixe: true }, { t: 'Épithélium', p: P(-0.17, 0.044, F), fixe: true }, { t: 'Tissu conjonctif', p: P(-0.17, -0.1, F), fixe: true }, ...(o.glandes ? [{ t: 'Glande', p: P(0.13, -0.106, F), fixe: true }] : []), ...(o.nerfs ? [{ t: 'Nerf', p: P(0, -0.15, F), fixe: true }] : [])] : []),
    }
  },
})
// --- muscle : quatre niveaux emboîtés, du muscle à la myofibrille
const RM = 0.088, MUS = '#B24A41', ENV = '#E9DFCF', PER = '#DCC9AE', END = '#F0E3CF'
/** Cylindre plein couché selon x, bosselé par un contour polaire. */
function boudin(S: Schema, x0: number, x1: number, r: (a: number) => number, cy: number, cz: number, col: string, o = 1, n = 48, evase: (u: number) => number = () => 1) {
  const V: number[] = [], I: number[] = [], K = 24; for (let i = 0; i <= K; i++) { const u = i / K, x = x0 + (x1 - x0) * u; for (let k = 0; k <= n; k++) { const a = (k / n) * Math.PI * 2, R = r(a) * evase(u); V.push(x, 1 + cy + R * Math.cos(a), cz + R * Math.sin(a)) } }
  for (let i = 0; i < K; i++) for (let k = 0; k < n; k++) { const a = i * (n + 1) + k, b = a + n + 1; I.push(a, a + 1, b, b, a + 1, b + 1) } for (const [i, s] of [[0, -1], [K, 1]]) { const c = V.length / 3; V.push(x0 + (x1 - x0) * (i / K), 1 + cy, cz); const d = V.length / 3; for (let k = 0; k <= n; k++) { const q = i * (n + 1) + k; V.push(V[q * 3], V[q * 3 + 1], V[q * 3 + 2]) } for (let k = 0; k < n; k++) I.push(c, s > 0 ? d + k : d + k + 1, s > 0 ? d + k + 1 : d + k) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setIndex(I); g.computeVertexNormals(); return S.forme(g, col, o, 0.1)
}
/** Places d'un assemblage hexagonal contenu dans un disque. */
const ruche = (R: number, pas: number) => { const L: [number, number][] = [], n = Math.ceil(R / pas) + 1; for (let q = -n; q <= n; q++) for (let r = -n; r <= n; r++) { const y = (q + r / 2) * pas, z = r * pas * 0.866; if (Math.hypot(y, z) <= R) L.push([y, z]) } return L }
export const muscle = def({
  id: 'muscle', duree: 16, precision: 'schema', vue: cadre(P(-0.015, 0), 1.02, 0.55, 1.24), large: 1.62, sources: ['muscle', 'contraction'],
  resume: 'Un muscle est un câble fait de câbles plus fins. Il réunit des faisceaux, chaque faisceau réunit des fibres, et chaque fibre est remplie de myofibrilles qui se raccourcissent.',
  approfondi: 'Trois enveloppes de tissu conjonctif s’emboîtent : l’épimysium autour du muscle, le périmysium autour de chaque faisceau, l’endomysium autour de chaque fibre. Riches en collagène, elles se prolongent dans le tendon et lui transmettent la force. Les vaisseaux et les nerfs cheminent dans le périmysium. Une fibre musculaire est une seule cellule à plusieurs noyaux : elle mesure moins d’un dixième de millimètre de large, mais parfois plusieurs centimètres de long. Des cellules satellites, posées à sa surface, participent à la réparation.',
  etapes: [
    { nom: 'Le muscle', de: 0, a: 0.2, texte: 'Une enveloppe solide, l’épimysium, entoure tout le muscle. Il se prolonge par le tendon.' },
    { nom: 'Les faisceaux', de: 0.2, a: 0.42, texte: 'À l’intérieur, les fibres sont rangées en faisceaux. Le périmysium les sépare et laisse passer vaisseaux et nerfs.' },
    { nom: 'Les fibres', de: 0.42, a: 0.62, texte: 'Chaque faisceau contient de quelques dizaines à quelques centaines de fibres. Une fibre est une seule cellule, très longue.' },
    { nom: 'Les myofibrilles', de: 0.62, a: 0.8, texte: 'La fibre est remplie de myofibrilles rayées. Chaque rayure est un sarcomère, le moteur du muscle.' },
    { nom: 'Contraction', de: 0.8, a: 1, texte: 'Tous les sarcomères raccourcissent ensemble : la fibre, le faisceau et le muscle se raccourcissent et s’épaississent.' },
  ],
  limites: `${HORS} Le nombre de faisceaux et de fibres est réduit, et les couches sont coupées en escalier pour montrer l’intérieur.`, options: [oui('enveloppes', 'Enveloppes conjonctives'), oui('vaisseaux', 'Vaisseaux et nerf'), oui('noms', 'Noms')],
  legende: [{ col: ENV, nom: 'Tissu conjonctif' }, { col: MUS, nom: 'Fibres musculaires' }, { col: '#D8403C', nom: 'Artère' }, { col: '#3D62C9', nom: 'Veine' }, { col: NERF, nom: 'Nerf' }],
  async creer(a) {
    const S = await scene(a), al = hasard(4); let o: V = defauts(muscle), t = 0; const G = new THREE.Group(), N: Record<string, Forme[]> = { epi: [], peri: [], fai: [], fib: [], endo: [], myo: [], vas: [], ten: [] }; a.ajouter(G)
    const ondule = (R: number, k: number, s: number) => (x: number) => R * (1 + s * Math.sin(k * x + 1) + s * 0.6 * Math.cos((k + 2) * x)), F0 = ruche(RM * 0.7, 0.049), PH = F0.map(() => al() * 6)
    // tendon, épimysium, puis faisceaux qui dépassent
    { const V2: V3[] = [P(-0.36, 0), P(-0.3, 0), P(-0.255, 0), P(-0.215, 0)]; N.ten.push(S.tube(V2, (u) => 0.024 + (RM - 0.026) * lis(0.35, 1, u), '#EFE6D6', 1, false, 60)); for (let i = 0; i < 22; i++) { const g = (i / 22) * Math.PI * 2; N.ten.push(S.tube(courbe([P(-0.358, 0.0225 * Math.cos(g), 0.0225 * Math.sin(g)), P(-0.29, 0.032 * Math.cos(g), 0.032 * Math.sin(g)), P(-0.22, 0.084 * Math.cos(g), 0.084 * Math.sin(g))], 14), 0.0011, '#D8C9AF')) } }
    N.epi.push(boudin(S, -0.225, -0.045, ondule(RM, 5, 0.012), 0, 0, ENV)); N.peri.push(boudin(S, -0.224, -0.042, ondule(RM * 0.955, 5, 0.012), 0, 0, PER))
    for (let i = 0; i < 9; i++) { const g = 0.5 + i * 0.69; N.epi.push(S.tube(courbe(Array.from({ length: 9 }, (_, k) => P(-0.22 + k * 0.021, (RM + 0.0012) * Math.cos(g + k * 0.09), (RM + 0.0012) * Math.sin(g + k * 0.09))), 40), 0.0009, '#CFC0A6')) }
    F0.forEach(([y, z], i) => { const long = i === Math.floor(F0.length / 2), x1 = long ? 0.105 : 0.045 + 0.018 * Math.sin(PH[i]), R = 0.0232; N.endo.push(boudin(S, -0.06, x1 - 0.014, ondule(R, 6, 0.03), y, z, PER)); N.fai.push(boudin(S, -0.06, x1 - 0.0135, ondule(R * 0.93, 6, 0.03), y, z, melCol(MUS, '#8E342E', 0.25 * al())))
      for (const [v, w] of ruche(R * 0.78, 0.0088)) { const c = long && Math.hypot(v, w) < 0.002, x2 = c ? 0.215 : x1 + 0.006 * (al() - 0.5); if (long || Math.hypot(v, w) < R) { N.fib.push(boudin(S, x1 - 0.022, x2 - (c ? 0.012 : 0), (q) => 0.0041 * (1 + 0.05 * Math.sin(3 * q + i)), y + v, z + w, melCol(MUS, '#C96A5C', 0.2 + 0.5 * al()), 1, c ? 40 : 14, c ? (u) => 1 + 3.4 * lis(0.28, 0.72, u) : undefined)); if (c) N.myo.push(boudin(S, 0.128, 0.186, () => 0.0187, y, z, END, 0.42, 40, (u) => 0.42 + 0.6 * lis(-0.1, 0.5, u))) } } })
    // la fibre centrale s'ouvre sur ses myofibrilles : une seule, agrandie, montre les rayures
    const [cy, cz] = F0[Math.floor(F0.length / 2)], my = ruche(0.0135, 0.0076), raies = S.nuage(my.length * 26 * 2, 1, new THREE.CylinderGeometry(1, 1, 1, 10)), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2); for (let i = 0; i < raies.n; i++) raies.teinter(i, i % 2 ? '#7C4DBC' : '#F0B26B')
    const noy = S.nuage(9, 0.0034); for (let i = 0; i < 9; i++) noy.teinter(i, '#5A3E85')
    const va = (r: number, d: number, col: string, e: number) => N.vas.push(S.tube(courbe([P(-0.09, d, e), P(-0.03, d * 1.02, e * 1.02), P(0.02, d * 0.98, e), P(0.066, d, e * 0.99)], 40), r, col)); const [y1, z1] = [0.0245, 0.0141]; va(0.0034, y1, '#D8403C', z1); va(0.004, y1 - 0.0085, '#3D62C9', z1 + 0.0035); va(0.0024, y1 + 0.007, NERF, z1 + 0.002); va(0.0026, -y1, '#D8403C', z1); va(0.0031, -y1 - 0.007, '#3D62C9', z1)
    const tous = Object.values(N).flat(); for (const f of tous) G.add(f.obj); G.add(raies.im, noy.im)
    const eclat = (l: Forme[], base: string[], k: number) => l.forEach((f, i) => f.couleur(melCol(base[i % base.length], '#FFD66B', 0.34 * k)))
    let kx = 1, kr = 1; const L = (x: number, y: number, z: number): V3 => [-0.225 + (x + 0.225) * kx, 1 + y * kr, z * kr], cE = [ENV], cF = N.fai.map(() => MUS)
    return {
      image(u, dt) {
        t += dt; const c = bosse(0.82, 0.99, u), pl = (a0: number, a1: number) => lis(a0, a0 + 0.03, u) * (1 - lis(a1 - 0.03, a1, u)) * (0.7 + 0.3 * Math.sin(t * 3)), sx = 1 - 0.2 * c, sr = 1 + 0.12 * c; kx = sx; kr = sr
        for (const f of tous) if (!N.ten.includes(f)) { f.obj.scale.set(sx, sr, sr); f.obj.position.set(-0.225 * (1 - sx), 1 * (1 - sr), 0) }
        eclat(N.epi, cE, pl(0.02, 0.2)); eclat(N.endo, [PER], pl(0.2, 0.42)); eclat(N.fai, cF, pl(0.2, 0.42)); N.fib.forEach((f, i) => f.couleur(melCol(i % 3 ? '#B9564C' : '#C2685C', '#FFD66B', 0.34 * pl(0.42, 0.62))))
        const px = (x: number) => -0.225 + (x + 0.225) * sx; let k = 0; for (const [y, z] of my) for (let i = 0; i < 26; i++) for (const d of [0, 1]) { const fin = 26 - Math.round(9 * Math.hypot(y, z) / 0.0135); raies.poser(k++, [px(0.196 + (i + d * 0.5) * 0.0058), 1 + (cy + y) * sr, (cz + z) * sr], i < fin ? [(d ? 0.0035 : 0.0032) * sr, 0.0029 * sx, (d ? 0.0035 : 0.0032) * sr] : 0, q) }; raies.fini(); for (let i = 0; i < 9; i++) noy.poser(i, [px(0.158 + i * 0.0048), 1 + (cy + 0.0176 * Math.cos(i * 2.4 + 0.6)) * sr, (cz + 0.0176 * Math.sin(i * 2.4 + 0.6)) * sr], [1.5, 0.62, 0.62]); noy.fini()
      },
      options(v) { o = { ...v }; for (const f of [...N.epi, ...N.peri, ...N.endo, ...N.myo]) f.obj.visible = !!o.enveloppes; for (const f of N.vas) f.obj.visible = !!o.vaisseaux },
      reperes: () => (o.noms ? [{ t: 'Tendon', p: P(-0.32, 0.026, 0.01), fixe: true }, ...(o.enveloppes ? [{ t: 'Épimysium', p: L(-0.14, RM * 0.92, RM * 0.35), fixe: true }, { t: 'Périmysium', p: L(-0.005, 0.066, 0.02), fixe: true }, { t: 'Endomysium', p: L(0.16, cy + 0.018, cz), fixe: true }] : []), { t: 'Faisceau', p: L(0.03, -0.055, 0.02), fixe: true }, { t: 'Fibre musculaire', p: L(0.195, cy - 0.0125, cz + 0.013), fixe: true }, { t: 'Myofibrilles', p: L(0.29, cy + 0.008, cz), fixe: true }] : []),
    }
  },
})
