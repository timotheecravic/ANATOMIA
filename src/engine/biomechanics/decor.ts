/** Accessoires des exercices : formes simples, éclairage doux, ombre portée calculée depuis le corps. */
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import type { V3 } from '@/data/atlas'
import type { Accessoire } from '@/data/mouvements/types'
import type { Moteur } from '../renderer/moteur'
import { add, entre, mul, qr, sub, unit, type Q } from '../skeleton/quat'
import type { Squelette } from '../skeleton/squelette'
const NB = 30
const VS = 'uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal; out vec3 vP, vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }'
const OMBRE = `uniform vec4 uB[${NB}]; uniform int uNb; float occ(vec3 p, vec3 n){ float o = 0.; for (int i = 0; i < uNb; i++){ vec3 d = uB[i].xyz - p; float l2 = dot(d, d) + 1e-5, r = uB[i].w; o += r * r * max(dot(n, d), 0.) / (l2 * sqrt(l2)) * (r / (r + .25 * sqrt(l2))) ; } return o; }`
const FS = `precision highp float; in vec3 vP, vN; uniform vec3 uCol, uLum, uHaut, cameraPosition; uniform float uBrille; out vec4 s; ${OMBRE}
void main(){ vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.) n = -n; float k = max(dot(n, uLum), 0.), h = .5 + .5 * dot(n, uHaut), sp = pow(max(dot(n, normalize(uLum + v)), 0.), 34.) * uBrille; vec3 c = uCol * (.44 + .22 * h + .42 * k) + sp; c *= 1. - .55 * clamp(occ(vP + n * .004, n) * .8, 0., 1.); s = vec4(c, 1.); }`
const FSOL = `precision highp float; in vec3 vP; uniform vec3 uCol; uniform float uDefile, uBande; uniform vec3 cameraPosition; out vec4 s; ${OMBRE}
float ligne(float x){ float f = abs(fract(x) - .5), w = fwidth(x); return 1. - smoothstep(.0, 1.4 * w + .006, .5 - f); }
void main(){ float r = length(vP.xz), bord = 1. - smoothstep(1.0, 2.1, r), dessus = smoothstep(-.02, .12, cameraPosition.y - vP.y); float o = 1. - exp(-1.15 * occ(vP, vec3(0., 1., 0.))); float g = max(ligne(vP.x * 2.), ligne((vP.z - uDefile) * 2.)) * .07 * (1. - smoothstep(.5, 1.7, r)); if (uBande > .5) g += ligne((vP.z - uDefile) * 2.) * .1 * step(abs(vP.x), .42) * (1. - smoothstep(.6, 1.6, abs(vP.z))); float a = max(o * .5, g) * bord * dessus; if (a < .003) discard; s = vec4(uCol, a); }`
const COUL: Partial<Record<Accessoire['t'], [V3, number]>> = { banc: [[0.33, 0.35, 0.42], 0.05], chaise: [[0.8, 0.72, 0.6], 0.06], marche: [[0.86, 0.87, 0.89], 0.02], appui: [[0.33, 0.35, 0.42], 0.05], coussin: [[0.33, 0.35, 0.42], 0.05], plateau: [[0.6, 0.62, 0.67], 0.15], montant: [[0.74, 0.76, 0.8], 0.12], barreFixe: [[0.62, 0.64, 0.7], 0.35], poignee: [[0.62, 0.64, 0.7], 0.35], cable: [[0.45, 0.47, 0.52], 0.1], mur: [[0.86, 0.87, 0.89], 0.02], elastique: [[0.07, 0.65, 0.58], 0.12], ballon: [[0.93, 0.93, 0.95], 0.25], caisse: [[0.78, 0.62, 0.42], 0.04] }
const METAL: V3 = [0.66, 0.68, 0.73], DISQUE: V3 = [0.2, 0.21, 0.25]
interface Piece { obj: THREE.Object3D; cle: string }
export class Decor {
  racine = new THREE.Object3D(); private sol: THREE.Mesh; private pieces: Piece[] = []; private boules = Array.from({ length: NB }, () => new THREE.Vector4()); private nb = { value: 0 }; private mats = new Map<string, THREE.RawShaderMaterial>(); private solU: Record<string, THREE.IUniform>
  constructor(private m: Moteur) {
    this.racine.matrixWorldAutoUpdate = true; this.solU = { uB: { value: this.boules }, uNb: this.nb, uCol: { value: new THREE.Vector3(0.08, 0.09, 0.14) }, uDefile: { value: 0 }, uBande: { value: 0 } }
    this.sol = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4).rotateX(-Math.PI / 2), new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: `precision highp float; ${VS}`, fragmentShader: FSOL, uniforms: this.solU, transparent: true, depthWrite: false })); this.sol.renderOrder = 60; this.sol.frustumCulled = false; this.sol.visible = false; this.racine.add(this.sol); m.scene.add(this.racine)
  }
  private mat(c: V3, b: number) { const k = `${c}${b}`; let x = this.mats.get(k); if (!x) { x = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: `precision highp float; ${VS}`, fragmentShader: FS, side: THREE.DoubleSide, uniforms: { uCol: { value: new THREE.Vector3(...c) }, uBrille: { value: b }, uLum: this.m.u.uLum, uHaut: this.m.u.uHaut, uB: { value: this.boules }, uNb: this.nb } }); this.mats.set(k, x) } return x }
  private maille(g: THREE.BufferGeometry, c: V3, b: number) { const o = new THREE.Mesh(g, this.mat(c, b)); o.renderOrder = -500; o.frustumCulled = false; return o }
  private boite(x: number, y: number, z: number, c: V3, b: number, r = 0.012) { return this.maille(new RoundedBoxGeometry(x, y, z, 3, Math.min(r, x / 2.1, y / 2.1, z / 2.1)), c, b) }
  private cyl(r: number, l: number, c: V3, b: number, seg = 28) { return this.maille(new THREE.CylinderGeometry(r, r, l, seg).rotateZ(Math.PI / 2), c, b) }
  private construire(a: Accessoire): THREE.Object3D {
    const [c, b] = COUL[a.t] ?? [METAL, 0.3], d = a.d ?? [], o = new THREE.Object3D()
    if (a.t === 'haltere') { const [L = 0.13, R = 0.055] = d, e = L - 0.066; o.add(this.cyl(0.0135, L * 1.7, METAL, 0.4)); for (const s of [-1, 1]) { const x = this.cyl(R, e, DISQUE, 0.12, 6); x.position.x = s * (0.066 + e / 2); o.add(x) } }
    else if (a.t === 'barre') { const [L = 1.9, R = 0.2, e = 0.05] = d; o.add(this.cyl(0.014, L, METAL, 0.45)); for (const s of [-1, 1]) { const x = this.cyl(R, e, DISQUE, 0.1, 48), y = this.cyl(R * 0.3, e * 1.25, METAL, 0.2), z = this.cyl(0.025, L / 2 - 0.66, METAL, 0.4); x.position.x = y.position.x = s * (L / 2 - 0.2); z.position.x = s * (L / 2 + 0.66) / 2; o.add(x, y, z) } }
    else if (a.t === 'barreFixe' || a.t === 'poignee') o.add(this.cyl(d[1] ?? 0.016, d[0] ?? 1, c, b))
    else if (a.t === 'coussin') o.add(this.cyl(d[0] ?? 0.05, d[1] ?? 0.4, c, b))
    else if (a.t === 'cable') o.add(this.maille(new THREE.CylinderGeometry(0.003, 0.003, 1, 8), c, b))
    else if (a.t === 'elastique') o.add(this.maille(new THREE.CylinderGeometry(d[0] ?? 0.007, d[0] ?? 0.007, 1, 12), c, b))
    else if (a.t === 'ballon') { o.add(this.maille(new THREE.SphereGeometry(d[0] ?? 0.11, 40, 28), d[1] ? DISQUE : c, b)); if (d[1]) { const x = this.maille(new THREE.TorusGeometry(d[0] * 1.001, 0.004, 8, 60), METAL, 0.2); o.add(x) } }
    else if (a.t === 'kettlebell') { const R = d[0] ?? 0.095, x = this.maille(new THREE.SphereGeometry(R, 36, 26), DISQUE, 0.14), y = this.maille(new THREE.TorusGeometry(R * 0.62, 0.0155, 14, 40, Math.PI), DISQUE, 0.2); x.position.y = -R * 1.5; y.position.y = -R * 0.62; o.add(x, y) }
    else if (a.t === 'roue') { const R = d[0] ?? 0.1; o.add(this.cyl(R, 0.045, DISQUE, 0.12, 48), this.cyl(R * 0.45, 0.052, METAL, 0.2), this.cyl(0.015, d[1] ?? 0.42, METAL, 0.3)) }
    else if (a.t === 'raquette') { const m = this.cyl(0.0155, 0.2, DISQUE, 0.2), t = this.cyl(0.009, 0.2, c, b), x = this.maille(new THREE.TorusGeometry(0.135, 0.009, 12, 64), c, b); m.position.x = 0.02; t.position.x = 0.21; x.scale.set(1.22, 1, 1); x.position.x = 0.47; o.add(m, t, x); for (let i = -4; i <= 4; i++) { const v = i * 0.027, l = 2 * Math.sqrt(Math.max(0, 0.135 ** 2 - v * v)), h = this.cyl(0.0012, l * 1.22, METAL, 0.2, 6), w = this.maille(new THREE.CylinderGeometry(0.0012, 0.0012, l, 6), METAL, 0.2); h.position.set(0.47, v, 0); w.position.set(0.47 + v * 1.22, 0, 0); o.add(h, w) } }
    else if (a.t === 'mur') o.add(this.boite(d[0] ?? 1.4, d[1] ?? 2.1, 0.04, c, b, 0.012))
    else if (a.t === 'banc') { const [l = 0.3, L = 1, seul = 0] = d, x = this.boite(l, 0.07, L, c, b, 0.028); x.position.y = -0.035; o.add(x); if (!seul) { const H = a.p[1] - 0.07, g = l > L; for (const s of [-1, 1]) { const y = this.boite(g ? 0.05 : l * 0.75, H, g ? L * 0.7 : 0.05, METAL, 0.12, 0.01); y.position.set(g ? s * l * 0.38 : 0, -0.07 - H / 2, g ? 0 : s * L * 0.38); o.add(y) } } }
    else if (a.t === 'chaise') { const [l = 0.44, p = 0.42, h = 0.45] = d, x = this.boite(l, 0.035, p, c, b, 0.014); x.position.y = -0.0175; o.add(x); for (const s of [-1, 1]) for (const t of [-1, 1]) { const H = a.p[1] - 0.035, haut = t < 0 ? h : 0, y = this.boite(0.032, H + haut, 0.032, c, b, 0.008); y.position.set(s * (l / 2 - 0.02), -0.035 - H / 2 + haut / 2 + (haut ? 0.0175 : 0), t * (p / 2 - 0.02)); o.add(y) } const y = this.boite(l - 0.05, 0.16, 0.02, c, b, 0.008); y.position.set(0, h - 0.09, -p / 2 + 0.02); o.add(y) }
    else if (a.t === 'appui') { const [e = 0.05, h = 0.2, l = 0.11] = d, x = this.boite(l, h, e, c, b, 0.018); x.position.z = e / 2; o.add(x) }
    else o.add(this.boite(d[0] ?? 0.1, d[1] ?? 0.1, d[2] ?? 0.1, c, b, a.t === 'marche' ? 0.008 : 0.01))
    this.racine.add(o); return o
  }
  /** Met à jour les accessoires ; les pièces identiques sont réutilisées d'une image à l'autre. */
  poser(liste: Accessoire[], sq: Squelette) {
    const vus: Accessoire[] = []; this.sol.visible = false
    for (const a of liste) { if (a.t === 'sol') { this.sol.visible = true; this.solU.uDefile.value = a.d?.[1] ?? 0; this.solU.uBande.value = a.d?.[0] ?? 0; this.sol.position.y = a.p[1] } else vus.push(a) }
    vus.forEach((a, i) => { const cle = `${a.t}|${a.d}|${a.t === 'banc' || a.t === 'chaise' ? a.p[1].toFixed(2) : ''}`; let p = this.pieces[i]; if (!p || p.cle !== cle) { if (p) this.retirer(p); p = { obj: this.construire(a), cle }; this.pieces[i] = p } const o = p.obj; o.visible = true
      if (a.t === 'cable' || a.t === 'elastique') { const v = sub(a.a!, a.p), l = Math.hypot(...v); o.position.set(...(add(a.p, mul(v, 0.5)))); o.quaternion.set(...entre([0, 1, 0], mul(v, 1 / l))); o.scale.set(1, l, 1) }
      else { o.position.set(...a.p); let q: Q = a.q ?? [0, 0, 0, 1]; if (a.t === 'appui' && a.a) q = entre([0, 0, 1], unit(a.a)); o.quaternion.set(...q) } })
    for (const p of this.pieces.splice(vus.length)) this.retirer(p)
    this.ombres(sq, vus); this.racine.updateMatrixWorld(true)
  }
  private ombres(sq: Squelette, acc: Accessoire[]) {
    let n = 0; const aj = (p: V3, r: number) => { if (n < NB) this.boules[n++].set(p[0], p[1], p[2], r) }, mi = (a: V3, b: V3, k: number) => add(mul(a, 1 - k), mul(b, k))
    aj(sq.point('tete', [0, 1.62, 0]), 0.1); aj(sq.point('t5', [0, 1.33, 0.02]), 0.145); aj(sq.point('l2', [0, 1.1, 0.02]), 0.13); aj(sq.point('bassin', [0, 0.93, 0]), 0.145)
    for (const s of ['r', 'l']) { const h = sq.point(`femur-${s}`), g = sq.point(`tibia-${s}`), c = sq.point(`talus-${s}`), k = s === 'r' ? -1 : 1; aj(mi(h, g, 0.45), 0.085); aj(mi(h, g, 0.9), 0.065); aj(mi(g, c, 0.4), 0.06); aj(sq.point(`pied-${s}`, [k * 0.076, 0.035, -0.045]), 0.036); aj(sq.point(`pied-${s}`, [k * 0.082, 0.03, 0.05]), 0.036); aj(mi(sq.point(`humerus-${s}`), sq.point(`ulna-${s}`), 0.5), 0.05); aj(mi(sq.point(`ulna-${s}`), sq.point(`carpe-${s}`), 0.6), 0.038); aj(sq.point(`ph31-${s}`), 0.04) }
    for (const a of acc) { const q = a.q ?? ([0, 0, 0, 1] as Q); if (a.t === 'banc') { const L = a.d![1] >= a.d![0] ? ([0, 0, a.d![1] * 0.3] as V3) : ([a.d![0] * 0.3, 0, 0] as V3); for (const s of [-1, 1]) aj(add(a.p, qr(q, mul(L, s))), 0.15) } else if (a.t === 'chaise' || a.t === 'plateau') aj(a.p, 0.18); else if (a.t === 'barre') for (const s of [-1, 1]) aj(add(a.p, qr(q, [s * ((a.d?.[0] ?? 1.9) / 2 - 0.2), 0, 0])), (a.d?.[1] ?? 0.2) * 0.45) }
    this.nb.value = n
  }
  private retirer(p: Piece) { p.obj.traverse((x) => (x as THREE.Mesh).geometry?.dispose()); this.racine.remove(p.obj) }
  vider() { for (const p of this.pieces) this.retirer(p); this.pieces = []; this.sol.visible = false; this.m.demander() }
  dispose() { this.vider(); this.m.scene.remove(this.racine); this.sol.geometry.dispose(); (this.sol.material as THREE.Material).dispose(); for (const x of this.mats.values()) x.dispose() }
}
