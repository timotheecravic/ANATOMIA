/** Moteur de rendu d'ANATOMIA : Three.js sans surcouche, rendu à la demande. */
import * as THREE from 'three'
import { BASE, type Atlas, type V3 } from '@/data/atlas'
import { panne } from '@/services/reseau'
import { lireGLB } from '@/services/assets/glb'
import { Camera } from '../camera/camera'
import { FS, FS_MASQUE, FS_PICK, VS } from '../materials/shaders'
import { Pointage } from '../selection/pointage'
import { Bloc } from './bloc'
import { Etat, hexLin } from './etat'
export type Qualite = 'auto' | 'eco' | 'standard' | 'haute' | 'ultra'
const PROFIL: Record<Exclude<Qualite, 'auto'>, { px: number; tri: number; detail: number }> = { eco: { px: 1, tri: 0, detail: 0 }, standard: { px: 1.5, tri: 1.7e6, detail: 1 }, haute: { px: 2, tri: 3.4e6, detail: 1 }, ultra: { px: 2.5, tri: 9e6, detail: 1 } }
/** Ordre de l'intérieur vers l'extérieur, pour mélanger correctement les transparences. */
const RANG = ['snc', 'coeur', 'sens', 'squelette', 'articulations', 'attaches', 'endocrinien', 'urinaire', 'genital', 'digestif', 'respiratoire', 'lymphatique', 'cavites', 'arteres', 'nerfs', 'veines', 'tendons', 'muscles', 'fascias', 'graisse', 'peau']
export interface Visuel { dehors: Float32Array; dedans: Float32Array }
export interface Stats { ips: number; triangles: number; appels: number; image: number; px: number; blocs: number; detail: number }
type Evt = { charge: { en: number; total: number }; perte: boolean; image: void; erreur: string }
export class Moteur {
  renderer: THREE.WebGLRenderer; scene = new THREE.Scene(); camera: Camera; etat: Etat; blocs: Bloc[]; pointage: Pointage; aides = new THREE.Group(); classe: Uint8Array
  qualite: Qualite = 'auto'; mobile: boolean; u: Record<string, THREE.IUniform>; mats: Record<'opaque' | 'pre' | 'trans' | 'pick' | 'masque', THREE.RawShaderMaterial>
  tenue = false; pause = false; capture = false; private demande = true; private raf = 0; private ro: ResizeObserver; private px = 1; private lent = 0; private rapide = 0; private repos = 0; private durees: number[] = []; private dernier = 0; private mort = false
  private leger = new Map<string, Promise<void>>(); private enDetail = new Map<number, AbortController>(); private echecs = new Set<number>(); private sel = { mesh: [] as { b: Bloc; m: THREE.Mesh }[], rt: null as THREE.WebGLRenderTarget | null, scene: new THREE.Scene(), quad: null as THREE.Mesh | null, sids: new Set<number>(), sig: '' }
  private fond: THREE.Mesh; private ecoute = new Map<keyof Evt, Set<(x: any) => void>>(); surImage = new Set<(dt: number, now: number) => boolean | void>(); rigUrl: ((b: Bloc) => Promise<void>) | null = null; animation = false
  constructor(public canvas: HTMLCanvasElement, public atlas: Atlas, private hote: HTMLElement) {
    this.mobile = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 900
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false }); this.renderer.autoClear = false; this.renderer.info.autoReset = false; this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace
    if (!this.renderer.getContext().getExtension('EXT_color_buffer_float')) { /* sélection en entiers : non requis */ }
    this.camera = new Camera(() => this.demander()); this.etat = new Etat(atlas); this.classe = new Uint8Array(atlas.structures.length)
    const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
    this.u = { uEtat: { value: this.etat.tex }, uOs: { value: null }, uRig: { value: 0 }, uDist: { value: null }, uDistN: { value: new THREE.Vector3(1, 1, 1) }, uPousse: { value: 0 }, uTeinte: { value: 1 }, uVie: { value: 0 }, uTv: { value: 0 }, uCoeur: { value: new THREE.Vector4() }, uSouffle: { value: new THREE.Vector4() }, uBol: { value: new THREE.Vector4(-9, 0.03, 0, 0) }, uLum: { value: v3(0, 0, 1) }, uHaut: { value: v3(0, 1, 0) }, uSelCol: { value: v3(0.13, 0.13, 0.88) }, uCiel: { value: v3(0.62, 0.65, 0.7) }, uSol: { value: v3(0.2, 0.18, 0.17) }, uTemps: { value: 0 }, uDetail: { value: 1 }, uContraste: { value: 1 }, uRayonX: { value: 0 }, uPlan: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uNbPlan: { value: 0 }, uMasqueA: { value: new THREE.Vector4(0, 0, 0, 0) }, uMasqueB: { value: new THREE.Vector4(0, 0, 0, 0.12) } }
    const mk = (fs: string, o: Partial<THREE.ShaderMaterialParameters> = {}, extra: Record<string, THREE.IUniform> = {}, defs: Record<string, any> = {}) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: fs, uniforms: { ...this.u, uQ: { value: new THREE.Vector4() }, uPasse: { value: 0 }, ...extra }, side: THREE.DoubleSide, defines: defs, ...o })
    const mult = { transparent: true, blending: THREE.NormalBlending, premultipliedAlpha: false }
    this.mats = { opaque: mk(FS), pre: mk(FS, { ...mult, colorWrite: false, depthWrite: true }, { uPasse: { value: 1 } }, { PREPASSE: 1 }), trans: mk(FS, { ...mult, depthWrite: false, depthFunc: THREE.LessEqualDepth }, { uPasse: { value: 1 } }), pick: mk(FS_PICK, {}, { uSeuil: { value: 0.24 }, uExclus: { value: new Array(12).fill(-1) }, uNbExclus: { value: 0 } }, { PICK: 1 }), masque: mk(FS_MASQUE, { depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor }) }
    const par: number[][] = atlas.blocs.map(() => []); for (const s of atlas.structures) par[s.bloc].push(s.sid)
    this.blocs = atlas.blocs.map((b) => new Bloc(b.i, b.id, b.sys, par[b.i], (sid, n) => (n === 2 ? atlas.structures[sid].h : atlas.structures[sid].l), this.mats, RANG.indexOf(atlas.systemes[b.sys].id)))
    for (const b of this.blocs) this.scene.add(...b.meshes)
    this.scene.matrixWorldAutoUpdate = false; this.aides.renderOrder = 400; this.scene.add(this.aides); this.aides.matrixWorldAutoUpdate = true
    this.fond = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { a: { value: v3(1, 1, 1) }, b: { value: v3(0.9, 0.9, 0.9) }, r: { value: 1 } }, vertexShader: 'in vec3 position; out vec2 v; void main(){ v = position.xy; gl_Position = vec4(position.xy, 1., 1.); }', fragmentShader: 'precision highp float; uniform vec3 a, b; uniform float r; in vec2 v; out vec4 s; void main(){ vec2 p = v * vec2(min(r, 1.4), 1.) - vec2(0., .08); float d = smoothstep(.15, 1.65, length(p)); vec3 c = mix(a, b, d); c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.; s = vec4(c, 1.); }' })); this.fond.frustumCulled = false; this.fond.renderOrder = -1000; this.scene.add(this.fond)
    this.pointage = new Pointage(this.renderer, this.scene, this.camera, this.blocs, this.mats.pick); this.contour()
    addEventListener('online', this.retour)
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.pause = true; this.emettre('perte', true) }); canvas.addEventListener('webglcontextrestored', () => { this.pause = false; this.etat.sale(); for (const b of this.blocs) if (b.niveau) { const m = b.maille!, n = b.niveau; b.charger(m, n) } this.recomposer(); this.emettre('perte', false); this.demander() })
    this.ro = new ResizeObserver(() => this.taille()); this.ro.observe(hote); this.taille(); this.raf = requestAnimationFrame(this.boucle)
  }
  on<K extends keyof Evt>(k: K, f: (x: Evt[K]) => void) { let s = this.ecoute.get(k); if (!s) this.ecoute.set(k, (s = new Set())); s.add(f); return () => { s!.delete(f) } }
  private emettre<K extends keyof Evt>(k: K, x: Evt[K]) { this.ecoute.get(k)?.forEach((f) => f(x)) }
  get profil() { return PROFIL[this.qualite === 'auto' ? (this.mobile ? 'standard' : 'haute') : this.qualite] }
  demander() { this.demande = true }
  taille() { const w = Math.max(1, this.hote.clientWidth), h = Math.max(1, this.hote.clientHeight); this.camera.taille(w, h); this.appliquerPx(); this.demander() }
  private appliquerPx(p?: number) { const max = Math.min(window.devicePixelRatio || 1, this.profil.px); this.px = Math.min(p ?? max, max); this.renderer.setPixelRatio(this.px); this.renderer.setSize(this.camera.w, this.camera.h, false); this.sel.rt?.setSize(Math.ceil(this.camera.w * this.px), Math.ceil(this.camera.h * this.px)); (this.fond.material as THREE.RawShaderMaterial).uniforms.r.value = this.camera.w / this.camera.h }
  reglerQualite(q: Qualite) { this.qualite = q; this.u.uDetail.value = this.profil.detail; this.appliquerPx(); if (!this.profil.tri) for (const b of this.blocs) if (b.niveau === 2) void this.revenirLeger(b); this.demander() }
  reglerFond(centre: string, bord: string) { const u = (this.fond.material as THREE.RawShaderMaterial).uniforms; const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16) / 255) as V3; u.a.value.set(...h(centre)); u.b.value.set(...h(bord)); this.demander() }
  // --- chargement progressif
  private async chargerLeger(sys: string) {
    let p = this.leger.get(sys)
    if (!p) { p = lireGLB(`${BASE}models/leger/${sys}.glb`).then(async (ms) => { await Promise.all(ms.map(async (m) => { const b = this.blocs.find((x) => x.id === m.nom); if (b && b.niveau === 0) { b.charger(m, 1); if (this.animation) await this.rigUrl?.(b); this.composer(b) } })); this.demander() }).catch((e) => { this.leger.delete(sys); this.emettre('erreur', panne(`le système « ${this.atlas.sysParId.get(sys)?.fr ?? sys} »`)); throw e }); this.leger.set(sys, p) }
    return p
  }
  /** Nombre de chargements de modèles légers en cours. */
  enPreparation = 0
  private async revenirLeger(b: Bloc) { const sys = this.atlas.systemes[b.sys].id, ms = await lireGLB(`${BASE}models/leger/${sys}.glb`); const m = ms.find((x) => x.nom === b.id); if (m) { b.charger(m, 1); if (this.animation) await this.rigUrl?.(b); this.composer(b); this.demander() } }
  /** Charge les systèmes nécessaires aux structures visibles (niveau léger), en parallèle. */
  async preparer(): Promise<void> {
    const sys = new Set<string>(); for (const b of this.blocs) if (!b.niveau && b.sids.some((s) => this.classe[s])) sys.add(this.atlas.systemes[b.sys].id)
    if (!sys.size) return; let en = 0; const total = sys.size; this.emettre('charge', { en, total }); this.enPreparation++ // le détail attend : il prendrait la place des modèles légers sur le réseau
    await Promise.all([...sys].map((s) => this.chargerLeger(s).catch(() => {}).then(() => this.emettre('charge', { en: ++en, total })))); this.enPreparation--; this.recomposer(); this.demander()
  }
  /** En mouvement : où se trouvait, au repos, le point regardé (les zones à détailler sont repérées au repos). */
  versRepos: ((p: V3) => V3) | null = null
  /** Remplace les blocs proches par leur version détaillée dans la limite du budget de triangles. */
  private affiner() {
    const max = this.profil.tri; if (!max || this.enDetail.size >= 3 || this.enPreparation) return
    let total = 0; for (const b of this.blocs) if (b.actif) total += b.triangles
    const { d } = this.camera.pose, c = this.versRepos?.(this.camera.pose.c) ?? this.camera.pose.c; let best: Bloc | null = null, score = 0
    for (const b of this.blocs) { if (b.niveau !== 1 || !b.actif || this.enDetail.has(b.i) || this.echecs.has(b.i)) continue; let n = 0, s = 0; for (const sid of b.sids) if (this.classe[sid]) { const t = this.atlas.structures[sid]; n += t.h[1] / 3; const ds = Math.hypot(Math.max(t.min[0] - c[0], 0, c[0] - t.max[0]), Math.max(t.min[1] - c[1], 0, c[1] - t.max[1]), Math.max(t.min[2] - c[2], 0, c[2] - t.max[2])); s = Math.max(s, 1 / (0.12 + ds / Math.max(0.05, d * 0.3))) } if (total + n > max && total > max * 0.25 && s < 5) continue; if (s < 0.4 && d < 2) continue; if (s > score) { score = s; best = b } }
    if (!best) return
    const b = best, ab = new AbortController(); this.enDetail.set(b.i, ab)
    lireGLB(`${BASE}models/detail/${b.id}.glb`, ab.signal).then(async ([m]) => { if (this.mort) return; b.charger(m, 2); if (this.animation) await this.rigUrl?.(b); this.composer(b); this.demander() }).catch((e) => { if (e?.name !== 'AbortError') this.echecs.add(b.i) }).finally(() => { this.enDetail.delete(b.i); this.demander() })
  }
  /** Demande tout de suite la version détaillée d'une pièce que l'on va regarder de près. */
  async detailler(sids: number[]) { await Promise.all([...new Set(sids.map((s) => this.atlas.structures[s].bloc))].map(async (i) => { const b = this.blocs[i]; if (b.niveau === 2) return; try { const [m] = await lireGLB(`${BASE}models/detail/${b.id}.glb`); if (this.mort) return; b.charger(m, 2); if (this.animation) await this.rigUrl?.(b); this.composer(b); this.demander() } catch { /* la version légère suffit */ } })) }
  get chargementDetail() { return this.enDetail.size }
  // --- visibilité
  appliquer(v: Visuel, masque: boolean) {
    for (let s = 0; s < this.classe.length; s++) { const a = v.dehors[s], b = masque ? v.dedans[s] : a, mx = Math.max(a, b); this.etat.opacite(s, a, b); this.classe[s] = mx <= 0.004 ? 0 : (a > 0.004 && a < 0.985) || (masque && b > 0.004 && b < 0.985) || this.u.uRayonX.value > 0 ? 2 : 1 }
    this.etat.sale(); this.recomposer(); for (const [i, ab] of this.enDetail) if (!this.blocs[i].sids.some((s) => this.classe[s])) ab.abort()
    this.demander(); return this.preparer()
  }
  arcs: ((b: Bloc) => Float32Array | null) | null = null
  private composer(b: Bloc) { if (this.arcs && b.niveau && !b.arc) b.poserArc(this.arcs(b)); b.composer(this.classe); this.sel.sig = '' }
  recomposer() { for (const b of this.blocs) this.composer(b) }
  // --- contour de sélection
  private contour() {
    const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthTest: false, depthWrite: false, uniforms: { t: { value: null }, e: { value: new THREE.Vector2() }, c: { value: new THREE.Vector3(0.388, 0.4, 0.945) } }, vertexShader: 'in vec3 position; void main(){ gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'precision highp float; uniform sampler2D t; uniform vec2 e; uniform vec3 c; out vec4 s; void main(){ vec2 u = gl_FragCoord.xy * e; vec2 m = texture(t, u).rg; vec2 a = vec2(0.); for (int i = 0; i < 12; i++) { float q = float(i) * .5236; a = max(a, texture(t, u + vec2(cos(q), sin(q)) * e * 2.2).rg); } vec2 b = clamp(a - m, 0., 1.); float k = max(b.r, b.g * .55); if (k < .01) discard; s = vec4(b.r > .05 ? c : vec3(.55, .58, .98), k); }' })
    this.sel.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); this.sel.quad.frustumCulled = false; this.sel.scene.add(this.sel.quad)
  }
  marquer(selection: Iterable<number>, survol: number | null) {
    const n = new Set(selection), avant = this.sel.sids, tout = new Set(n); if (survol !== null && survol >= 0) tout.add(survol)
    for (const s of avant) if (!tout.has(s)) this.etat.drapeaux(s, false, false)
    for (const s of tout) this.etat.drapeaux(s, n.has(s), s === survol)
    this.sel.sids = tout; this.sel.sig = ''; this.demander()
  }
  private rendreContour() {
    const S = this.sel; if (!S.sids.size) return
    const sig = [...S.sids].join() + this.blocs.map((b) => b.niveau).join(''); if (sig !== S.sig) {
      for (const x of S.mesh) { /* Les attributs appartiennent au bloc : on ne libère que l'index. */ for (const k of Object.keys(x.m.geometry.attributes)) x.m.geometry.deleteAttribute(k); x.m.geometry.dispose() } S.mesh = []; const par = new Map<Bloc, number[]>(); let nt = 0
      for (const s of S.sids) { if (!this.classe[s]) continue; const b = this.blocs[this.atlas.structures[s].bloc]; if (b.niveau && nt < 6e5) { nt += this.atlas.structures[s][b.niveau === 2 ? 'h' : 'l'][1] / 3; if (!par.has(b)) par.set(b, []); par.get(b)!.push(s) } }
      for (const [b, l] of par) { const src = b.opaque.geometry, g = new THREE.BufferGeometry(); for (const k of Object.keys(src.attributes)) g.setAttribute(k, src.attributes[k]); const B = b.maille!.index, parts = l.map((s) => { const p = this.atlas.structures[s][b.niveau === 2 ? 'h' : 'l']; return B.subarray(p[0], p[0] + p[1]) }), I = new (B.constructor as any)(parts.reduce((a, p) => a + p.length, 0)); let o = 0; for (const p of parts) { I.set(p, o); o += p.length } g.setIndex(new THREE.BufferAttribute(I, 1)); const m = new THREE.Mesh(g, this.mats.masque); m.frustumCulled = false; m.matrixAutoUpdate = false; m.onBeforeRender = b.opaque.onBeforeRender; S.mesh.push({ b, m }) }
      S.sig = sig
    }
    if (!S.mesh.length) return
    const w = Math.ceil(this.camera.w * this.px), h = Math.ceil(this.camera.h * this.px); if (!S.rt) { S.rt = new THREE.WebGLRenderTarget(w, h, { format: THREE.RGBAFormat, depthBuffer: false, samples: this.mobile ? 0 : 4 }) } else if (S.rt.width !== w || S.rt.height !== h) S.rt.setSize(w, h)
    const sc = new THREE.Scene(); sc.matrixWorldAutoUpdate = false; for (const x of S.mesh) sc.add(x.m)
    const r = this.renderer, cc = new THREE.Color(); r.getClearColor(cc); const ca = r.getClearAlpha(); r.setRenderTarget(S.rt); r.setClearColor(0, 0); r.clear(true, false, false); r.render(sc, this.camera.cam); r.setRenderTarget(null); r.setClearColor(cc, ca)
    const u = (S.quad!.material as THREE.RawShaderMaterial).uniforms; u.t.value = S.rt.texture; u.e.value.set(1 / w, 1 / h); r.render(S.scene, this.camera.cam)
  }
  // --- boucle
  private boucle = (now: number) => {
    if (this.mort) return; this.raf = requestAnimationFrame(this.boucle); if (this.pause || document.hidden) { this.dernier = now; return }
    const dt = Math.min(0.1, (now - this.dernier) / 1000 || 0.016), brut = now - this.dernier; let encore = this.camera.avancer(now, this.tenue)
    for (const f of this.surImage) if (f(dt, now)) encore = true
    if (!this.demande && !encore) { this.dernier = now; this.repos++; if (this.repos === 8) { const max = Math.min(window.devicePixelRatio || 1, this.profil.px); if (this.px < max) { this.appliquerPx(max); this.demande = true } } if (this.repos > 10 && this.repos % 6 === 0) this.affiner(); return }
    if (this.repos === 0 && brut < 400) { this.durees.push(brut); if (this.durees.length > 120) this.durees.shift(); this.adapter(brut) } else if (this.repos > 0) { this.lent = 0; this.rapide = 0 }
    this.repos = 0; this.demande = false; this.dernier = now; this.rendre(now)
  }
  /** Résolution adaptative : baisse pendant le mouvement si les images prennent trop de temps, remonte au repos. */
  private adapter(ms: number) { if (ms > 26) { this.lent++; this.rapide = 0 } else { this.rapide++; if (this.rapide > 20) this.lent = 0 } if (this.lent > 7 && this.px > (this.mobile ? 0.85 : 1)) { this.lent = 0; this.appliquerPx(Math.max(this.mobile ? 0.85 : 1, this.px - 0.25)) } }
  /** Deux vues dans la même scène : la fonction prépare chaque moitié juste avant son dessin (0 : témoin, 1 : scène lue). */
  deux: ((cote: 0 | 1) => void) | null = null
  rendre(now = performance.now()) {
    const { x, y, z } = this.camera.axes(), L = this.u.uLum.value as THREE.Vector3; L.set(0, 0, 0); for (const [v, k] of [[x, -0.42], [y, 0.62], [z, 0.72]] as [V3, number][]) { L.x += v[0] * k; L.y += v[1] * k; L.z += v[2] * k } L.normalize(); (this.u.uHaut.value as THREE.Vector3).set(y[0] * 0.75, y[1] * 0.75 + 0.25, y[2] * 0.75).normalize(); this.u.uTemps.value = now / 1000
    const r = this.renderer; r.info.reset(); r.setRenderTarget(null); r.clear(true, true, false)
    if (this.deux) { const k = this.camera, zones = k.moities(); r.setScissorTest(true); zones.forEach((q, i) => { this.deux!(i as 0 | 1); k.partage!.cote = i ? 1 : -1; k.projeter(); this.aides.updateMatrixWorld(); r.setScissor(...q); r.render(this.scene, k.cam) }); r.setScissorTest(false) }
    else { this.aides.updateMatrixWorld(); r.render(this.scene, this.camera.cam); if (!this.capture) this.rendreContour() }
    this.emettre('image', undefined)
  }
  get stats(): Stats { const d = [...this.durees].sort((a, b) => a - b), m = d[d.length >> 1] || 0; let t = 0, n = 0, det = 0; for (const b of this.blocs) if (b.actif) { t += b.triangles; n++; if (b.niveau === 2) det++ } return { ips: m ? Math.round(1000 / m) : 0, triangles: Math.round(t), appels: this.renderer.info.render.calls, image: m, px: this.px, blocs: n, detail: det } }
  /** Teinte des structures sélectionnées : 0 = contour seul, pour ne pas masquer une couleur qui a un sens. */
  teinte(v: number) { this.u.uTeinte.value = v; this.demander() }
  couleurContour(hex: string) { const c = hexLin(hex); (this.u.uSelCol.value as THREE.Vector3).set(...c); ((this.sel.quad!.material as THREE.RawShaderMaterial).uniforms.c.value as THREE.Vector3).set(...([1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as V3)) }
  /** Image PNG à la définition demandée. */
  async photo(echelle = 1): Promise<Blob> {
    const p = this.px, max = this.renderer.capabilities.maxTextureSize, e = Math.min(echelle, max / (this.camera.w * p), max / (this.camera.h * p)); this.renderer.setPixelRatio(p * e); this.renderer.setSize(this.camera.w, this.camera.h, false); this.sel.rt?.setSize(Math.ceil(this.camera.w * p * e), Math.ceil(this.camera.h * p * e)); const ancien = this.px; this.px = p * e; this.rendre()
    const b = await new Promise<Blob | null>((ok) => this.canvas.toBlob(ok, 'image/png')); this.px = ancien; this.appliquerPx(ancien); this.demander(); if (!b) throw new Error('Capture impossible'); return b
  }
  /** Connexion rétablie : les blocs détaillés en échec peuvent être redemandés. */
  private retour = () => { this.echecs.clear(); this.demander() }
  dispose() { this.mort = true; removeEventListener('online', this.retour); cancelAnimationFrame(this.raf); this.ro.disconnect(); for (const a of this.enDetail.values()) a.abort(); for (const b of this.blocs) b.liberer(); for (const m of Object.values(this.mats)) m.dispose(); this.etat.dispose(); this.pointage.dispose(); this.sel.rt?.dispose(); this.renderer.dispose(); this.surImage.clear(); this.ecoute.clear() }
}
