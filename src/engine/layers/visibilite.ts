/** Calcul pur de la visibilité : état de scène -> opacité de chaque structure. */
import type { Atlas, V3 } from '@/data/atlas'
import type { Scene } from '@/state/scene'
export interface Capsule { a: V3; b: V3; r: number }
const rampe = (d: number, p: number) => (p <= 0 ? 1 : p >= 1 ? (d >= 0.94 ? 1 : 0) : Math.min(1, Math.max(0, (d - p * 0.95 + 0.045) / 0.045)))
export function dansRegion(atlas: Atlas, sid: number, region: string): boolean {
  const s = atlas.structures[sid], r = atlas.regParId.get(region); if (!r) return true
  const c = s.c >= 0 ? atlas.concepts[s.c] : null; return !!c && atlas.dansRegion(c, r.i)
}
/** Capsule englobant une cible (région ou sélection) pour le retrait local des couches. */
export function capsule(atlas: Atlas, sids: number[]): Capsule | null {
  if (!sids.length) return null
  const { min, max } = atlas.bornes(sids), c = min.map((v, i) => (v + max[i]) / 2) as V3, e = max.map((v, i) => (v - min[i]) / 2) as V3
  const k = e[0] > e[1] && e[0] > e[2] ? 0 : e[1] >= e[2] ? 1 : 2, autres = [0, 1, 2].filter((i) => i !== k), r = Math.hypot(e[autres[0]], e[autres[1]]) * 1.12 + 0.022, h = Math.max(0, e[k] - r * 0.35)
  const a = [...c] as V3, b = [...c] as V3; a[k] -= h; b[k] += h; return { a, b, r }
}
/** Taille caractéristique des régions : on ne garde que les pièces courtes pour cadrer. */
export function sidsRegion(atlas: Atlas, region: string, cote: Scene['cote'] = 'tous', sys?: string[]): number[] {
  const r = atlas.regParId.get(region); if (!r) return []
  const ok = sys ? new Set(sys.map((s) => atlas.sys(s))) : null
  return atlas.structures.filter((s) => s.c >= 0 && s.sys !== atlas.sys('attaches') && (!ok || ok.has(s.sys)) && (cote === 'tous' || s.cote === 'm' || s.cote === cote) && atlas.dansRegion(atlas.concepts[s.c], r.i)).map((s) => s.sid)
}
export interface Visuel { dehors: Float32Array; dedans: Float32Array; capsule: Capsule | null }
export function calculer(atlas: Atlas, sc: Scene, extra?: Map<number, number> | null): Visuel {
  const n = atlas.structures.length, dehors = new Float32Array(n), dedans = new Float32Array(n)
  const masq = new Set(sc.masquees), forc = new Set(sc.forcees), iso = sc.isole ? new Set(sc.isole) : null, sel = new Set(sc.selection), pr = sc.profondeur, cible = pr.portee === 'selection' ? new Set(pr.sids) : null
  const cs = sc.couches, sys = atlas.systemes.map((s) => cs[s.id]), att = atlas.sys('attaches'), reg = sc.region ? atlas.regParId.get(sc.region) : null, sysCible = pr.portee === 'systeme' && pr.cible ? atlas.sys(pr.cible) : -1
  const clair = transparents(atlas); let cap: Capsule | null = null
  if (pr.v > 0 && pr.portee === 'region' && pr.cible) cap = capsule(atlas, sidsRegion(atlas, pr.cible, sc.cote, ['articulations', 'tendons']).length ? sidsRegion(atlas, pr.cible, sc.cote, ['articulations', 'tendons']) : sidsRegion(atlas, pr.cible, sc.cote))
  if (pr.v > 0 && pr.portee === 'selection' && cible!.size) cap = capsule(atlas, pr.sids)
  for (const s of atlas.structures) {
    const k = s.sid, c = sys[s.sys], force = forc.has(k); let o = 0
    if ((c.v || force) && !masq.has(k)) o = c.o
    if (force && !masq.has(k)) o = Math.max(o, sc.opacites[k] ?? 1)
    if (o > 0 && !c.verrou && !force) {
      if (sc.cote !== 'tous' && s.cote !== 'm' && s.cote !== sc.cote) o = 0
      if (reg && s.sys !== att && s.c >= 0 && !atlas.dansRegion(atlas.concepts[s.c], reg.i)) o = 0
      if (sc.plan !== 'tous' && s.prof && (sc.plan === 'superficiel' ? s.prof === 3 : s.prof === 1)) o = 0
    }
    if (sc.opacites[k] !== undefined && o > 0) o = sc.opacites[k]
    if (iso && !c.verrou) { if (iso.has(k)) o = masq.has(k) ? 0 : Math.max(o, sc.opacites[k] ?? 1); else if (!force) o = Math.min(o, sc.reste) }
    let i = o
    if (pr.v > 0 && !c.verrou && !(cible?.has(k) ?? false) && !(pr.portee !== 'selection' && sel.has(k) && s.d > 0.5)) {
      const f = rampe(s.d, pr.v); if (pr.portee === 'corps' || (pr.portee === 'systeme' && s.sys === sysCible)) { o *= f; i = o } else if (cap) i = o * f
    }
    if (extra) { const e = extra.get(k); if (e !== undefined) { o = e; i = e } }
    const t = clair.get(k); if (t !== undefined && sc.opacites[k] === undefined && !sel.has(k) && !(iso?.has(k) && iso.size < 3)) { o = Math.min(o, t); i = Math.min(i, t) }
    dehors[k] = o; dedans[k] = i
  }
  // une couche entièrement couverte par une autre, opaque, n'est pas dessinée : sans cela elle affleure par endroits
  if (sc.coupe.mode === 'aucune' && !sc.eclate.v && !iso) for (const [k, dessus] of couvertes(atlas)) if (dehors[k] > 0 && !sel.has(k) && dessus.every((j) => dehors[j] > 0.995 && dedans[j] > 0.995 && !sc.places[j])) dehors[k] = dedans[k] = 0
  return { dehors, dedans, capsule: cap }
}
/** Milieux transparents de l'œil : on voit l'iris à travers la cornée. Choisis ou isolés, ils redeviennent pleins. */
const CLAIRS: Record<string, number> = { cornea: 0.14, 'anterior-chamber-of-eyeball': 0.08, 'vitreous-body': 0.4 }
const clairs = new WeakMap<Atlas, Map<number, number>>()
export function transparents(atlas: Atlas) { let m = clairs.get(atlas); if (!m) { m = new Map(); for (const [id, o] of Object.entries(CLAIRS)) for (const s of atlas.parId.get(id)?.sids ?? []) m.set(s, o); clairs.set(atlas, m) } return m }
const memo = new WeakMap<Atlas, [number, number[]][]>()
/** Hypoderme sous le derme de la même zone ; derme sous toute la peau. */
function couvertes(atlas: Atlas): [number, number[]][] {
  let l = memo.get(atlas); if (l) return l; l = []; const g = atlas.sysParId.get('graisse')?.i, p = atlas.sysParId.get('peau')?.i, S = atlas.structures, id = (k: number) => atlas.concepts[S[k].c].id
  if (g !== undefined) { const G = S.filter((s) => s.sys === g).map((s) => s.sid), peau = S.filter((s) => s.sys === p && /-(region|fossa|surfaces|triangle)|^(palm|sole|dorsum)/.test(id(s.sid))).map((s) => s.sid); for (const k of G) { const zone = id(k).split('-of-')[1], derme = G.filter((j) => j !== k && id(j) === `dermis-of-${zone}` && S[j].cote === S[k].cote); if (id(k).startsWith('subcutaneous') && derme.length) l.push([k, derme]); if (peau.length) l.push([k, peau]) } }
  memo.set(atlas, l); return l
}
