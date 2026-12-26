/** Prépare une visite : pour chaque étape, les structures visées, celles déjà posées, le texte de chaque niveau et les noms à relier par une flèche. */
import type { Atlas } from '../atlas'
import type { Fiche, Savoir } from '../fiches'
import { lexique } from './lexique'
import { cibleDe, vivier } from './questions'
import { theme } from './themes'
import type { Etape, Visite } from './visites'
export type NiveauCours = 'essentiel' | 'lycee' | 'sup'
export const NIVEAUX: { id: NiveauCours; nom: string; aide: string }[] = [{ id: 'essentiel', nom: 'Essentiel', aide: 'Une idée simple par étape' }, { id: 'lycee', nom: 'Lycée', aide: 'Plus de détails et de repères' }, { id: 'sup', nom: 'Supérieur', aide: 'Attaches, nerfs, vaisseaux, variations' }]
export interface Nom { texte: string; sids: number[]; /** relief précis de la pièce */ relief?: string }
export interface Pas { e: Etape; nom: string; texte: string; plus?: string; faits: [string, string][]; latin?: string; sids: number[]; /** cours construit : pièces déjà en place, puis pièces qui arrivent */ avant: number[]; neuf: number[]; noms: Nom[]; /** la cible est une seule structure : le titre porte la flèche */ seul: boolean; /** pièces cadrées de près */ cadre: number[]; /** pièces rendues transparentes, repères estompés */ voile: number[]; fond: number[]; lien: string | null; montre: Record<string, number>; chap: number }
const FAITS: [keyof Fiche, string][] = [['o', 'Origine'], ['t', 'Terminaison'], ['a', 'Action'], ['p', 'Trajet'], ['m', 'Commande'], ['e', 'Sensibilité'], ['z', 'Territoire'], ['n', 'Nerf'], ['v', 'Vaisseaux'], ['y', 'Variation']]
export const faits = (f: Fiche | null): [string, string][] => (f ? FAITS.flatMap(([k, n]) => (typeof f[k] === 'string' && f[k] ? [[n, f[k] as string] as [string, string]] : [])) : [])
/** Parcours construit depuis un thème : ses structures essentielles, de la tête aux pieds. */
export function depuisTheme(atlas: Atlas, sv: Savoir, id: string): Visite | null {
  const t = theme(id.replace(/^t-/, '')); if (!t || !id.startsWith('t-')) return null
  const l = vivier(atlas, sv, t, 'essentiel').map((x) => cibleDe(atlas, sv, x)!).map((x) => ({ x, y: x.sids.reduce((a, s) => a + atlas.structures[s].ctr[1], 0) / x.sids.length })).sort((a, b) => b.y - a.y).map(({ x }): Etape => ({ c: x.id }))
  return { id, nom: `Parcours : ${t.nom.toLowerCase()}`, desc: '', minutes: Math.ceil(l.length / 3), groupe: 'os', montre: t.montre, intro: `${l.length} structures à connaître, de haut en bas.`, etapes: l }
}
const liste = (s?: string) => (s ? s.split(' ').filter(Boolean) : [])
export function preparer(atlas: Atlas, sv: Savoir, v: Visite): Pas[] {
  const co = v.cote ?? null, cible = (id: string) => cibleDe(atlas, sv, id, co), pose: number[] = []; let chap = -1
  const fond = liste(v.fond).flatMap((id) => cibleDe(atlas, sv, id, null)?.sids ?? [])
  // un cours latéralisé garde les pièces médianes et celles du bon côté ; les noms ne répètent pas « droit » à chaque ligne
  const court = (id0: string) => { const x = cible(id0), id = id0.replace(/@.$/, ''); if (!x) return ''; return id.startsWith('g:') ? x.nom.replace(/ (droite?s?|gauches?)$/, '') : (atlas.parId.get(id)?.fr ?? x.nom) }
  const definir = v.propre ? null : lexique(v.groupe)
  return v.etapes.map((e0) => {
    let e = e0; if (e.chap) chap++; const ids = liste(e.c), l = ids.map(cible).filter((x) => !!x), p = l[0], f = p?.fiche ?? null, c = ids.length === 1 && !ids[0].startsWith('g:') ? atlas.parId.get(ids[0].replace(/@.$/, '')) : undefined, avant = [...pose], neuf = v.construit ? liste(e.pose ?? (e.mvt || e.film ? '' : e.c)).flatMap((id) => cible(id)?.sids ?? []).filter((s) => !avant.includes(s)) : []; pose.push(...neuf)
    const noms: Nom[] = [...(ids.length > 1 && !e.noms && !e.film ? ids : liste(e.noms)).flatMap((k) => { const [id, n] = k.split('='), x = cible(id); return x ? [{ texte: n ? n.replace(/_/g, ' ') : court(id), sids: x.sids }] : [] }), ...liste(e.reperes).flatMap((k) => { const [id, r] = k.includes('/') ? k.split('/') : [ids[0], k], x = cible(id); return x ? [{ texte: '', sids: x.sids, relief: r }] : [] })]
    const nom = e.nom ?? (l.length === 1 ? (co ? court(ids[0]) : p!.cote === 'm' ? (c?.fr ?? p!.nom) : p!.nom) : (p?.nom ?? '')), texte = e.texte ?? p?.texte ?? ''; if (definir && !e.mots) { const m = definir(nom, `${texte} ${e.donc ?? ''}`); if (m.length) e = { ...e, mots: m } }
    return { e, nom, texte, plus: e.plus ?? (e.texte ? undefined : f?.d), faits: ids.length === 1 && !e.mvt && !e.film ? faits(f) : [], latin: c?.la || undefined, sids: l.flatMap((x) => x!.sids), avant, neuf, noms, seul: ids.length === 1 && !e.film && !e.mvt && !ids[0].startsWith('s:'), cadre: (e.pres === '*' ? ids : liste(e.pres ?? v.autour)).flatMap((id) => cible(id)?.sids ?? []), voile: liste(e.voile).flatMap((id) => cible(id)?.sids ?? []), fond, lien: v.propre ? null : e.film ? `/physiologie/${e.film.id}` : e.mvt ? `/mouvements/${e.mvt}` : p ? (p.id.startsWith('g:') ? `/explorer?g=${p.id.slice(2)}` : `/explorer?s=${atlas.idDe(p.sids[0])}`) : null, montre: e.montre ?? v.montre, chap }
  })
}
/** Structures vues pendant un cours, pour fabriquer son quiz. */
export const vues = (v: Visite): string[] => [...new Set(v.etapes.flatMap((e) => (e.film ? [] : [...liste(e.c), ...liste(e.noms).map((k) => k.split('=')[0])])).filter((id) => !/^g:os-/.test(id)))]
