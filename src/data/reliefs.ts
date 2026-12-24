/** Reliefs osseux et parties d'organes : points nommés issus de Z-Anatomy, orientés par la géométrie. */
import { BASE, type Atlas, type V3 } from './atlas'
/** nom français, nom latin, x, y, z, côté (0 médian, 1 droit, 2 gauche), tour et hauteur de vue en degrés */
export type Reliefs = Record<string, [string, string, number, number, number, number, number, number][]>
export interface Relief { id: string; fr: string; la: string; p: V3; t: number; h: number; n: V3 }
let q: Promise<Reliefs> | null = null
export const chargerReliefs = () => (q ??= fetch(`${BASE}data/reliefs.json`).then((r) => { if (!r.ok) throw new Error('Reliefs indisponibles'); return r.json() }).catch((e) => { q = null; throw e }))
export const cleRelief = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
/** Os décrits par un représentant : une seule vertèbre lombaire porte les noms communs à toutes. */
const FAMILLES: [RegExp, string[]][] = [[/-rib$/, ['sixth-rib']], [/^vertebra-c/, ['vertebra-c4', 'vertebra-l3']], [/^vertebra-t/, ['vertebra-t8', 'vertebra-l3']], [/^vertebra-l/, ['vertebra-l3']], [/metacarpal-bone$/, ['third-metacarpal-bone']], [/metatarsal-bone$/, ['third-metatarsal-bone']], [/^(proximal|middle)-phalanx-.*hand$/, ['proximal-phalanx-of-third-finger-of-hand']], [/^(proximal|middle)-phalanx-.*foot$/, ['proximal-phalanx-of-third-finger-of-foot']], [/^distal-phalanx-.*hand$/, ['distal-phalanx-of-third-finger-of-hand']], [/^distal-phalanx-.*foot$/, ['distal-phalanx-of-third-finger-of-foot']], [/tooth$/, ['lower-first-molar-tooth']]]
const COTE = { m: 0, r: 1, l: 2 } as const
/** Un relief décrit d'un seul côté est reporté sur l'autre, aux proportions de la pièce (les deux reins ne sont pas identiques). */
export function reliefsDe(atlas: Atlas, b: Reliefs, sid: number): Relief[] {
  const s = atlas.structures[sid]; if (s.c < 0 || s.attache) return []
  const L = b[atlas.concepts[s.c].id] ?? [], ici = L.filter((x) => x[5] === COTE[s.cote]), miroir = !ici.length && s.cote !== 'm', o = miroir ? atlas.concepts[s.c].sids.map((k) => atlas.structures[k]).find((k) => k.cote !== s.cote) : undefined, l = miroir ? L.filter((x) => x[5] === (s.cote === 'r' ? 2 : 1)) : ici
  return l.map(([fr, la, x, y, z, , t0, h]) => { const t = miroir ? -t0 : t0, a = (t * Math.PI) / 180, k = (h * Math.PI) / 180; return { id: cleRelief(fr), fr, la, p: (o ? [s.max[0] - ((x - o.min[0]) / (o.max[0] - o.min[0])) * (s.max[0] - s.min[0]), ...[y, z].map((v, i) => s.min[i + 1] + ((v - o.min[i + 1]) / (o.max[i + 1] - o.min[i + 1])) * (s.max[i + 1] - s.min[i + 1]))] : [x, y, z]) as V3, t, h, n: [Math.sin(k) * Math.sin(a), Math.cos(k), Math.sin(k) * Math.cos(a)] as V3 } }).sort((u, v) => u.fr.localeCompare(v.fr, 'fr'))
}
/** Structures qui portent les reliefs communs à cette famille d'os. */
export function modelesDecrits(atlas: Atlas, b: Reliefs, sid: number): number[] {
  const s = atlas.structures[sid]; if (s.c < 0 || s.attache) return []
  const id = atlas.concepts[s.c].id, f = FAMILLES.find(([r]) => r.test(id)); if (!f) return []
  return f[1].filter((x) => x !== id && b[x]).flatMap((x) => { const k = atlas.parId.get(x)?.sids ?? []; return k.length ? [k.find((q) => atlas.structures[q].cote === s.cote) ?? k[0]] : [] })
}
