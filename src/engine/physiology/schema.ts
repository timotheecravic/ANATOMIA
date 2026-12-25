/** Formes des schémas en 3D (alvéole, néphron, synapse…) : même lumière que le corps, objets instanciés pour les molécules. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Moteur } from '../renderer/moteur'
import type { Atelier } from './atelier'
const VS = 'uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal;\n#ifdef USE_INSTANCING\nin mat4 instanceMatrix;\n#endif\n#ifdef COULEUR\nin vec3 aCol; out vec3 vC;\n#endif\nout vec3 vP, vN; void main(){ mat4 M = modelMatrix;\n#ifdef USE_INSTANCING\nM = M * instanceMatrix;\n#endif\n#ifdef COULEUR\nvC = aCol;\n#endif\nvec4 w = M * vec4(position, 1.); vP = w.xyz; vN = mat3(M) * normal; gl_Position = projectionMatrix * viewMatrix * w; }'
const FS = 'precision highp float; in vec3 vP, vN;\n#ifdef COULEUR\nin vec3 vC;\n#endif\nuniform vec3 uCol, uLum, uHaut, cameraPosition; uniform float uO, uBrille; out vec4 s; void main(){ vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.) n = -n; vec3 c = uCol;\n#ifdef COULEUR\nc = vC;\n#endif\nfloat k = max(dot(n, uLum), 0.), h = .5 + .5 * dot(n, uHaut), sp = pow(max(dot(n, normalize(uLum + v)), 0.), 40.) * uBrille, f = pow(1. - max(dot(n, v), 0.), 2.5); s = vec4(c * (.5 + .2 * h + .4 * k) + sp, uO < .99 ? min(1., uO * (1. + 2.6 * f)) : 1.); }'
export const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as V3
export function matiere(m: Moteur, col: string, o = 1, brille = 0.16, inst: boolean | 'sommets' = false) { return new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS, defines: inst === 'sommets' ? { COULEUR: 1 } : inst ? { USE_INSTANCING: 1, COULEUR: 1 } : {}, side: THREE.DoubleSide, transparent: o < 0.99, depthWrite: o >= 0.6, uniforms: { uCol: { value: new THREE.Vector3(...rgb(col)) }, uLum: m.u.uLum, uHaut: m.u.uHaut, uO: { value: o }, uBrille: { value: brille } } }) }
const v3 = (p: V3) => new THREE.Vector3(p[0], p[1], p[2])
export interface Forme { obj: THREE.Mesh; mat: THREE.RawShaderMaterial; couleur(h: string): void; opacite(o: number): void }
export class Schema {
  constructor(public a: Atelier, /** groupe d'une vue que l'on peut masquer d'un coup */ public g?: THREE.Group) {}
  private mettre(o: THREE.Object3D) { if (this.g) this.g.add(o); else this.a.ajouter(o) }
  forme(g: THREE.BufferGeometry, col: string, o = 1, brille = 0.16): Forme { const mat = matiere(this.a.m, col, o, brille), obj = new THREE.Mesh(g, mat); obj.frustumCulled = false; obj.renderOrder = o < 0.99 ? 500 : 0; this.mettre(obj); return { obj, mat, couleur: (h) => mat.uniforms.uCol.value.set(...rgb(h)), opacite: (x) => { mat.uniforms.uO.value = x; mat.transparent = x < 0.99; mat.depthWrite = x >= 0.6; obj.renderOrder = x < 0.99 ? 500 : 0 } } }
  tube(pts: V3[], r: number | ((t: number) => number), col: string, o = 1, ferme = false, n = 0) {
    const c = new THREE.CatmullRomCurve3(pts.map(v3), ferme, 'centripetal'), N = n || Math.min(600, Math.max(24, pts.length * 14)), K = 32, F = c.computeFrenetFrames(N, ferme), P: number[] = [], I: number[] = []; for (let i = 0; i <= N; i++) { const t = i / N, p = c.getPointAt(t), R = typeof r === 'number' ? r : r(t); for (let k = 0; k <= K; k++) { const a = (k / K) * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), u = F.normals[i], w = F.binormals[i]; P.push(p.x + (u.x * x + w.x * y) * R, p.y + (u.y * x + w.y * y) * R, p.z + (u.z * x + w.z * y) * R) } }
    for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) { const a = i * (K + 1) + k, b = a + K + 1; I.push(a, b, a + 1, b, b + 1, a + 1) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return this.forme(g, col, o)
  }
  sphere(p: V3, r: number, col: string, o = 1, e: V3 = [1, 1, 1]) { const f = this.forme(new THREE.SphereGeometry(r, 40, 28), col, o); f.obj.position.set(...p); f.obj.scale.set(...e); return f }
  boite(p: V3, t: V3, col: string, o = 1) { const f = this.forme(new THREE.BoxGeometry(...t), col, o); f.obj.position.set(...p); return f }
  revolution(profil: [number, number][], col: string, o = 1, seg = 56) { return this.forme(new THREE.LatheGeometry(profil.map(([r, y]) => new THREE.Vector2(Math.max(1e-6, r), y)), seg), col, o) }
  /** Surface souple redessinée à chaque image : paroi, membrane, couche de tissu. */
  nappe(nu: number, nv: number, col = '#ffffff', o = 1) { const n = new Nappe(this.a.m, nu, nv, col, o); this.mettre(n.obj); return n }
  /** Câbles souples redessinés à chaque image : fibres, axones, petits vaisseaux. */
  cables(n: number, seg: number, K = 9, o = 1) { const c = new Cables(this.a.m, n, seg, K, o); this.mettre(c.obj); return c }
  /** Beaucoup de petites formes identiques, repositionnées à chaque image. */
  nuage(n: number, r: number, g: THREE.BufferGeometry = new THREE.SphereGeometry(1, 14, 10), o = 1) {
    const mat = matiere(this.a.m, '#ffffff', o, 0.25, true), im = new THREE.InstancedMesh(g, mat, n), C = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); g.setAttribute('aCol', C); im.frustumCulled = false; this.mettre(im); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), t = new THREE.Vector3()
    return { im, n, poser(i: number, p: V3, e: number | V3 = 1, rot?: THREE.Quaternion) { t.set(...p); if (typeof e === 'number') s.setScalar(r * e); else s.set(r * e[0], r * e[1], r * e[2]); im.setMatrixAt(i, M.compose(t, rot ?? q, s)) }, teinter(i: number, h: string) { C.setXYZ(i, ...rgb(h)); C.needsUpdate = true }, fini() { im.instanceMatrix.needsUpdate = true } }
  }
}
/** Grille de points dont la place et la couleur dépendent de (u, v), entre 0 et 1. */
export class Nappe {
  obj: THREE.Mesh; mat; private p: Float32Array; private c: Float32Array; private co = new Map<string, V3>()
  constructor(m: Moteur, private nu: number, private nv: number, private col: string, o: number) { const v = (nu + 1) * (nv + 1), I: number[] = []; this.p = new Float32Array(v * 3); this.c = new Float32Array(v * 3).fill(1); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; I.push(a, b, a + 1, b, b + 1, a + 1) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('aCol', new THREE.BufferAttribute(this.c, 3)); g.setIndex(I); this.mat = matiere(m, '#ffffff', o, 0.14, 'sommets'); this.obj = new THREE.Mesh(g, this.mat); this.obj.frustumCulled = false; if (o < 0.99) this.obj.renderOrder = 500 }
  poser(f: (u: number, v: number) => V3, col?: string | ((u: number, v: number) => string)) { const { nu, nv } = this, h0 = typeof col === 'string' ? col : this.col; let q = 0; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++, q += 3) { const u = i / nu, v = j / nv, p = f(u, v), h = typeof col === 'function' ? col(u, v) : h0; let C = this.co.get(h); if (!C) { if (this.co.size > 600) this.co.clear(); this.co.set(h, (C = rgb(h))) } this.p[q] = p[0]; this.p[q + 1] = p[1]; this.p[q + 2] = p[2]; this.c[q] = C[0]; this.c[q + 1] = C[1]; this.c[q + 2] = C[2] } const g = this.obj.geometry; g.attributes.position.needsUpdate = g.attributes.aCol.needsUpdate = true; g.computeVertexNormals() }
  opacite(o: number) { this.mat.uniforms.uO.value = o; this.mat.transparent = o < 0.99; this.mat.depthWrite = o >= 0.6; this.obj.renderOrder = o < 0.99 ? 500 : 0; this.obj.visible = o > 0.004 }
}
/** Tubes lisses dont la forme, l'épaisseur et la couleur changent pendant l'animation, réunis en un seul objet. */
export class Cables {
  obj: THREE.Mesh; mat; private p: Float32Array; private no: Float32Array; private c: Float32Array; private co = new Map<string, V3>(); private cs: number[] = []; private sn: number[] = []
  constructor(m: Moteur, public n: number, public seg: number, private K: number, o: number) {
    const v = n * (seg + 1) * K, I: number[] = []; this.p = new Float32Array(v * 3); this.no = new Float32Array(v * 3); this.c = new Float32Array(v * 3).fill(1); for (let k = 0; k < K; k++) { this.cs.push(Math.cos((k / K) * Math.PI * 2)); this.sn.push(Math.sin((k / K) * Math.PI * 2)) }
    for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) for (let k = 0; k < K; k++) { const a = (i * (seg + 1) + j) * K, b = a + K, k2 = (k + 1) % K; I.push(a + k, b + k, a + k2, b + k, b + k2, a + k2) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.no, 3)); g.setAttribute('aCol', new THREE.BufferAttribute(this.c, 3)); g.setIndex(I); this.mat = matiere(m, '#ffffff', o, 0.2, 'sommets'); this.obj = new THREE.Mesh(g, this.mat); this.obj.frustumCulled = false; if (o < 0.99) this.obj.renderOrder = 500
  }
  /** pts : seg + 1 points ; r et col : valeur unique ou fonction de la position (0 à 1). Rayon nul : câble absent. */
  poser(i: number, pts: V3[], r: number | ((t: number) => number), col: string | ((t: number) => string)) {
    const { seg, K } = this; let ex = 0, ey = 0, ez = 1, q = (i * (seg + 1)) * K * 3
    for (let j = 0; j <= seg; j++) { const p = pts[j], a = pts[Math.max(0, j - 1)], b = pts[Math.min(seg, j + 1)], t = j / seg; let x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2]; const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l; let d = ex * x + ey * y + ez * z; if (Math.abs(d) > 0.97 && !j) { ex = 0; ey = 1; ez = 0; d = y } ex -= d * x; ey -= d * y; ez -= d * z; const m = Math.hypot(ex, ey, ez) || 1; ex /= m; ey /= m; ez /= m
      const fx = y * ez - z * ey, fy = z * ex - x * ez, fz = x * ey - y * ex, R = typeof r === 'number' ? r : r(t), h = typeof col === 'string' ? col : col(t); let C = this.co.get(h); if (!C) { if (this.co.size > 600) this.co.clear(); this.co.set(h, (C = rgb(h))) }
      for (let k = 0; k < K; k++, q += 3) { const u = this.cs[k], w = this.sn[k], nx = ex * u + fx * w, ny = ey * u + fy * w, nz = ez * u + fz * w; this.p[q] = p[0] + nx * R; this.p[q + 1] = p[1] + ny * R; this.p[q + 2] = p[2] + nz * R; this.no[q] = nx; this.no[q + 1] = ny; this.no[q + 2] = nz; this.c[q] = C[0]; this.c[q + 1] = C[1]; this.c[q + 2] = C[2] } }
  }
  cacher(i: number) { this.p.fill(0, i * (this.seg + 1) * this.K * 3, (i + 1) * (this.seg + 1) * this.K * 3) }
  opacite(o: number) { this.mat.uniforms.uO.value = o; this.mat.transparent = o < 0.99; this.mat.depthWrite = o >= 0.6; this.obj.renderOrder = o < 0.99 ? 500 : 0; this.obj.visible = o > 0.004 }
  fini() { const a = this.obj.geometry.attributes; a.position.needsUpdate = a.normal.needsUpdate = a.aCol.needsUpdate = true }
}
/** Suite pseudo-aléatoire reproductible. */
export const hasard = (g = 1) => { let x = g * 48271 + 11; return () => (x = (x * 16807) % 2147483647) / 2147483647 }
