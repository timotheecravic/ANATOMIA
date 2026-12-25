/** Gestes de secours : mains du secouriste tirées de la peau du modèle, sol, repères liés à une pièce qui bouge. */
import * as THREE from 'three'
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { V3 } from '@/data/atlas'
import type { Atelier } from '@/engine/physiology/atelier'
import type { Schema } from '@/engine/physiology/schema'
import type { Corps } from './base'
const vec = (p: V3) => new THREE.Vector3(...p)
/** Morceaux de peau du modèle réunis en une seule surface lisse ; f déplace chaque point. */
export function peauDe(a: Atelier, ids: string[], f?: (v: THREE.Vector3) => THREE.Vector3): THREE.BufferGeometry {
  const L = ids.flatMap((i) => a.sids(i)).map((s) => {
    const st = a.atlas.structures[s], b = a.m.blocs[st.bloc], M = b.maille!, pl = b.niveau === 2 ? st.h : st.l, k = M.echelle / 65535, d = M.decalage, P = new Float32Array(pl[3] * 3), v = new THREE.Vector3()
    for (let i = 0; i < pl[3]; i++) { const j = (pl[2] + i) * 4; v.set(M.pos[j] * k + d[0], M.pos[j + 1] * k + d[1], M.pos[j + 2] * k + d[2]); if (f) f(v); P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(Array.from(M.index.subarray(pl[0], pl[0] + pl[1]), (i) => i - pl[2])); return g
  })
  const g = mergeVertices(mergeGeometries(L)!, 4e-4); g.computeVertexNormals(); return g
}
const MAIN = ['palm', 'dorsum-of-hand', 'palmar-surfaces-of-digits-of-hand', 'dorsal-surfaces-of-digits-of-hand', 'perionyx', 'radial-foveola'], BRAS = ['anterior-region-of-forearm', 'posterior-region-of-forearm', 'lateral-border-of-forearm', 'medial-border-of-forearm', 'anterior-region-of-wrist', 'posterior-region-of-wrist', 'anterior-region-of-elbow', 'posterior-region-of-elbow', 'cubital-fossa', 'anterior-region-of-arm', 'posterior-region-of-arm', 'lateral-bicipital-groove', 'medial-bicipital-groove']
/** Main et avant-bras du secouriste : on donne le poignet, le sens des doigts, le sens de la paume et la direction du coude. */
export class MainSecours {
  g = new THREE.Group(); private B: THREE.Matrix4; private A: THREE.Matrix4; private F; private O; private P0: Float32Array; private N0: Float32Array; private w: Float32Array; private cle = ''
  constructor(S: Schema, cote: 'l' | 'r', poing = 0, col = '#E8B795') {
    const s = cote === 'l' ? 1 : -1, id = (l: string[]) => l.map((x) => `${x}-${cote}`), W = new THREE.Vector3(0.267 * s, 0.846, 0.024), d = new THREE.Vector3(0.02 * s, -0.139, 0.062).normalize(), e = new THREE.Vector3(-0.04 * s, 0.262, -0.062).normalize(), n = new THREE.Vector3(-0.1 * s, 0.35, 0.93), pd = n.clone().addScaledVector(d, -n.dot(d)).normalize(), pe = n.clone().addScaledVector(e, -n.dot(e)).normalize()
    // doigts repliés : la surface s'enroule autour de la ligne des articulations
    const S0 = 0.078, R = poing ? 0.021 / poing : 1, plie = (v: THREE.Vector3) => { v.sub(W); const a = v.dot(d), b = v.dot(pd); if (poing && a > S0) { const t = Math.min(4.2, (a - S0) / R), r = R - b, w = v.clone().addScaledVector(d, -a).addScaledVector(pd, -b); v.copy(w).addScaledVector(d, S0 + r * Math.sin(t)).addScaledVector(pd, R - r * Math.cos(t)) } return v.add(W) }
    const g = peauDe(S.a, id([...MAIN, ...BRAS]), plie), v = new THREE.Vector3(), po = g.attributes.position; this.P0 = (po.array as Float32Array).slice(); this.N0 = (g.attributes.normal.array as Float32Array).slice(); this.w = Float32Array.from({ length: po.count }, (_, i) => { const x = v.fromBufferAttribute(po, i).sub(W).dot(d), t = Math.min(1, Math.max(0, (x + 0.03) / 0.052)); return t * t * (3 - 2 * t) })
    this.F = S.forme(g, col, 1, 0.08); this.O = S.forme(peauDe(S.a, id(['nail-plate']), plie), '#F2CFBD', 1, 0.12); this.O.obj.matrixAutoUpdate = false; this.g.add(this.F.obj, this.O.obj)
    const base = (x: THREE.Vector3, y: THREE.Vector3) => new THREE.Matrix4().makeBasis(x, y, new THREE.Vector3().crossVectors(x, y)).transpose().multiply(new THREE.Matrix4().makeTranslation(-W.x, -W.y, -W.z)); this.B = base(d, pd); this.A = base(e.clone().negate(), pe); (S.g ?? S.a.m.aides).add(this.g); if (!S.g) S.a.garder({ dispose: () => S.a.m.aides.remove(this.g) })
  }
  poser(w: V3, doigts: V3, paume: V3, coude: V3, k = 1) {
    this.g.visible = k > 0.01; if (k <= 0.01) return; this.g.position.set(...w); this.g.scale.setScalar(k); const cle = [doigts, paume, coude].flat().map((x) => x.toFixed(3)).join(); if (cle === this.cle) return; this.cle = cle
    const d = vec(doigts).normalize(), n = vec(paume), p = n.addScaledVector(d, -n.dot(d)).normalize(), s = new THREE.Vector3().crossVectors(d, p), e = vec(coude).normalize().negate(), q = new THREE.Vector3().crossVectors(s, e).normalize(); e.addScaledVector(q, -e.dot(q)).normalize()
    const H = new THREE.Matrix4().makeBasis(d, p, s).multiply(this.B).elements, V = new THREE.Matrix4().makeBasis(e, q, new THREE.Vector3().crossVectors(e, q)).multiply(this.A).elements, { position: a, normal: b } = this.F.obj.geometry.attributes, P = a.array as Float32Array, N = b.array as Float32Array; this.O.obj.matrix.fromArray(H)
    // le poignet se plie en douceur : chaque point suit un peu la main, un peu l'avant-bras
    for (let i = 0, j = 0; i < this.w.length; i++, j += 3) { const w = this.w[i], v = 1 - w, x = this.P0[j], y = this.P0[j + 1], z = this.P0[j + 2], l = this.N0[j], m = this.N0[j + 1], o = this.N0[j + 2]; for (let c = 0; c < 3; c++) { const A = w * H[c] + v * V[c], B = w * H[c + 4] + v * V[c + 4], C = w * H[c + 8] + v * V[c + 8]; P[j + c] = A * x + B * y + C * z + w * H[c + 12] + v * V[c + 12]; N[j + c] = A * l + B * m + C * o } } a.needsUpdate = b.needsUpdate = true
  }
}
/** Transformation actuelle d'une pièce du corps : ce que l'on dessine au repos la suit partout. */
export function suitLa(c: Corps, id: string, M = new THREE.Matrix4()): THREE.Matrix4 { const o = c.pt(id, [0, 1, 0]), x = c.pt(id, [1, 1, 0]), y = c.pt(id, [0, 2, 0]), z = c.pt(id, [0, 1, 1]), v = (p: V3) => new THREE.Vector3(p[0] - o[0], p[1] - o[1], p[2] - o[2]); return M.makeBasis(v(x), v(y), v(z)).multiply(new THREE.Matrix4().makeTranslation(0, -1, 0)).premultiply(new THREE.Matrix4().makeTranslation(...o)) }
/** Groupe dessiné au repos qui suit une pièce du corps. */
export class Suiveur {
  g = new THREE.Group()
  constructor(private c: Corps, private id: string, ...o: THREE.Object3D[]) { this.g.matrixAutoUpdate = false; for (const x of o) this.g.add(x); c.g.add(this.g) }
  suivre() { suitLa(this.c, this.id, this.g.matrix); this.g.matrixWorldNeedsUpdate = true }
}
/** Tapis au sol sous un corps allongé. */
export function sol(S: Schema, c: V3, l: V3) { const g = new THREE.BoxGeometry(l[0], l[1], l[2], 1, 1, 1), f = S.forme(g, '#C5CEDA', 0.55, 0.02); f.obj.position.set(...c); return f }
/** Valves du cœur : placées à part par l'animation du cœur, elles ne suivent pas un corps couché. On les efface. */
export const VALVES = ['left-coronary-leaflet', 'right-coronary-leaflet', 'non-coronary-leaflet', 'left-semilunar-leaflet-of-pulmonary-valve', 'right-semilunar-leaflet-of-pulmonary-valve', 'anterior-semilunar-leaflet-of-pulmonary-valve', 'inferior-leaflet-of-right-atrioventricular-valve', 'septal-leaflet-of-right-atrioventricular-valve', 'superior-leaflet-of-right-atrioventricular-valve', 'posterior-leaflet-of-left-atrioventricular-valve', 'anterior-leaflet-of-left-atrioventricular-valve']
/** Zone intime effacée dans les vues du corps entier qui n'en parlent pas. */
export const PUDEUR: [string[], number] = [['urogenital-region', 'pubic-hairs'], 0]
/** Corps qui s'allonge sur le dos (k), puis se tourne sur le côté gauche (cote), en degrés pour le squelette. */
export function couche(k: number, cote = 0) { const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), (-Math.PI / 2) * k).premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), (-Math.PI / 2) * cote)), e = new THREE.Euler().setFromQuaternion(q, 'YXZ'), d = 180 / Math.PI; return { 'racine.tangage': e.x * d, 'racine.lacet': e.y * d, 'racine.roulis': e.z * d } }
/** Toute la peau, sans les poils ni les ongles, pour la teinter d'un bloc. */
export const toutePeau = (a: Atelier) => a.systeme('peau').map((s) => a.atlas.idDe(s)).filter((i) => !/hair|eyelash|nail|perionyx|urogenital/.test(i))
/** Short de sport : couvre le bassin quand le corps entier est montré debout. */
export function short(S: Schema, col = '#7D8CA6', o = 1) {
  const tour = (y0: number, y1: number, f: (y: number) => [number, number, number, number]) => { const n = S.nappe(60, 14, col, o); n.poser((u, v) => { const y = y0 + (y1 - y0) * v, [x, z, a, b] = f(y), t = u * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), k = 1 / (Math.abs(c) ** 2.5 + Math.abs(s) ** 2.5) ** 0.4; return [x + a * k * c, y, z + b * k * s] }, (_u, v) => (v > 0.93 || v < 0.05 ? '#66748C' : col)) }
  tour(0.79, 0.985, (y) => { const k = Math.min(1, Math.max(0, (y - 0.79) / 0.195)); return [0, -0.026 + 0.033 * k, 0.183 - 0.024 * k * k, 0.122 + 0.002 * k] }); for (const s of [1, -1]) tour(0.66, 0.835, (y) => { const k = (y - 0.66) / 0.175; return [s * (0.099 - 0.004 * k), -0.02, 0.093 + 0.002 * k, 0.107 + 0.008 * k] })
}
/** Cherche le point exact de la peau, vu de face, pour y poser une tache : position et orientation. */
export function sondePeau(a: Atelier, ids: string[] = toutePeau(a)) {
  const m = new THREE.Mesh(peauDe(a, ids), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), r = new THREE.Raycaster(); m.updateMatrixWorld()
  return (x: number, y: number, e = 0.0012): { p: V3; q: THREE.Quaternion } | null => { r.set(new THREE.Vector3(x, y, 0.6), new THREE.Vector3(0, 0, -1)); const h = r.intersectObject(m)[0]; if (!h) return null; const n = h.normal ?? h.face!.normal; if (n.z < 0) n.negate(); return { p: [h.point.x + n.x * e, h.point.y + n.y * e, h.point.z + n.z * e], q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n.clone().normalize()) } }
}
