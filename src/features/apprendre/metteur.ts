/** Met en scène une visite : structures visées, pièces qui s'assemblent, mouvements et plongées à l'intérieur. Une étape attend toujours que la précédente ait tout rendu. */
import type { V3 } from '@/data/atlas'
import type { Pas } from '@/data/apprendre/cours'
import type { Extrait, Geste, Visite } from '@/data/apprendre/visites'
import type { Joueur } from '@/engine/biomechanics/joueur'
import type { Contexte } from '@/engine/partage'
import type { Processus, Projecteur } from '@/engine/physiology/atelier'
import { signaler } from '@/services/depart'
import { mouvementReduit, usePrefs } from '@/state/prefs'
import { couches, scene0, type Scene } from '@/state/scene'
import { ACCENT, afficher, angle, DISCRET, recul } from './scene'
/** Teinte des pièces qui viennent d'arriver : assez douce pour garder le relief. */
export const NEUF = '#9B9DF2'
/** Mouvements montrés avec le squelette entier, et non avec les seules pièces du cours. */
const ENTIER = new Set<string>(['haut', 'bas', 'tronc', 'fonctionnel', 'reeducation', 'etirement', 'sport'])
/** Pièces fines et pâles : une couleur franche quand l'étape montre tout leur système. */
const VIF: Record<string, string> = { nerfs: '#E8A400', lymphatique: '#2E9E6B' }
const attendre = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
export class Metteur {
  film: Projecteur | null = null; joueur: Joueur | null = null; private file: Promise<void> = Promise.resolve(); private tour = 0; private fermer_: (() => void) | null = null; private vol = 0; private fini = false
  /** Prévient l'interface : film ouvert ou fermé, voile de transition, étape installée. */
  dire: (e: { film: Projecteur | null; voile: boolean; pret: boolean; joueur?: Joueur | null; /** l'animation de l'étape n'a pas pu être chargée */ panne?: boolean }) => void = () => {}
  /** Téléphone tenu droit : le corps sain se place au-dessus, et non à gauche. */
  haut = false
  constructor(private c: Contexte, private v: Visite, private pas: Pas[]) {}
  private etape(i: number): Pas | null { return i >= 0 ? this.pas[i] : this.v.accueil || this.v.geste ? ({ e: { c: '', film: this.v.accueil, geste: this.v.geste }, sids: [], avant: [], neuf: [] } as unknown as Pas) : null }
  aller(i: number, avant = true) {
    const t = ++this.tour, x = this.etape(i); if (x?.e.geste) { this.file = this.file.then(async () => { if (this.fini || t !== this.tour) return; let panne = false; try { await this.mimer(x.e.geste!, t) } catch (e) { panne = true; signaler(e) } if (t === this.tour && !this.fini) this.dire({ film: null, voile: false, pret: true, joueur: this.joueur, panne }) }); return this.file }
    const suite = () => !!x?.e.film && !!this.film && this.ouvert?.f.id === x.e.film.id; cancelAnimationFrame(this.vol); if (!suite()) this.dire({ film: null, voile: false, pret: false })
    this.file = this.file.then(async () => { if (this.fini || t !== this.tour) return; if (suite()) { try { await this.enchainer(x!.e.film!, t, avant) } catch (e) { signaler(e) } if (t === this.tour && !this.fini) this.dire({ film: this.film, voile: false, pret: true }); return } this.rendre(); let panne = false; try { if (!x) await this.accueil(t); else if (x.e.film) await this.plonger(x, t); else if (x.e.mvt) await this.bouger(x, t); else if (this.v.construit) await this.construire(x, t, avant); else await this.montrer(x) } catch (e) { panne = true; signaler(e) } if (t === this.tour && !this.fini) this.dire({ film: this.film, voile: false, pret: true, panne }) })
    return this.file
  }
  /** Ferme ce que l'étape précédente avait ouvert. */
  private rendre() { this.fermer_?.(); this.fermer_ = null; this.film = null; this.ouvert = null; this.joueur = null; this.vueMvt = null; this.mime = null }
  fermer() { this.fini = true; this.tour++; cancelAnimationFrame(this.vol); this.file = this.file.then(() => this.rendre()); return this.file }
  /** Rejoue l'extrait ou le mouvement de l'étape. */
  revoir() { const o = this.ouvert; if (this.film && o) this.film.extraire(o.f, true); else if (this.joueur && this.mime?.g.a !== undefined) { this.joueur.aller(this.mime.g.de!); this.joueur.extraire(this.mime.g.de, this.mime.g.a) } else if (this.joueur) { this.joueur.aller(0); this.joueur.jouer() } }
  recentrer(i: number) { const x = this.etape(i); if (!x) { this.cadrerTout(700); return } if (this.film) { this.c.m.camera.aller(this.vueFilm!, 700); return } if (x.e.mvt || x.e.geste) { this.cadrerMouvement(x, 700); return } this.cadrer(x, 700) }
  private vueFilm: Parameters<Contexte['m']['camera']['aller']>[0] | null = null
  private async accueil(t: number) { const { v, c } = this; if (v.construit) { const tout = this.pas.flatMap((p) => p.neuf).filter((s) => c.atlas.systemes[c.atlas.structures[s].sys].id === 'squelette'); await this.poser(tout.length ? tout : this.pas.flatMap((p) => p.neuf), [], v.montre) } else await afficher(c, { montre: v.montre }); if (t === this.tour) this.cadrerTout(700) }
  private cadrerTout(ms: number) {
    const { c, v } = this, { atlas, ctl } = c, tous = this.pas.flatMap((p) => (v.construit ? p.neuf : p.sids)), H = (s: number) => atlas.structures[s].max[1] - atlas.structures[s].min[1], os = v.construit ? tous.filter((s) => atlas.systemes[atlas.structures[s].sys].id === 'squelette') : []
    const l = v.construit ? (os.length ? os : tous) : v.cote ? tous.filter((k) => H(k) < 0.3) : ['squelette', 'muscles'].includes(v.id) ? undefined : tous; ctl.cadrer(l?.length ? l : undefined, { angle: v.construit ? (this.pas.find((p) => p.e.vue)?.e.vue ?? [0.4, 1.48]) : [0.4, 1.48], ms, marge: 1.15 })
  }
  private cadrer(x: Pas, ms = 850) {
    const { c } = this; if (!this.v.construit) { if (x.sids.length) c.ctl.cadrer(x.sids, { angle: x.e.vue ?? angle(c, x.sids), marge: (x.e.marge ? (1 / Math.max(0.2, x.e.marge)) * 0.8 : x.e.c.startsWith('s:') ? 1.06 : recul(c, x.sids)) * (x.noms.length > 1 ? 1.2 : 1), ms }); return }
    // cours construit : on cadre ce qui se construit, sans les longues pièces voisines ni descendre sous une taille lisible
    const tout = x.cadre.length ? x.cadre : [...x.avant, ...x.neuf], l = x.cadre.length ? tout : tout.filter((s) => !this.long(s, x)), b = c.atlas.bornes(l.length ? l : tout), mini = this.v.mini ?? 0.035; for (let i = 0; i < 3; i++) { const m = (b.min[i] + b.max[i]) / 2, e = Math.max(mini, (b.max[i] - b.min[i]) / 2); b.min[i] = m - e; b.max[i] = m + e }
    c.m.camera.cadrer(b.min, b.max, { angle: x.e.vue ?? angle(c, x.neuf.length ? x.neuf : tout), marge: (x.e.marge ?? 1.22) * (x.noms.length > 1 ? 1.14 : 1), ms })
  }
  /** Une pièce longue (muscle de l'avant-bras, nerf) ne doit pas éloigner la caméra de ce qu'on construit. */
  private long(s: number, x: Pas) { const st = this.c.atlas.structures[s]; return x.avant.length > 0 && Math.hypot(...st.max.map((v, i) => v - st.min[i])) > (this.v.maxi ?? 0.12) }
  private async montrer(x: Pas) {
    if (x.montre.tissus) { const { tissus: _, ...montre } = x.montre, T = (await import('@/data/bases/composition')).teintesDuCorps(this.c.atlas), p = afficher(this.c, { montre, sids: x.sids, viser: true, selection: [], col: new Map(x.sids.flatMap((s): [number, string][] => (T.has(s) ? [[s, T.get(s)!]] : []))) }); await attendre(40); this.cadrer(x); return void (await p) }
    const nerf = this.v.groupe === 'nerfs' && this.v.montre.nerfs === 1, p = afficher(this.c, { montre: x.montre, sids: x.sids, viser: true, selection: [], ...((nerf || x.e.c.startsWith('s:')) && { col: new Map(x.sids.flatMap((s): [number, string][] => { const k = nerf ? 'nerfs' : this.c.atlas.systemes[this.c.atlas.structures[s].sys].id; return VIF[k] ? [[s, VIF[k]]] : [] })) }) }); await attendre(40); this.cadrer(x); await p
  }
  /** Affiche un ensemble construit : les autres structures sont absentes, pas seulement estompées. */
  private poser(l0: number[], neuf: number[], montre: Record<string, number>, places: Scene['places'] = {}, x?: Pas) {
    const fond = (x ?? this.pas[0])?.fond.filter((s) => !l0.includes(s)) ?? [], l = [...l0, ...fond], { atlas, ctl } = this.c, id = (s: number) => atlas.systemes[atlas.structures[s].sys].id, O = new Map(l.map((s) => [s, DISCRET.test(atlas.concepts[atlas.structures[s].c]?.id ?? '') ? Math.min(0.35, montre[id(s)] ?? 1) : (montre[id(s)] ?? 1)])), C = new Map(neuf.filter((s) => id(s) === 'squelette').map((s) => [s, NEUF])), s0 = scene0()
    for (const s of x?.voile ?? []) O.set(s, 0.16); for (const s of fond) O.set(s, 0.13); ctl.extraO = O; ctl.extraC = C; ctl.scene = null; this.base = { ...s0, couches: couches([...new Set(l.map(id))]), isole: l, reste: 0, eclate: { ...s0.eclate, lignes: false }, etiquettes: 'aucune', places }; return ctl.appliquer(this.base)
  }
  private base: Scene | null = null
  private async construire(x: Pas, t: number, avant: boolean) {
    const { c } = this, l = [...x.avant, ...x.neuf], A = c.atlas, mou = (s: number) => /^(snc|nerfs|arteres|veines|lymphatique|cavites|peau|fascias)$/.test(A.systemes[A.structures[s].sys].id), anime = avant && x.neuf.some((s) => !mou(s)) && !x.voile.length && !mouvementReduit(), D = new Map<number, V3>()
    if (anime) {
      // départ : écartées de l'ensemble, dans le plan de la vue, un peu vers l'observateur ; nerfs et vaisseaux apparaissent sur place
      const b = c.atlas.bornes(x.neuf), T = Math.max(0.03, Math.hypot(...b.max.map((v, i) => v - b.min[i]))), [a, h] = x.e.vue ?? angle(c, x.neuf), ex: V3 = [Math.cos(a), 0, -Math.sin(a)], ez: V3 = [Math.sin(h) * Math.sin(a), Math.cos(h), Math.sin(h) * Math.cos(a)], m = x.avant.length ? c.atlas.bornes(x.avant) : b, mc = m.min.map((v, i) => (v + m.max[i]) / 2)
      for (const s of x.neuf) { const p = c.atlas.structures[s].ctr, d = p.map((v, i) => v - mc[i]) as V3, grande = Math.hypot(...A.structures[s].max.map((v, i) => v - A.structures[s].min[i])) > 0.2, k = mou(s) ? 0 : grande && A.systemes[A.structures[s].sys].id !== 'squelette' ? 0.035 : Math.min(0.12, Math.max(0.03, T * (x.neuf.length > 1 ? 0.35 : 0.8))), sx = Math.sign(d[0] * ex[0] + d[2] * ex[2]) || 1, n = Math.hypot(...d) || 1; D.set(s, d.map((v, i) => (v / n) * k * 0.7 + ex[i] * sx * k * 0.6 + ez[i] * k * 0.8) as V3) }
    }
    const places = (f: (i: number) => number): Scene['places'] => Object.fromEntries(x.neuf.map((s, i) => [s, { p: D.get(s)!.map((v) => v * f(i)) as V3, q: [0, 0, 0, 1] as [number, number, number, number] }])), p = this.poser(l, x.neuf, x.montre, anime ? places(() => 1) : {}, x); await attendre(30); this.cadrer(x, x.avant.length ? 900 : 700); await p; if (!anime || t !== this.tour) return
    // chaque pièce se montre un instant, puis rejoint sa place
    const n = x.neuf.length, tenue = n < 3 ? 1000 : 500, duree = 850, pasT = n > 1 ? Math.min(220, 1700 / n) : 0, t0 = performance.now(), ordre = [...x.neuf.keys()].sort((a, b) => c.atlas.structures[x.neuf[b]].ctr[1] - c.atlas.structures[x.neuf[a]].ctr[1]), rang = new Map(ordre.map((i, k) => [i, k]))
    const image = (now: number) => { if (t !== this.tour || this.fini) return; const e = (i: number) => { const k = Math.min(1, Math.max(0, (now - t0 - tenue - rang.get(i)! * pasT) / duree)); return (1 - k) ** 3 }, fini = now - t0 > tenue + n * pasT + duree; void c.ctl.appliquer({ ...this.base!, places: fini ? {} : places(e) }); c.m.demander(); if (!fini) this.vol = requestAnimationFrame(image) }
    this.vol = requestAnimationFrame(image)
  }
  private zone: { min: V3; max: V3 } | null = null
  private vueMvt: Parameters<Contexte['m']['camera']['aller']>[0] | null = null
  private cadrerMouvement(x: Pas, ms: number) { if (this.vueMvt) this.c.m.camera.aller(this.vueMvt, ms); else if (this.zone) this.c.m.camera.cadrer(this.zone.min, this.zone.max, { angle: x.e.vue ?? [0.4, 1.5], ms, marge: x.e.marge ?? 1.12 }) }
  private async bouger(x: Pas, t: number) {
    const { c, v } = this, [{ creerJoueur, vueMouvement }, { mouvement, sidsMuscle }] = await Promise.all([import('@/engine/biomechanics/joueur'), import('@/data/mouvements')]), mv = mouvement(x.e.mvt!); if (!mv || t !== this.tour) return
    const j = await creerJoueur(c); if (t !== this.tour || this.fini) { j.fermer(true); return } this.fermer_ = () => j.fermer(true); this.joueur = j; j.charger(mv)
    // un exercice se comprend avec le corps entier : squelette complet, muscles visés en couleur
    if (v.construit && ENTIER.has(mv.cat)) { const { atlas } = c, vus = new Set(x.sids.map((s) => atlas.structures[s].c)), os = ['squelette', 'articulations'].map((k) => atlas.sys(k)); await this.poser(atlas.structures.filter((s) => s.c >= 0 && (os.includes(s.sys) || vus.has(s.c))).map((s) => s.sid), [], { squelette: 1, articulations: 1, muscles: 1, tendons: 1 }); if (t !== this.tour) return; this.vueMvt = vueMouvement(c.m.camera, mv); c.m.camera.aller(this.vueMvt, 800); if (!mouvementReduit()) j.jouer(); return }
    if (v.construit) await this.poser(x.avant, [], x.montre, {}, x); else { const M = x.sids.length ? x.sids : mv.muscles.filter((m) => m[1] === 'moteur').flatMap((m) => sidsMuscle(c.atlas, m[0])).filter((s) => !v.cote || c.atlas.structures[s].cote === v.cote); await afficher(c, { montre: x.montre, sids: M, viser: true }) }
    if (t !== this.tour) return; const S = (x.cadre.length ? x.cadre : v.construit ? x.avant.filter((s) => !this.long(s, x)) : x.sids).filter((s) => c.atlas.structures[s]), lo: V3 = [9, 9, 9], hi: V3 = [-9, -9, -9]
    for (const u of [0, 0.25, 0.5, 0.75]) { j.aller(u); const b = c.ctl.boite(S.length ? S : undefined); for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], b.min[i]); hi[i] = Math.max(hi[i], b.max[i]) } } const mini = v.mini ?? 0.03; for (let i = 0; i < 3; i++) { const q = (lo[i] + hi[i]) / 2, e = Math.max(mini, (hi[i] - lo[i]) / 2); lo[i] = q - e; hi[i] = q + e } this.zone = { min: lo, max: hi }; j.aller(0); this.cadrerMouvement(x, 800); if (!mouvementReduit()) j.jouer()
  }
  private mime: { g: Geste; peindre: () => Promise<void> } | null = null
  /** Leçon d'un mouvement : le même corps reste en scène d'une étape à l'autre, seuls changent l'instant joué et les muscles colorés. */
  private async mimer(g: Geste, t: number) {
    const { c } = this
    if (!this.joueur || this.joueur.mv?.id !== g.id) {
      this.rendre(); const [{ creerJoueur, vueMouvement }, { mouvement }, S] = await Promise.all([import('@/engine/biomechanics/joueur'), import('@/data/mouvements'), import('@/features/mouvements/scene')]), mv = mouvement(g.id); if (!mv || t !== this.tour || this.fini) return
      const j = await creerJoueur(c); if (t !== this.tour || this.fini) { j.fermer(true); return } c.m.teinte(0); let vu = '', off = () => {}; this.fermer_ = () => { off(); j.fermer(true); c.ctl.extraC = c.ctl.extraO = null; c.ctl.scene = null; c.m.teinte(1) }; this.joueur = j; j.charger(mv)
      const peindre = async () => { const q = this.mime!.g, R = [...j.carte()].filter(([, r]) => !q.roles || q.roles.includes(r)); vu = cle(); await S.peindre(c, { ...S.AFF0, vue: q.os ? 'squelette' : 'muscles', autres: q.roles?.length ? 0.14 : 1 }, new Map(R), S.couleursRoles(usePrefs.getState()), []) }
      const variable = mv.phases.some((p) => p.roles), cle = () => (variable ? `${j.phase}/${j.phaseA((j.u + 0.5) % 1)}` : ''); off = j.on(() => { if (this.mime && !this.mime.g.roles && cle() !== vu) void peindre() }); this.mime = { g, peindre }; this.vueMvt = vueMouvement(c.m.camera, mv)
    }
    const m = this.mime!, j = this.joueur!; m.g = g; await m.peindre(); if (t !== this.tour || this.fini) return; const { vueMouvement } = await import('@/engine/biomechanics/joueur'); this.vueMvt = vueMouvement(c.m.camera, j.mv!); c.m.camera.aller(this.vueMvt, 700); j.extraire(g.de, g.a, !mouvementReduit())
  }
  private ouvert: { f: Extrait; p: Processus; vue?: string } | null = null
  private async plonger(x: Pas, t: number) {
    const { c } = this, f = x.e.film!; this.dire({ film: null, voile: true, pret: false }); if (!mouvementReduit() && x.sids.length) { const k = c.m.camera; k.aller({ d: k.pose.d * 0.35 }, 420); await attendre(380) }
    const [p, { Atelier, Projecteur }] = await Promise.all([import('@/features/physiologie/films').then((x) => x.charger(f.id)), import('@/engine/physiology/atelier')]); if (!p || t !== this.tour || this.fini) return
    const a = new Atelier(c), clore = () => { this.comparer(null); a.fermer(true); c.ctl.extraC = c.ctl.extraO = null; c.ctl.scene = null }; let j: Projecteur | null = null; this.fermer_ = () => { j?.fermer(); clore() }
    await a.preparer(); if (t !== this.tour || this.fini) return; const film = await p.creer(a); if (t !== this.tour || this.fini) { film.fermer?.(); return } j = new Projecteur(a, p, film); j.u = f.de; j.montrer(); this.film = j; this.ouvert = { f, p, vue: p.vues?.[0].id }; await this.installer(f, 0)
  }
  /** Même animation à l'étape suivante : elle continue sans se recharger ; un saut ou un changement de vue passe par un fondu. */
  private async enchainer(f: Extrait, t: number, avant: boolean) {
    const o = this.ouvert!, j = this.film!, saut = !avant || Math.abs(j.u - f.de) > 0.03 || !!f.deux !== !!o.f.deux || (!!f.vue && !!o.p.vues && f.vue !== o.vue); if (saut) { this.dire({ film: j, voile: true, pret: false }); await attendre(mouvementReduit() ? 0 : 240); if (t !== this.tour || this.fini) return }
    await this.installer(f, saut ? 0 : 1100)
  }
  private async installer(f: Extrait, ms: number) {
    const { m } = this.c, o = this.ouvert!, j = this.film!, p = o.p, v = f.vue && p.vues?.some((k) => k.id === f.vue) ? f.vue : o.vue; if (v !== o.vue || (f.une && p.vues)) { if (v !== o.vue) await j.film.options?.({ vue: v! }); o.vue = v } o.f = f; this.comparer(f.deux ? p : null)
    // un extrait court est ralenti : on doit pouvoir le suivre en lisant
    const s = (f.a - f.de) * p.duree, V = p.vitesse ?? 1; j.vitesse = f.une ? Math.max(V * 0.4, Math.min(V, (V * s) / 7)) : V; const { tenir, vueDe, vueInstant } = await import('@/engine/physiology/atelier')
    this.vueFilm = f.une !== undefined ? vueInstant(m.camera, p, v, f.a - f.de > 0.5 ? -1 : (f.de + f.a) / 2) : vueDe(m.camera, p, p.visite && f.a - f.de < 0.35 ? p.etapes.findIndex((e) => e.de >= f.de - 1e-3) : -1)
    this.vueFilm = { ...this.vueFilm, ...(f.t !== undefined && { t: f.t }), ...(f.c && { c: [f.c[0], 1 + f.c[1], f.c[2]] as V3 }), d: this.vueFilm.d! * (f.d ?? (p.precision === 'schema' || v === 'micro' ? 1.12 : 1)) }; if (f.une !== undefined && !f.deux) this.vueFilm = tenir(j, this.vueFilm, [f.de + (f.a - f.de) * 0.1, (f.de + f.a) / 2, Math.max(f.de, f.a - 1e-3)]); m.camera.aller(this.vueFilm, ms); j.extraire({ de: f.de, a: f.a, une: f.une }, !mouvementReduit())
  }
  /** Corps sain à côté du corps atteint. */
  private comparer(p: Processus | null) { const { m } = this.c, j = this.film; if (!p || !j || p.sain === undefined) { if (m.deux) { m.deux = null; m.camera.partage = null; m.camera.projeter() } return } m.camera.partage = { cote: 1, haut: this.haut }; m.deux = (k) => j.film.image(k ? j.u : p.sain!, 0); m.camera.projeter(); m.demander() }
}
export { ACCENT }
