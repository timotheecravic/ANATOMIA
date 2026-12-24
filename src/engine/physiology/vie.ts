/** Déformations du corps vivant : battement du cœur, respiration, ondes des organes creux, changement de taille.
 *  Le même champ est écrit en GLSL (affichage) et en TypeScript (étiquettes, caméra, particules suivies). */
import type { V3 } from '@/data/atlas'
import type { Moteur } from '../renderer/moteur'
export const COEUR = 1, SOUFFLE = 2, ONDE = 4, ECHELLE = 8, VENTRE = 16
/** Repère du cœur dans le modèle : centre du plan des valves, axe base → pointe, longueur. */
export const BASE_COEUR: V3 = [0.0274, 1.296, 0.0146], AXE_COEUR: V3 = [0.52144, -0.58493, 0.62126], LON_COEUR = 0.0804
const OD: V3 = [-0.017, 1.298, 0.021], OG: V3 = [0.02, 1.308, -0.004], MILIEU: V3 = [0.035, 1.28, 0.03]
const f = (x: number) => (Number.isInteger(x) ? `${x}.` : String(x)), v3 = (v: V3) => `vec3(${v.map(f).join(',')})`
export const GLSL_VIE = /* glsl */ `
uniform float uVie, uTv; uniform vec4 uCoeur, uSouffle, uBol;
vec3 battre(vec3 p) {
  float m = 1. - smoothstep(.085, .13, distance(p, ${v3(MILIEU)})); if (m <= 0.) return p;
  vec3 v = p - ${v3(BASE_COEUR)}; float x = dot(v, ${v3(AXE_COEUR)}), h = x / ${LON_COEUR}; vec3 rv = v - ${v3(AXE_COEUR)} * x; float r = max(length(rv), 1e-5), k = uCoeur.x * m;
  float g = r < .022 ? r * .27 : r < .032 ? mix(.00594, .0035, (r - .022) / .01) : mix(.0035, .0085, min(1., (r - .032) / .016));
  rv *= 1. - g * k * smoothstep(-.05, .35, h) / r;
  float a = .16 * k * (h - .45) * smoothstep(-.2, .2, h); rv = rv * cos(a) + cross(${v3(AXE_COEUR)}, rv) * sin(a);
  x += .012 * k * (h > 0. ? max(0., 1. - h) : 1. - smoothstep(0., .9, -h));
  p = ${v3(BASE_COEUR)} + ${v3(AXE_COEUR)} * x + rv;
  float s = uCoeur.y * m * .17 * (1. - smoothstep(-.1, .25, h)); vec3 d = p - ${v3(OD)}, e = p - ${v3(OG)};
  return p - d * s * exp(-dot(d, d) / .001) - e * s * exp(-dot(e, e) / .0009);
}
vec3 souffler(vec3 p, bool tout) {
  if (tout) { float c = 1. - smoothstep(.35, 1.05, length(vec2(p.x / .125, (p.z - .02) / .1))); p.y -= uSouffle.x * c * (1. - smoothstep(1.19, 1.42, p.y)) * smoothstep(.86, 1.1, p.y); }
  float y = (p.y - 1.05) / .1; p.z += uSouffle.y * smoothstep(0., .1, p.z) * exp(-y * y) * (1. - smoothstep(.1, .15, abs(p.x))); return p;
}
`
/** Effets d'une structure : bits, puis trois paramètres (onde : amplitude, longueur, vitesse ; échelle : x, y, z). */
export const GLSL_VIVRE = /* glsl */ `
void vivre(inout vec3 p, vec3 n, vec4 d, vec3 piv, float arc) {
  int b = int(d.x + .5); if (b == 0) return;
  if ((b & ${ECHELLE}) != 0) p = piv + (p - piv) * d.yzw;
  else if ((b & ${ONDE}) != 0) { float w = sin(6.28318 * (arc / d.z - uTv * d.w)), q = (arc - uBol.x) / uBol.y; p += n * (d.y * (w > 0. ? w * .5 : w) + uBol.z * exp(-q * q) - uBol.w * exp(-(q + 1.7) * (q + 1.7) * 1.3)); }
  if ((b & ${COEUR}) != 0) p = battre(p);
  if ((b & ${SOUFFLE + VENTRE}) != 0) p = souffler(p, (b & ${SOUFFLE}) != 0);
}
`
const lis = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const BITS: Record<string, number> = { coeur: 3, arteres: 3, veines: 3, respiratoire: 2, digestif: 2, lymphatique: 2, endocrinien: 2, urinaire: 2, muscles: 16, fascias: 16, peau: 16, tendons: 16 }
export class Vie {
  k = 0; a = 0; souffle = 0; ventre = 0; temps = 0; bol: [number, number, number, number] = [-9, 0.03, 0, 0]; bits: Uint8Array; private special = new Set<number>()
  constructor(public m: Moteur) { this.bits = new Uint8Array(m.atlas.structures.length); const dia = new Set(m.atlas.structures.filter((s) => s.c >= 0 && m.atlas.concepts[s.c].id === 'diaphragm' && m.atlas.systemes[s.sys].id === 'muscles').map((s) => s.sid)); for (const s of m.atlas.structures) { this.bits[s.sid] = dia.has(s.sid) ? 2 : (BITS[m.atlas.systemes[s.sys].id] ?? 0); m.etat.vivre(s.sid, this.bits[s.sid], 1, 1, 1) } m.etat.sale(); m.u.uVie.value = 1; this.ecrire() }
  /** Change la taille d'une structure autour de son centre (pupille, vessie, cristallin). */
  echelle(sid: number, x: number, y = x, z = x) { this.special.add(sid); this.m.etat.vivre(sid, (this.bits[sid] & ~ONDE) | ECHELLE, x, y, z); this.m.etat.sale() }
  /** Onde le long d'un organe creux : amplitude en mètres, longueur d'onde en mètres, vitesse en cycles par seconde. */
  onde(sid: number, amplitude: number, longueur: number, vitesse: number) { this.special.add(sid); this.m.etat.vivre(sid, (this.bits[sid] & ~ECHELLE) | ONDE, amplitude, longueur, vitesse); this.m.etat.sale() }
  normal(sid: number) { this.special.delete(sid); this.m.etat.vivre(sid, this.bits[sid], 1, 1, 1); this.m.etat.sale() }
  /** Battement : contraction des ventricules (0 à 1) et des oreillettes (0 à 1). */
  coeur(k: number, a: number) { this.k = k; this.a = a; this.ecrire() }
  /** Respiration : 0 = expiration calme, 1 = inspiration profonde. */
  respirer(x: number) { this.souffle = 0.032 * x; this.ventre = 0.012 * x; this.ecrire() }
  ecrire() { const u = this.m.u; u.uCoeur.value.set(this.k, this.a, 0, 0); u.uSouffle.value.set(this.souffle, this.ventre, 0, 0); u.uBol.value.set(...this.bol); u.uTv.value = this.temps; this.m.demander() }
  battre(p: V3): V3 {
    const B = BASE_COEUR, A = AXE_COEUR, m = 1 - lis(0.085, 0.13, Math.hypot(p[0] - MILIEU[0], p[1] - MILIEU[1], p[2] - MILIEU[2])); if (m <= 0) return p
    const v = [p[0] - B[0], p[1] - B[1], p[2] - B[2]]; let x = v[0] * A[0] + v[1] * A[1] + v[2] * A[2]; const h = x / LON_COEUR; let q = v.map((c, i) => c - A[i] * x) as V3; const r = Math.max(1e-5, Math.hypot(...q)), k = this.k * m
    const g = r < 0.022 ? r * 0.27 : r < 0.032 ? 0.00594 + ((0.0035 - 0.00594) * (r - 0.022)) / 0.01 : 0.0035 + 0.005 * Math.min(1, (r - 0.032) / 0.016), e = 1 - (g * k * lis(-0.05, 0.35, h)) / r; q = q.map((c) => c * e) as V3
    const a = 0.16 * k * (h - 0.45) * lis(-0.2, 0.2, h), c = Math.cos(a), s = Math.sin(a); q = [q[0] * c + (A[1] * q[2] - A[2] * q[1]) * s, q[1] * c + (A[2] * q[0] - A[0] * q[2]) * s, q[2] * c + (A[0] * q[1] - A[1] * q[0]) * s]
    x += 0.012 * k * (h > 0 ? Math.max(0, 1 - h) : 1 - lis(0, 0.9, -h)); const o = [0, 1, 2].map((i) => B[i] + A[i] * x + q[i]) as V3, w = this.a * m * 0.17 * (1 - lis(-0.1, 0.25, h)), d = o.map((c, i) => c - OD[i]), n = o.map((c, i) => c - OG[i]), wd = w * Math.exp(-(d[0] ** 2 + d[1] ** 2 + d[2] ** 2) / 0.001), wn = w * Math.exp(-(n[0] ** 2 + n[1] ** 2 + n[2] ** 2) / 0.0009)
    return o.map((c, i) => c - d[i] * wd - n[i] * wn) as V3
  }
  souffler(p: V3, tout = true): V3 { let [x, y, z] = p; if (tout) y -= this.souffle * (1 - lis(0.35, 1.05, Math.hypot(x / 0.125, (z - 0.02) / 0.1))) * (1 - lis(1.19, 1.42, y)) * lis(0.86, 1.1, y); const t = (y - 1.05) / 0.1; z += this.ventre * lis(0, 0.1, z) * Math.exp(-t * t) * (1 - lis(0.1, 0.15, Math.abs(x))); return [x, y, z] }
  point(bits: number, p: V3): V3 { if (bits & COEUR) p = this.battre(p); if (bits & (SOUFFLE | VENTRE)) p = this.souffler(p, !!(bits & SOUFFLE)); return p }
  /** Position au repos d'un point affiché (la déformation est petite : trois corrections suffisent). */
  inverse(bits: number, p: V3): V3 { let q = p; for (let i = 0; i < 4; i++) { const r = this.point(bits, q); q = [q[0] + p[0] - r[0], q[1] + p[1] - r[1], q[2] + p[2] - r[2]] } return q }
  fermer() { this.k = this.a = this.souffle = this.ventre = 0; this.bol = [-9, 0.03, 0, 0]; this.ecrire(); for (const s of this.special) this.m.etat.vivre(s, 0, 1, 1, 1); for (let i = 0; i < this.bits.length; i++) this.m.etat.vivre(i, 0, 1, 1, 1); this.m.etat.sale(); this.m.u.uVie.value = 0; this.m.demander() }
}
/** Phases du cycle cardiaque, en fraction de cycle. */
export const CYCLE = { auriculaire: [0, 0.125], isoContraction: [0.125, 0.19], ejection: [0.19, 0.5], isoRelaxation: [0.5, 0.6], remplissage: [0.6, 1] } as const
const pl = (x: number, l: [number, number][]) => { for (let i = 1; i < l.length; i++) if (x <= l[i][0]) { const [a, p] = l[i - 1], [b, q] = l[i], t = lis(a, b, x); return p + (q - p) * t } return l[l.length - 1][1] }
/** État mécanique du cœur à un instant du cycle : contraction, valves, débits relatifs. */
export function cycle(u: number) {
  u = ((u % 1) + 1) % 1; const k = pl(u, [[0, 0.2], [0.125, 0], [0.19, 0], [0.34, 0.72], [0.5, 1], [0.6, 1], [0.76, 0.3], [1, 0.2]]), a = pl(u, [[0, 0], [0.075, 1], [0.13, 0.9], [0.28, 0], [1, 0]])
  const d = 0.004, kv = (pl(((u + d) % 1), [[0, 0.2], [0.125, 0], [0.19, 0], [0.34, 0.72], [0.5, 1], [0.6, 1], [0.76, 0.3], [1, 0.2]]) - k) / d
  const av = u < 0.12 || u > 0.6 ? Math.min(1, u > 0.6 ? (u - 0.6) / 0.05 : 1, u < 0.12 ? (0.14 - u) / 0.05 : 1) : 0, sl = Math.min(1, Math.max(0, (u - 0.185) / 0.04)) * Math.min(1, Math.max(0, (0.52 - u) / 0.04))
  return { k, a, av, sl, volume: Math.round(120 - 70 * k), ejection: Math.max(0, kv) / 5, remplissage: Math.max(0, -kv) / 5, phase: u < 0.125 ? 0 : u < 0.19 ? 1 : u < 0.5 ? 2 : u < 0.6 ? 3 : 4 }
}
/** Avance du cycle selon la fréquence : quand le cœur accélère, la diastole raccourcit plus que la systole. */
export function pasCycle(u: number, dt: number, freq: number) { const T = 60 / freq, A = 0.48 * (T / 0.8) ** 0.7; let r = dt; while (r > 1e-9) { const syst = u < 0.6, v = syst ? 0.6 / A : 0.4 / Math.max(0.03, T - A), fin = (syst ? 0.6 : 1) - u, n = fin / v; if (n > r) { u += v * r; r = 0 } else { u = syst ? 0.6 : 0; r -= n } } return u }
