/** Formes des schémas en 3D (alvéole, néphron, synapse…) : même lumière que le corps, objets instanciés pour les molécules. */
import * as THREE from 'three'
import type { V3 } from '@/data/atlas'
import type { Moteur } from '../renderer/moteur'
import type { Atelier } from './atelier'
const VS = 'uniform mat4 modelMatrix, viewMatrix, projectionMatrix; in vec3 position, normal;\n#ifdef USE_INSTANCING\nin mat4 instanceMatrix; in vec3 aCol; out vec3 vC;\n#endif\nout vec3 vP, vN; void main(){ mat4 M = modelMatrix;\n#ifdef USE_INSTANCING\nM = M * instanceMatrix; vC = aCol;\n#endif\nvec4 w = M * vec4(position, 1.); vP = w.xyz; vN = mat3(M) * normal; gl_Position = projectionMatrix * viewMatrix * w; }'
const FS = 'precision highp float; in vec3 vP, vN;\n#ifdef USE_INSTANCING\nin vec3 vC;\n#endif\nuniform vec3 uCol, uLum, uHaut, cameraPosition; uniform float uO, uBrille; out vec4 s; void main(){ vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if (dot(n, v) < 0.) n = -n; vec3 c = uCol;\n#ifdef USE_INSTANCING\nc = vC;\n#endif\nfloat k = max(dot(n, uLum), 0.), h = .5 + .5 * dot(n, uHaut), sp = pow(max(dot(n, normalize(uLum + v)), 0.), 40.) * uBrille, f = pow(1. - max(dot(n, v), 0.), 2.5); s = vec4(c * (.5 + .2 * h + .4 * k) + sp, uO < .99 ? min(1., uO * (1. + 2.6 * f)) : 1.); }'
export const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as V3
export function matiere(m: Moteur, col: string, o = 1, brille = 0.16, inst = false) { return new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS, defines: inst ? { USE_INSTANCING: 1 } : {}, side: THREE.DoubleSide, transparent: o < 0.99, depthWrite: o >= 0.6, uniforms: { uCol: { value: new THREE.Vector3(...rgb(col)) }, uLum: m.u.uLum, uHaut: m.u.uHaut, uO: { value: o }, uBrille: { value: brille } } }) }
const v3 = (p: V3) => new THREE.Vector3(p[0], p[1], p[2])
export interface Forme { obj: THREE.Mesh; mat: THREE.RawShaderMaterial; couleur(h: string): void; opacite(o: number): void }
export class Schema {
  constructor(public a: Atelier) {}
  forme(g: THREE.BufferGeometry, col: string, o = 1, brille = 0.16): Forme { const mat = matiere(this.a.m, col, o, brille), obj = new THREE.Mesh(g, mat); obj.frustumCulled = false; obj.renderOrder = o < 0.99 ? 500 : 0; this.a.ajouter(obj); return { obj, mat, couleur: (h) => mat.uniforms.uCol.value.set(...rgb(h)), opacite: (x) => { mat.uniforms.uO.value = x; mat.transparent = x < 0.99; mat.depthWrite = x >= 0.6; obj.renderOrder = x < 0.99 ? 500 : 0 } } }
  tube(pts: V3[], r: number | ((t: number) => number), col: string, o = 1, ferme = false, n = 0) {
    const c = new THREE.CatmullRomCurve3(pts.map(v3), ferme, 'centripetal'), N = n || Math.min(600, Math.max(24, pts.length * 14)), K = 32, F = c.computeFrenetFrames(N, ferme), P: number[] = [], I: number[] = []; for (let i = 0; i <= N; i++) { const t = i / N, p = c.getPointAt(t), R = typeof r === 'number' ? r : r(t); for (let k = 0; k <= K; k++) { const a = (k / K) * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), u = F.normals[i], w = F.binormals[i]; P.push(p.x + (u.x * x + w.x * y) * R, p.y + (u.y * x + w.y * y) * R, p.z + (u.z * x + w.z * y) * R) } }
    for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) { const a = i * (K + 1) + k, b = a + K + 1; I.push(a, b, a + 1, b, b + 1, a + 1) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return this.forme(g, col, o)
  }
  sphere(p: V3, r: number, col: string, o = 1, e: V3 = [1, 1, 1]) { const f = this.forme(new THREE.SphereGeometry(r, 40, 28), col, o); f.obj.position.set(...p); f.obj.scale.set(...e); return f }
  boite(p: V3, t: V3, col: string, o = 1) { const f = this.forme(new THREE.BoxGeometry(...t), col, o); f.obj.position.set(...p); return f }
  revolution(profil: [number, number][], col: string, o = 1, seg = 56) { return this.forme(new THREE.LatheGeometry(profil.map(([r, y]) => new THREE.Vector2(Math.max(1e-6, r), y)), seg), col, o) }
  /** Beaucoup de petites formes identiques, repositionnées à chaque image. */
  nuage(n: number, r: number, g: THREE.BufferGeometry = new THREE.SphereGeometry(1, 14, 10)) {
    const mat = matiere(this.a.m, '#ffffff', 1, 0.25, true), im = new THREE.InstancedMesh(g, mat, n), C = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); g.setAttribute('aCol', C); im.frustumCulled = false; this.a.ajouter(im); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), t = new THREE.Vector3()
    return { im, n, poser(i: number, p: V3, e: number | V3 = 1, rot?: THREE.Quaternion) { t.set(...p); if (typeof e === 'number') s.setScalar(r * e); else s.set(r * e[0], r * e[1], r * e[2]); im.setMatrixAt(i, M.compose(t, rot ?? q, s)) }, teinter(i: number, h: string) { C.setXYZ(i, ...rgb(h)); C.needsUpdate = true }, fini() { im.instanceMatrix.needsUpdate = true } }
  }
}
/** Suite pseudo-aléatoire reproductible. */
export const hasard = (g = 1) => { let x = g * 48271 + 11; return () => (x = (x * 16807) % 2147483647) / 2147483647 }
