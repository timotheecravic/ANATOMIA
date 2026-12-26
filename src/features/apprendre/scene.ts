/** Scènes des exercices : couches, structure visée, caméra et couleurs de correction. */
import { mouvementReduit } from '@/state/prefs'
import { sidsRegion } from '@/engine/layers/visibilite'
import type { Contexte } from '@/engine/partage'
import { couches, scene0, type Scene } from '@/state/scene'
export const JUSTE = '#12A594', FAUX = '#E5484D', ACCENT = '#6366F1'
export const DISCRET = /^(articular-capsule|.*bursa|zona-orbicularis|pleura|greater-omentum|lesser-omentum|mesocolon|platysma$|investing|spinal-dura)/
interface Vue { montre: Record<string, number>; sids?: number[]; /** les autres structures s'effacent */ viser?: boolean; col?: Map<number, string>; plan?: Scene['plan']; masquees?: number[]; selection?: number[]; etiquettes?: Scene['etiquettes'] }
export function afficher(c: Contexte, v: Vue): Promise<void> {
  const { atlas, ctl } = c, O = new Map<number, number>(), C = new Map(v.col ?? []), S = new Set(v.sids ?? []), sys = new Set([...S].map((s) => atlas.structures[s].sys)), doux = (id: string) => ['muscles', 'tendons', 'articulations'].includes(id)
  const M = { ...v.montre }, cache = [...S].some((s) => atlas.structures[s].prof === 3 || ['articulations', 'tendons'].includes(atlas.systemes[atlas.structures[s].sys].id)); for (const s of sys) { const id = atlas.systemes[s].id; if (!M[id]) M[id] = 1 }
  for (const s of atlas.structures) {
    if (s.c < 0) continue; const y = atlas.systemes[s.sys].id, o = M[y]; if (!o) continue; if (S.has(s.sid)) { O.set(s.sid, v.masquees?.includes(s.sid) ? 0 : 1); continue }
    if (v.viser) { const meme = sys.has(s.sys); O.set(s.sid, DISCRET.test(atlas.concepts[s.c].id) ? 0.03 : y === 'squelette' ? (meme ? 0.2 : o < 0.5 ? o : cache ? 0.22 : 0.85) : meme ? 0.1 : doux(y) ? 0.07 : Math.min(o, 0.12)) } else if (DISCRET.test(atlas.concepts[s.c].id)) O.set(s.sid, 0)
  }
  for (const k of v.masquees ?? []) O.set(k, 0)
  ctl.extraO = O; ctl.extraC = C; ctl.scene = null; return ctl.appliquer({ ...scene0(), couches: couches(Object.keys(M), M), plan: v.plan ?? 'tous', selection: v.selection ?? [], etiquettes: v.etiquettes ?? 'aucune' })
}
/** Libère la scène partagée pour la page suivante. */
let glisse = 0
/** Déplace en douceur la zone libre pour la caméra ; les prochains cadrages en tiennent compte tout de suite. */
export function glisser(c: Contexte, bas: number) {
  const k = c.m.camera, n = { g: 0, d: 0, h: 60, b: bas }, avant = k.margesVers; if (avant && avant.b === bas && !avant.d && !avant.g) return; k.margesVers = n; const moi = ++glisse, a = { ...k.marges }, t0 = performance.now()
  const pas = () => { if (moi !== glisse) return; const s = avant && !mouvementReduit() ? Math.min(1, (performance.now() - t0) / 420) : 1, e = 1 - (1 - s) ** 3; for (const x of ['g', 'd', 'h', 'b'] as const) k.marges[x] = a[x] + (n[x] - a[x]) * e; k.projeter(); c.m.demander(); if (s < 1) requestAnimationFrame(pas) }
  pas()
}
export function liberer(c: Contexte) { glisse++; c.ctl.extraC = c.ctl.extraO = null; c.ctl.scene = null; c.m.camera.margesVers = null; Object.assign(c.m.camera.marges, { g: 0, d: 0, h: 0, b: 0 }); c.m.camera.projeter() }
export function marges(c: Contexte, mobile: boolean, bas: number, droite = 388) { const n = mobile ? { g: 0, d: 0, h: 60, b: bas } : { g: 0, d: droite, h: 62, b: 24 }; c.m.camera.margesVers = n; Object.assign(c.m.camera.marges, n); c.m.camera.projeter(); c.m.demander() }
/** Région à montrer pour chercher une structure : le corps entier si elle est grande, sinon son voisinage. */
export function voisinage(c: Contexte, sids: number[]): number[] {
  const { atlas } = c, b = atlas.bornes(sids), t = Math.hypot(...b.max.map((v, i) => v - b.min[i])); if (t > 0.3) return []
  const s = atlas.structures[sids[0]], co = atlas.concepts[s.c], r = co.reg.map((x) => atlas.regions[x]).sort((a, b) => b.par - a.par)[0]; if (!r) return []
  const ctr = b.min.map((v, i) => (v + b.max[i]) / 2), R = Math.max(0.13, t * 1.5), vis = new Set(c.ctl.visibles()); return sidsRegion(atlas, r.id, s.cote === 'm' ? 'tous' : s.cote).filter((k) => vis.has(k) && Math.hypot(...atlas.structures[k].ctr.map((v, i) => v - ctr[i])) < R)
}
/** Angle d'où une structure se voit le mieux : elle est plutôt devant, derrière ou sur le côté du corps. */
export function angle(c: Contexte, sids: number[]): [number, number] { const { atlas } = c, b = atlas.bornes(sids), x = (b.min[0] + b.max[0]) / 2, y = (b.min[1] + b.max[1]) / 2, z = (b.min[2] + b.max[2]) / 2, z0 = y > 1.5 ? 0.02 : y > 0.95 ? -0.005 : y > 0.1 ? -0.02 : 0.02, dos = z < z0 - 0.02; return [dos ? Math.PI - Math.sign(x || 1) * 0.45 : Math.abs(x) > 0.03 ? Math.sign(x) * 0.45 : 0.25, 1.48] }
/** Marge de cadrage : une petite structure garde son voisinage visible. */
export function recul(c: Contexte, sids: number[]): number { const b = c.atlas.bornes(sids), t = Math.hypot(...b.max.map((v, i) => v - b.min[i])); return t < 0.3 ? Math.min(4.5, Math.max(1.7, 0.2 / Math.max(0.02, t))) : 1.6 }
