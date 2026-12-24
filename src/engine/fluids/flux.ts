/** Particules des flux, calculées sur la carte graphique : elles suivent les lignes centrales sans jamais quitter leur trajet. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Moteur } from '../renderer/moteur'
import { GLSL_VIE } from '../physiology/vie'
import type { Segment, Trajets } from './trajets'
const L = 1024, MAX = 16
export interface Classe { nom: string; col: string; col2?: string; /** diamètre en mètres pour un vaisseau fin */ taille: number; /** part du rayon du vaisseau ajoutée au diamètre */ part?: number; vitesse: number; /** particules par mètre */ densite: number; voies?: number; actif?: boolean; bits?: number }
export interface Lot { classe: string; segs?: Segment[]; lignes?: { p: V3[]; r?: number | number[]; sens?: 1 | -1 }[] }
const VS = /* glsl */ `
precision highp float; precision highp int; precision highp usampler2D;
uniform mat4 projectionMatrix, viewMatrix; uniform vec4 uPlan[2]; uniform int uNbPlan; uniform highp sampler2D uPts, uOs; uniform usampler2D uPoids; uniform float uPx, uRigF, uH[${MAX}], uT[${MAX}], uPart[${MAX}]; uniform vec3 uC[${MAX}], uC2[${MAX}];
in vec4 aP; in vec4 aQ; in vec4 aR; out vec3 vC; out float vK;
${GLSL_VIE}
vec4 lire(float i) { int k = int(i); return texelFetch(uPts, ivec2(k % ${L}, k / ${L}), 0); }
vec3 os(float i, vec3 p) {
  int k = int(i); ivec2 u = ivec2((k % ${L}) * 2, k / ${L}); uvec4 a = texelFetch(uPoids, u, 0), w = texelFetch(uPoids, u + ivec2(1, 0), 0); vec3 s = vec3(0.); float t = 0.;
  for (int j = 0; j < 4; j++) { float x = float(w[j]) / 255.; if (x <= 0.) continue; int o = int(a[j]) * 2; vec4 q = texelFetch(uOs, ivec2(o, 0), 0), d = texelFetch(uOs, ivec2(o + 1, 0), 0); vec3 v = p + 2. * cross(q.xyz, cross(q.xyz, p) + q.w * p) + 2. * (q.w * d.xyz - d.w * q.xyz + cross(q.xyz, d.xyz)); s += v * x; t += x; }
  return t > 0. ? s / t : p;
}
void main() {
  int c = int(aQ.x + .5); float u = aP.z + uH[c] * aR.x / aP.w; u = fract(u); if (aR.z < 0.) u = 1. - u;
  float x = u * (aP.y - 1.), i = min(floor(x), aP.y - 2.); vec4 a = lire(aP.x + i), b = lire(aP.x + i + 1.); vec4 m = mix(a, b, x - i); vec3 t = normalize(b.xyz - a.xyz + 1e-7), e = normalize(abs(t.y) < .9 ? cross(t, vec3(0., 1., 0.)) : cross(t, vec3(1., 0., 0.))), f = cross(t, e);
  vec3 p = m.xyz + (e * cos(aQ.y) + f * sin(aQ.y)) * m.w * aQ.z; int bits = int(aR.y + .5);
  if (uVie > .5) { if ((bits & 1) != 0) p = battre(p); if ((bits & 2) != 0) p = souffler(p, true); }
  if (uRigF > .5) p = os(aP.x + floor(x + .5), p);
  float bout = min(1., min(u, 1. - u) * aP.w / .006 + aR.w); float d = (uT[c] + m.w * uPart[c]) * bout * (.82 + .36 * aQ.w);
  vC = mix(uC[c], uC2[c], smoothstep(.15, .85, aR.z < 0. ? 1. - u : u)); vK = 1.;
  for (int j = 0; j < uNbPlan; j++) if (dot(uPlan[j].xyz, p) + uPlan[j].w > .0015) bout = 0.;
  vec4 v = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * v; float px = d * uPx / max(1e-4, -v.z); if (uT[c] <= 0. || bout <= .02) { gl_Position = vec4(2., 2., 2., 1.); px = 0.; } vK = clamp(px / 2.6, 0., 1.); gl_PointSize = max(px, min(2.6, px * 3.));
}`
const FS = /* glsl */ `
precision highp float; in vec3 vC; in float vK; out vec4 s;
void main() { vec2 q = gl_PointCoord * 2. - 1.; float r = dot(q, q); if (r > 1.) discard; float z = sqrt(1. - r), l = .72 + .34 * dot(vec3(q.x, -q.y, z), vec3(-.35, .55, .76)); s = vec4(mix(vC * l + pow(max(0., dot(vec3(q.x, -q.y, z), vec3(-.3, .5, .81))), 18.) * .35, vC, 1. - vK), 1.); }`
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as V3
export class Flux {
  classes: Classe[] = []; horloge = new Float32Array(MAX); debit = new Float32Array(MAX).fill(1); private taille = new Float32Array(MAX); private pts: THREE.Points | null = null; private mat: THREE.RawShaderMaterial; private tex: THREE.DataTexture | null = null; private ti = new Map<string, number>(); private os: THREE.DataTexture | null = null; private vide = new THREE.DataTexture(new Uint8Array(4), 1, 1, THREE.RGBAIntegerFormat, THREE.UnsignedByteType); nombre = 0; echelle = 1
  constructor(private m: Moteur, public t: Trajets | null) {
    this.vide.internalFormat = 'RGBA8UI'; this.vide.needsUpdate = true; const u = m.u; this.mat = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS, uniforms: { uVie: u.uVie, uTv: u.uTv, uCoeur: u.uCoeur, uSouffle: u.uSouffle, uBol: u.uBol, uPlan: u.uPlan, uNbPlan: u.uNbPlan, uOs: u.uOs, uPts: { value: null }, uPoids: { value: this.vide }, uRigF: { value: 0 }, uPx: { value: 1000 }, uH: { value: this.horloge }, uT: { value: this.taille }, uPart: { value: new Float32Array(MAX) }, uC: { value: Array.from({ length: MAX }, () => new THREE.Vector3()) }, uC2: { value: Array.from({ length: MAX }, () => new THREE.Vector3()) } } })
  }
  /** Définit les classes (couleur, taille, vitesse) et répartit les particules sur les trajets. */
  charger(classes: Classe[], lots: Lot[]) {
    this.vider(); this.classes = classes; this.ti = new Map(classes.map((c, i) => [c.nom, i])); const A: number[] = [], extra: number[] = [], base = this.t?.total ?? 0; let graine = 7; const al = () => ((graine = (graine * 16807) % 2147483647) / 2147483647)
    const semer = (o: number, n: number, lon: number, sens: number, c: number, cl: Classe, r: number) => {
      const voies = cl.voies ?? (r > 0.006 ? 3 : r > 0.003 ? 2 : 1), N = Math.max(1, Math.round(lon * cl.densite * voies)), d = al(), v = cl.vitesse * (0.45 + 0.55 * Math.min(1.2, Math.sqrt(r / 0.006)))
      for (let i = 0; i < N; i++) A.push(o, n, (i + d + (al() - 0.5) * 0.5) / N, Math.max(lon, 0.004), c, al() * 6.283, voies > 1 ? 0.25 + 0.4 * al() : 0.12 * al(), al(), v, cl.bits ?? 3, sens, lon < 0.02 ? 0.5 : 0)
    }
    for (const l of lots) { const c = this.ti.get(l.classe); if (c === undefined) continue; const cl = classes[c]
      for (const s of l.segs ?? []) semer(s.o, s.n, s.lon, s.sens, c, cl, this.t!.rayon(s.o + (s.n >> 1)))
      for (const x of l.lignes ?? []) { const o = base + extra.length / 4; let lon = 0; x.p.forEach((p, i) => { extra.push(p[0], p[1], p[2], Array.isArray(x.r) ? x.r[i] : (x.r ?? 0.002)); if (i) lon += Math.hypot(p[0] - x.p[i - 1][0], p[1] - x.p[i - 1][1], p[2] - x.p[i - 1][2]) }); if (x.p.length > 1) semer(o, x.p.length, lon, x.sens ?? 1, c, cl, Array.isArray(x.r) ? x.r[x.p.length >> 1] : (x.r ?? 0.002)) } }
    const n = base + extra.length / 4, h = Math.max(1, Math.ceil(n / L)), D = new Float32Array(L * h * 4); if (this.t) D.set(this.t.pts); D.set(extra, base * 4); this.tex = new THREE.DataTexture(D, L, h, THREE.RGBAFormat, THREE.FloatType); this.tex.internalFormat = 'RGBA32F'; this.tex.needsUpdate = true; this.mat.uniforms.uPts.value = this.tex
    const F = new Float32Array(A), b = new THREE.InterleavedBuffer(F, 12), g = new THREE.BufferGeometry(); g.setAttribute('aP', new THREE.InterleavedBufferAttribute(b, 4, 0)); g.setAttribute('aQ', new THREE.InterleavedBufferAttribute(b, 4, 4)); g.setAttribute('aR', new THREE.InterleavedBufferAttribute(b, 4, 8)); this.nombre = F.length / 12; g.setDrawRange(0, this.nombre)
    this.pts = new THREE.Points(g, this.mat); this.pts.frustumCulled = false; this.pts.renderOrder = 5; this.pts.matrixAutoUpdate = false; this.pts.onBeforeRender = () => { const c = this.m.camera; this.mat.uniforms.uPx.value = (c.h * this.m.renderer.getPixelRatio()) / (2 * Math.tan(((c.cam as THREE.PerspectiveCamera).fov * Math.PI) / 360)); this.mat.uniformsNeedUpdate = true }
    this.m.scene.add(this.pts); this.debit.fill(1); this.majClasses()
  }
  majClasses() { this.classes.forEach((c, i) => { this.taille[i] = c.actif === false ? 0 : c.taille * this.echelle; (this.mat.uniforms.uPart.value as Float32Array)[i] = (c.part ?? 0.35) * this.echelle; (this.mat.uniforms.uC.value as THREE.Vector3[])[i].set(...rgb(c.col)); (this.mat.uniforms.uC2.value as THREE.Vector3[])[i].set(...rgb(c.col2 ?? c.col)) }); this.m.demander() }
  regler(nom: string, o: Partial<Classe>) { const c = this.classes[this.ti.get(nom) ?? -1]; if (c) { Object.assign(c, o); this.majClasses() } }
  /** Multiplicateur de débit d'une classe : 0 arrête, négatif inverse (expiration). */
  debiter(nom: string, x: number) { const i = this.ti.get(nom); if (i !== undefined) this.debit[i] = x }
  /** Avance les horloges de dt secondes ; elles bouclent assez loin pour garder toute leur précision. */
  avancer(dt: number) { for (let i = 0; i < this.classes.length; i++) this.horloge[i] += dt * this.debit[i]; this.m.demander() }
  poser(nom: string, x: number) { const i = this.ti.get(nom); if (i !== undefined) this.horloge[i] = x }
  /** Suit le squelette articulé : les trajets se plient avec le corps. */
  suivreRig(oui: boolean) { if (oui && this.t?.poids && !this.os) { const h = Math.ceil(this.t.total / L), D = new Uint8Array(L * 2 * h * 4); D.set(this.t.poids); this.os = new THREE.DataTexture(D, L * 2, h, THREE.RGBAIntegerFormat, THREE.UnsignedByteType); this.os.internalFormat = 'RGBA8UI'; this.os.needsUpdate = true; this.mat.uniforms.uPoids.value = this.os } this.mat.uniforms.uRigF.value = oui && this.os ? 1 : 0; this.m.demander() }
  visible(v: boolean) { if (this.pts) this.pts.visible = v; this.m.demander() }
  vider() { if (this.pts) { this.m.scene.remove(this.pts); this.pts.geometry.dispose(); this.pts = null } this.tex?.dispose(); this.tex = null; this.nombre = 0; this.classes = [] }
  fermer() { this.vider(); this.mat.dispose(); this.os?.dispose(); this.vide.dispose(); this.m.demander() }
}
