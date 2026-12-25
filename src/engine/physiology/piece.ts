/** Pièce du modèle rendue « vivante » : on peut la déchirer, la casser, la tacher, la gonfler.
 *  Même dessin que le corps (mêmes shaders, même squelette articulé), avec quelques lignes en plus. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import { FS, VS } from '../materials/shaders'
import type { Bloc } from '../renderer/bloc'
import type { Atelier } from './atelier'
const DECL = /* glsl */ `
uniform vec4 uDech, uDech2; uniform vec3 uAxe, uGonfle; uniform mat4 uFrag; uniform float uCasse; uniform vec4 uTasse; in vec4 aPie; out vec4 vPie; out vec3 vRepos;
/** Part du tissu rompue à cet endroit : déchirure complète, d'un seul bord, ou limitée au milieu. */
float rompu(float lat) { return uDech2.y > .5 ? smoothstep(uDech.w + .12, uDech.w - .12, abs(lat)) : smoothstep(-uDech.w - .1, -uDech.w + .25, lat); }
vec3 piece(vec3 p, vec3 n, vec4 a) {
  float d = a.x - uDech.x, r = rompu(a.y);
  if (uCasse > .5) { if (d > 0.) p = (uFrag * vec4(p, 1.)).xyz; }
  else p += uAxe * sign(d) * uDech.y * .5 * r * exp(-abs(d) / max(.001, uDech.z)) - n * uDech2.z * r * exp(-abs(d) / .05);
  if (uTasse.y > 0.) { float av = clamp((p.z - uTasse.z) / uTasse.w, 0., 1.); p.y = uTasse.x + (p.y - uTasse.x) * (1. - uTasse.y * av * step(uTasse.x, p.y)); }
  return p + n * uGonfle.x * exp(-pow((a.x - uGonfle.y) / max(.001, uGonfle.z), 2.));
}`
const VPIE = VS.replace('void main() {\n  int s = int(aEtat.x + 0.5);', `${DECL}\nvoid main() {\n  int s = int(aEtat.x + 0.5);`).replace('x0 = p; float clair = 0.; vL = p;', 'x0 = p; float clair = 0.; vL = p; vPie = aPie; vRepos = p; p = piece(p, n, aPie); if (uCasse > .5 && aPie.x > uDech.x) n = mat3(uFrag) * n;')
const FPIE = FS.replace('void main() {\n  if (coupe(vW)) discard;', /* glsl */ `
uniform vec4 uDech, uDech2, uTache, uCic; uniform vec3 uMoelle, uTeintePiece; uniform float uCasse, uTacheR, uOp, uTeinteK; in vec4 vPie; in vec3 vRepos;
void main() {
  if (coupe(vW)) discard;
  float dP = vPie.x - uDech.x, rP = uDech2.y > .5 ? smoothstep(uDech.w + .12, uDech.w - .12, abs(vPie.y)) : smoothstep(-uDech.w - .1, -uDech.w + .25, vPie.y);
  if (uDech.y > 1e-6 || uCasse > .5) { float an = vPie.z * 6.2832, fr = bruit(vec3(cos(an) * uDech2.w, sin(an) * uDech2.w, dP > 0. ? 7. : 3.)) - .15 + .35 * (bruit(vec3(cos(an) * uDech2.w * 3., sin(an) * uDech2.w * 3., dP > 0. ? 1. : 5.)) - .5);
    if (uCasse > .5) { float bord = (bruit(vec3(cos(an) * 2.2, sin(an) * 2.2, 4.)) - .5) * uDech2.x + (bruit(vec3(cos(an) * 7., sin(an) * 7., 9.)) - .5) * uDech2.x * .5; if (uDech.y > 1e-6 && abs(dP - bord * 0.) < uDech.z * (.35 + bord * 6.)) discard; }
    else if (rP > .35 && abs(dP) < uDech2.x * max(0., fr) * min(1., uDech.y * 900.) + .0015) discard; }`)
  .replace('float op = vCol.a; if (uMasqueA.w > 0.) op = mix(vCol.a, vF.y, dansMasque(vL));\n  if (uPasse < .5 ? op < .5 : op < .004) discard;\n  #ifdef PREPASSE', 'float op = uOp;\n  if (op < .004) discard;\n  #ifdef PREPASSE')
  .replace('float ao = vA.x; bool tranche = false;', /* glsl */ `float ao = vA.x; bool tranche = false;
  base = mix(base, uTeintePiece, uTeinteK); base = mix(base, uTache.rgb, uTache.a * smoothstep(uTacheR, uTacheR * .45, vPie.w + (bruit(vRepos * 420.) - .5) * uTacheR * .35)); base = mix(base, uCic.rgb, uCic.a * smoothstep(.16, .03, abs(dP)) * rP); if (uCasse > .5 && !gl_FrontFacing && uOp > .98) base = uMoelle;`)
if (import.meta.env.DEV) { if (!VPIE.includes('piece(p, n, aPie)') || !VPIE.includes('vec3 piece(')) console.error('piece : shader de sommets inchangé'); if (!FPIE.includes('float op = uOp') || !FPIE.includes('uTeinteK') || !FPIE.includes('rP')) console.error('piece : shader de couleur inchangé') }
const lin = (h: string) => new THREE.Color(h).convertSRGBToLinear(), lin4 = (h: string, k: number) => { const c = [1, 3, 5].map((i) => { const x = parseInt(h.slice(i, i + 2), 16) / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4 }); return new THREE.Vector4(c[0], c[1], c[2], k) }
void lin
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], uni = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }, vect = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export interface OptionsPiece { /** direction de la longueur (repos) ; sinon, plus grande dimension de la pièce */ axe?: V3; /** direction de la largeur, pour une déchirure partielle */ lat?: V3; /** centre de la tache */ tache?: V3; /** coordonnée le long de la pièce, si la ligne droite ne convient pas */ long?: (p: V3) => number; /** position en travers, de −1 à 1 */ travers?: (p: V3) => number }
export class Piece {
  mesh: THREE.Mesh; centre: V3; axe: V3; longueur = 0; private u: Record<string, THREE.IUniform>; private m0: number
  constructor(private a: Atelier, public sid: number, o: OptionsPiece = {}) {
    const m = a.m, st = a.atlas.structures[sid], b: Bloc = m.blocs[st.bloc], M = b.maille!, pl = b.niveau === 2 ? st.h : st.l, f = M.echelle / 65535, d = M.decalage, n = M.pos.length / 4, P: V3[] = []
    for (let v = pl[2]; v < pl[2] + pl[3]; v++) P.push([M.pos[v * 4] * f + d[0], M.pos[v * 4 + 1] * f + d[1], M.pos[v * 4 + 2] * f + d[2]])
    const c: V3 = [0, 0, 0]; for (const p of P) for (let i = 0; i < 3; i++) c[i] += p[i] / P.length; this.centre = c
    let A = o.axe ? uni(o.axe) : null; if (!A) { const e: number[] = [0, 0, 0, 0, 0, 0]; for (const p of P) { const q = sub(p, c); e[0] += q[0] * q[0]; e[1] += q[1] * q[1]; e[2] += q[2] * q[2]; e[3] += q[0] * q[1]; e[4] += q[0] * q[2]; e[5] += q[1] * q[2] } let x: V3 = [0.3, 0.8, 0.5]; for (let k = 0; k < 40; k++) x = uni([e[0] * x[0] + e[3] * x[1] + e[4] * x[2], e[3] * x[0] + e[1] * x[1] + e[5] * x[2], e[4] * x[0] + e[5] * x[1] + e[2] * x[2]]); A = x }
    this.axe = A; const L = o.lat ? uni(sub(o.lat, A.map((x) => x * dot(o.lat!, A!)) as V3)) : uni(vect(A, Math.abs(A[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), W = vect(A, L); let s0 = Infinity, s1 = -Infinity, l1 = 0
    const lo = P.map((p) => { const q = sub(p, c), s = o.long ? o.long(p) : dot(q, A!); s0 = Math.min(s0, s); s1 = Math.max(s1, s); l1 = Math.max(l1, Math.abs(dot(q, L))); return s }); this.longueur = s1 - s0
    // axe local : le centre de chaque tranche, pour que l'angle autour des fibres reste juste sur une pièce courbe
    const T = 14, ce = Array.from({ length: T }, () => [0, 0, 0, 0]); P.forEach((p, i) => { const k = Math.min(T - 1, Math.floor(((lo[i] - s0) / (s1 - s0 || 1)) * T)); for (let j = 0; j < 3; j++) ce[k][j] += p[j]; ce[k][3]++ })
    const D = new Float32Array(n * 4); P.forEach((p, i) => { const s = (lo[i] - s0) / (s1 - s0 || 1), t = ce[Math.min(T - 1, Math.floor(s * T))], q = sub(p, [t[0] / t[3], t[1] / t[3], t[2] / t[3]]), v = (pl[2] + i) * 4; D[v] = s; D[v + 1] = o.travers ? o.travers(p) : dot(sub(p, c), L) / (l1 || 1); D[v + 2] = Math.atan2(dot(q, W), dot(q, L)) / 6.28318 + 0.5; D[v + 3] = o.tache ? Math.hypot(...sub(p, o.tache)) : 9 })
    const src = b.opaque.geometry, g = new THREE.BufferGeometry(); for (const k of Object.keys(src.attributes)) g.setAttribute(k, src.attributes[k]); g.setAttribute('aPie', new THREE.BufferAttribute(D, 4)); const I = M.index.subarray(pl[0], pl[0] + pl[1]); g.setIndex(new THREE.BufferAttribute(I.slice(), 1))
    const base = m.mats.opaque; this.u = { ...m.u, uQ: { value: new THREE.Vector4(d[0], d[1], d[2], M.echelle) }, uPasse: { value: 0 }, uDech: { value: new THREE.Vector4(0.5, 0, 0.3, 1) }, uDech2: { value: new THREE.Vector4(0.08, 0, 0, 9) }, uAxe: { value: new THREE.Vector3(...A) }, uGonfle: { value: new THREE.Vector3(0, 0.5, 0.3) }, uFrag: { value: new THREE.Matrix4() }, uCasse: { value: 0 }, uTasse: { value: new THREE.Vector4(0, 0, 0, 1) }, uTache: { value: new THREE.Vector4(0.6, 0.02, 0.02, 0) }, uTacheR: { value: 0.01 }, uCic: { value: new THREE.Vector4(0.9, 0.8, 0.75, 0) }, uMoelle: { value: new THREE.Vector3(0.42, 0.09, 0.05) }, uOp: { value: 1 }, uTeintePiece: { value: new THREE.Vector3(1, 1, 1) }, uTeinteK: { value: 0 } }
    const mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VPIE, fragmentShader: FPIE, uniforms: this.u, side: THREE.DoubleSide, transparent: false }); void base
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.m0 = b.rig ? 1 : 0; this.mesh.onBeforeRender = () => { this.u.uRig = { value: this.m0 }; mat.uniforms.uRig = this.u.uRig; mat.uniformsNeedUpdate = true }; m.aides.add(this.mesh); a.garder({ dispose: () => { m.aides.remove(this.mesh); g.setIndex(null); for (const k of Object.keys(src.attributes)) g.deleteAttribute(k); g.dispose(); mat.dispose() } })
  }
  /** Déchirure : place le long de la pièce (0 à 1), écart en mètres ; portee −1…1 : part de la largeur rompue ; longueur des fibres effilochées. */
  dechirer(c: number, ecart: number, o: { portee?: number; milieu?: boolean; retrait?: number; frange?: number; brins?: number; mince?: number } = {}) { const d = this.u.uDech.value as THREE.Vector4, e = this.u.uDech2.value as THREE.Vector4; d.set(c, ecart, o.retrait ?? 0.35, o.portee ?? 1.2); e.set(o.frange ?? 0.1, o.milieu ? 1 : 0, o.mince ?? 0, o.brins ?? 9); return this }
  /** Fracture : tout ce qui est au-delà de c suit la transformation donnée. */
  casser(c: number, M: THREE.Matrix4, fente = 0.01, relief = 0.04) { this.u.uCasse.value = 1; (this.u.uDech.value as THREE.Vector4).set(c, 1, fente, 1); (this.u.uDech2.value as THREE.Vector4).set(relief, 0, 0, 5); (this.u.uFrag.value as THREE.Matrix4).copy(M); return this }
  entier() { this.u.uCasse.value = 0; (this.u.uDech.value as THREE.Vector4).y = 0; return this }
  tacher(hex: string, force: number, rayon: number) { (this.u.uTache.value as THREE.Vector4).copy(lin4(hex, force)); this.u.uTacheR.value = Math.max(1e-5, rayon); return this }
  /** Écrasement en coin : au-dessus de y, la hauteur diminue de k entre z et z + l. */
  tasser(y: number, k: number, z: number, l: number) { (this.u.uTasse.value as THREE.Vector4).set(y, k, z, l); return this }
  /** Couleur du tissu cicatriciel autour de la déchirure. */
  cicatrice(hex: string, k: number) { (this.u.uCic.value as THREE.Vector4).copy(lin4(hex, k)); return this }
  gonfler(v: number, c = 0.5, l = 0.3) { (this.u.uGonfle.value as THREE.Vector3).set(v, c, l); return this }
  teindre(hex: string, k: number) { const q = lin4(hex, 1); (this.u.uTeintePiece.value as THREE.Vector3).set(q.x, q.y, q.z); this.u.uTeinteK.value = k; return this }
  opacite(o: number) { this.u.uOp.value = o; const mt = this.mesh.material as THREE.RawShaderMaterial, t = o < 0.99; if (mt.transparent !== t) { mt.transparent = t; mt.depthWrite = !t || o > 0.6; mt.needsUpdate = true } this.u.uPasse.value = t ? 1 : 0; this.mesh.visible = o > 0.004; this.mesh.renderOrder = t ? 300 : 0; return this }
  /** Le squelette articulé vient d'être activé : la pièce suit les os. */
  relier() { const b = this.a.m.blocs[this.a.atlas.structures[this.sid].bloc], s = b.opaque.geometry; for (const k of ['aBi', 'aBw']) if (s.attributes[k]) this.mesh.geometry.setAttribute(k, s.attributes[k]); this.m0 = b.rig ? 1 : 0; return this }
}
/** Rotation d'un fragment autour d'un point, puis déplacement. */
export function rigide(pivot: V3, axe: V3, degres: number, t: V3 = [0, 0, 0]) { const M = new THREE.Matrix4().makeTranslation(pivot[0] + t[0], pivot[1] + t[1], pivot[2] + t[2]); M.multiply(new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(...uni(axe)), (degres * Math.PI) / 180)); return M.multiply(new THREE.Matrix4().makeTranslation(-pivot[0], -pivot[1], -pivot[2])) }
/** Fait suivre à des pièces entières la même transformation qu'un fragment (os de la main avec le radius cassé, par exemple). */
export function suivre(a: Atelier, sids: number[], M: THREE.Matrix4 | null) { const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), c = new THREE.Vector3(); if (M) M.decompose(p, q, s); for (const k of sids) { if (!M) { a.m.etat.tourner(k, [0, 0, 0, 1]); a.m.etat.deplacer(k, 0, 0, 0); continue } const o = a.atlas.structures[k].ctr; c.set(...o).applyMatrix4(M); a.m.etat.tourner(k, [q.x, q.y, q.z, q.w]); a.m.etat.deplacer(k, c.x - o[0], c.y - o[1], c.z - o[2]) } a.m.etat.sale() }
/** Lueur douce autour d'un point : douleur, inflammation, impact. Visible à travers le corps. */
export class Halo {
  mesh: THREE.Mesh; private u; private p: V3 = [0, 1, 0]
  constructor(a: Atelier, hex = '#E5332E', dessus = true) { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255); this.u = { c: { value: new THREE.Vector3(...c) }, o: { value: 0 }, r: { value: 0.02 }, p: { value: new THREE.Vector3() }, x: { value: new THREE.Vector3() }, y: { value: new THREE.Vector3() } }
    const mt = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthTest: !dessus, depthWrite: false, uniforms: this.u, vertexShader: 'uniform mat4 viewMatrix, projectionMatrix; uniform vec3 p, x, y; uniform float r; in vec3 position; out vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(p + (x * v.x + y * v.y) * r, 1.); }', fragmentShader: 'precision highp float; uniform vec3 c; uniform float o; in vec2 v; out vec4 s; void main(){ float d = length(v); if (d > 1.) discard; float k = pow(1. - d, 1.6); s = vec4(c, k * o); }' })
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mt); this.mesh.frustumCulled = false; this.mesh.renderOrder = 880; this.mesh.onBeforeRender = () => { const { x, y } = a.m.camera.axes(); this.u.x.value.set(...x); this.u.y.value.set(...y); mt.uniformsNeedUpdate = true }; a.ajouter(this.mesh) }
  poser(p: V3, r: number, o: number) { this.p = p; this.u.p.value.set(...p); this.u.r.value = r; this.u.o.value = o; this.mesh.visible = o > 0.003; return this }
  /** Battement léger, comme une douleur qui pulse. */
  battre(t: number, p: V3, r: number, o: number) { const k = 0.5 + 0.5 * Math.sin(t * 5); return this.poser(p, r * (0.92 + 0.14 * k), o * (0.75 + 0.25 * k)) }
  get place() { return this.p }
}
