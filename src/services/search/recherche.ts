/** Recherche locale tolérante (accents, fautes, pluriels, termes incomplets), sans serveur. */
import type { Atlas } from '@/data/atlas'
import type { Savoir } from '@/data/fiches'
import { cleRelief, type Reliefs } from '@/data/reliefs'
import { SYNONYMES } from './synonymes'
export type TypeEntree = 'structure' | 'groupe' | 'region' | 'systeme' | 'mouvement' | 'processus' | 'maladie' | 'chapitre' | 'base' | 'relief' | 'page'
export interface Entree { type: TypeEntree; id: string; /** relief : point nommé sur la structure `id` */ relief?: string; nom: string; categorie: string; region: string; sid?: number; pair?: boolean; poids: number; cles: { t: string; m: string[]; k: number }[]; /** nom, catégorie et régions réunis : « nerf de la main », « cartilage du genou » */ large?: string[] }
export interface Resultat { e: Entree; score: number; via: string | null }
export const normaliser = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[^a-z0-9]+/g, ' ').trim()
const VIDES = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'l', 'd', 'a', 'au', 'aux', 'et', 'en', 'un', 'une', 'of', 'the'])
const racine = (m: string) => (m.length > 4 ? m.replace(/(aux|eaux)$/, (x) => (x === 'eaux' ? 'eau' : 'al')).replace(/[sx]$/, '') : m)
export const mots = (s: string) => normaliser(s).split(' ').filter((m) => m && !VIDES.has(m)).map(racine)
/** Écriture phonétique simplifiée : « bisseps brakial » retrouve « biceps brachial ». */
const cachePhon = new Map<string, string>()
export function phonetique(m: string): string {
  let p = cachePhon.get(m); if (p !== undefined) return p
  p = m.replace(/ph/g, 'f').replace(/(ch|qu|q|ck)/g, 'k').replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k').replace(/(eau|au)/g, 'o').replace(/(ae|oe|ei|ai)/g, 'e').replace(/y/g, 'i').replace(/z/g, 's').replace(/g(?=[eiy])/g, 'j').replace(/h/g, '').replace(/(.)\1+/g, '$1').replace(/(e|t|d|p)$/, '')
  if (cachePhon.size > 20000) cachePhon.clear(); cachePhon.set(m, p); return p
}
/** Distance d'édition bornée (avec transposition). */
export function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1
  let p2: number[] = [], p = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) { const c = [i]; let min = i; for (let j = 1; j <= b.length; j++) { const k = a[i - 1] === b[j - 1] ? 0 : 1; let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + k); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1); c.push(v); if (v < min) min = v } if (min > max) return max + 1; p2 = p; p = c }
  return p[b.length]
}
function motVs(q: string, m: string, dernier: boolean): number {
  if (m === q) return 1
  if (m.startsWith(q)) return dernier || q.length > 3 ? 0.86 - Math.min(0.2, (m.length - q.length) * 0.02) : 0.55
  if (q.length > 3 && m.includes(q)) return 0.55
  if (q.length > 3) { const a = phonetique(q), b = phonetique(m); if (a.length > 2 && a === b) return 0.74; if (dernier && a.length > 3 && b.startsWith(a)) return 0.6 }
  if (q.length > 3) { const max = q.length > 7 ? 2 : 1, d = distance(q, m, max); if (d <= max) return 0.72 - d * 0.14; if (m.length > q.length) { const e = distance(q, m.slice(0, q.length), max); if (e <= max) return 0.6 - e * 0.14 } }
  return 0
}
export class Moteur { constructor(public entrees: Entree[]) {}
  /** Recherche exacte d'abord ; si peu de choses répondent, on croise le nom avec la catégorie et la région, puis on accepte un mot sans correspondance. */
  chercher(texte: string, n = 24, filtre?: (e: Entree) => boolean): Resultat[] {
    const l = this.strict(texte, n, filtre), entiers = mots(texte), q = entiers.filter((m) => !/^(droit|gauche)e?$/.test(m)); if (l.length >= 5 || q.length < 2) return l
    const vus = new Set(l.map((x) => x.e.type + x.e.id + (x.e.relief ?? ''))), ajout: Resultat[] = []
    for (const e of this.entrees) { if (!e.large || (filtre && !filtre(e)) || vus.has(e.type + e.id)) continue; let s = 0, nom = 0; for (const m of q) { let b = 0; for (const x of e.large) { const v = motVs(m, x, false); if (v > b) b = v } if (b < 0.7) { s = 0; break } s += b; if (e.cles[0].m.some((x) => motVs(m, x, false) >= 0.7)) nom++ } if (s) ajout.push({ e, score: (s / q.length) * 0.5 + (nom / q.length) * 0.12 + e.poids, via: null }) }
    ajout.sort((a, b) => b.score - a.score || a.e.nom.length - b.e.nom.length); const r = [...l, ...ajout].slice(0, n); if (r.length) return r
    const p = new Map<string, Resultat & { n: number }>(); for (const m of q) if (m.length > 3) for (const x of this.strict(m, 40, filtre)) { if (x.score < 0.8) continue; const c = x.e.type + x.e.id + (x.e.relief ?? ''), y = p.get(c); if (y) { y.n++; y.score += x.score } else p.set(c, { ...x, n: 1 }) }
    return [...p.values()].sort((a, b) => b.n - a.n || b.score - a.score).slice(0, Math.min(n, 8)).map(({ e, score, via }) => ({ e, score: (score * 0.5) / q.length, via }))
  }
  private strict(texte: string, n: number, filtre?: (e: Entree) => boolean): Resultat[] {
    let q = mots(texte); if (!q.length) return []; let cote: 'r' | 'l' | null = null; const complet = q.join(' '); if (this.entrees.some((e) => e.cles.some((c) => c.m.length === q.length && c.m.join(' ') === complet))) return this.classer(q, null, n, filtre)
    if (q.length > 1) { const d = q.findIndex((m) => m === 'droite' || (m === 'droit' && q.indexOf(m) === q.length - 1)), g = q.findIndex((m) => m === 'gauche'); if (g >= 0) { cote = 'l'; q = q.filter((_, i) => i !== g) } else if (d > 0) { cote = 'r'; q = q.filter((_, i) => i !== d) } }
    return this.classer(q, cote, n, filtre)
  }
  private classer(q: string[], cote: 'r' | 'l' | null, n: number, filtre?: (e: Entree) => boolean): Resultat[] {
    const phrase = q.join(' '), out: Resultat[] = []
    for (const e of this.entrees) {
      if (filtre && !filtre(e)) continue
      let best = 0, via: string | null = null
      for (const c of e.cles) {
        let s = 0; for (let i = 0; i < q.length; i++) { let b = 0; for (const m of c.m) { const v = motVs(q[i], m, i === q.length - 1); if (v > b) b = v; if (b === 1) break } if (!b) { s = 0; break } s += b }
        if (!s) continue; s /= q.length; const plein = c.m.join(' '); if (plein === phrase) s += 0.6; else if (plein.startsWith(phrase)) s += 0.22; s -= Math.min(0.22, Math.max(0, c.m.length - q.length) * 0.035); s *= c.k; if (s > best) { best = s; via = c === e.cles[0] ? null : c.t }
      }
      if (best > 0.3) out.push({ e: cote && e.pair ? { ...e, id: e.id.replace(/-[rl]$/, '') + '-' + cote } : e, score: best + e.poids, via })
    }
    return out.sort((a, b) => b.score - a.score || a.e.nom.length - b.e.nom.length).slice(0, n)
  }
}
const NATURE: Record<string, string> = { muscles: 'muscle', squelette: 'os', nerfs: 'nerf', arteres: 'artère vaisseau', veines: 'veine vaisseau', tendons: 'ligament tendon', articulations: 'articulation' }
/** Un mot-clé ne passe pas devant un sujet dont c'est le nom (« infarctus ») ; un sigle, lui, vaut un nom (« SEP », « LCA »). */
const motsCles = (t: string) => [{ t, m: mots(t), k: 0.9 }, ...t.split(' ').filter(Boolean).map((x) => ({ t: x, m: mots(x), k: /^[A-Z][A-Z0-9-]+$/.test(x) ? 0.99 : 0.56 }))]
export function construire(atlas: Atlas, sv: Savoir, extra: { type: TypeEntree; id: string; nom: string; categorie: string; syn?: string[]; /** mots-clés secondaires, séparés par des espaces */ cles?: string }[] = [], reliefs: Reliefs = {}): Moteur {
  const cle = (t: string, k = 1) => ({ t, m: mots(t), k }), L: Entree[] = [], grandes = new Set(['genou', 'main', 'pied'])
  for (const c of atlas.concepts) {
    if (!c.sids.length) continue; const s = atlas.structures[c.sids[0]], f = sv.fiche(c.i), vol = Math.hypot(...s.max.map((v, i) => v - s.min[i])), court = c.fr.replace(/^(Muscles?|Os|Nerf|Artère|Veine|Glande|Ligament) /, '')
    L.push({ type: 'structure', id: atlas.idDe(c.sids.find((k) => atlas.structures[k].cote !== 'l') ?? c.sids[0]), nom: c.fr, categorie: atlas.systemes[c.sys].fr, region: c.reg.length ? atlas.regions[c.reg[c.reg.length > 1 && atlas.regions[c.reg[0]].par < 0 ? 1 : 0]].fr : '', sid: c.sids[0], pair: s.cote !== 'm', poids: Math.min(0.1, vol * 0.18) + (f && !f.g ? 0.05 : 0) - (c.sys === atlas.sys('peau') ? 0.03 : 0), cles: [cle(c.fr), ...(court !== c.fr ? [cle(court, 1.02)] : []), ...c.syn.map((x) => cle(x, 0.99)), ...(SYNONYMES[c.id] ?? []).map((x) => cle(x, 0.99)), ...(c.la ? [cle(c.la, 0.9)] : []), cle(c.en, 0.88)], large: mots([c.fr, ...c.syn, NATURE[atlas.systemes[c.sys].id] ?? '', atlas.systemes[c.sys].fr, ...c.reg.map((r) => atlas.regions[r].fr)].join(' ')) })
  }
  for (const g of sv.groupes) L.push({ type: 'groupe', id: g.id, nom: g.fr, categorie: { muscles: 'Groupe musculaire', articulation: 'Articulation', os: 'Ensemble osseux', organe: 'Organe', vaisseau: 'Vaisseaux', nerf: 'Nerfs' }[g.type] ?? 'Groupe', region: atlas.regions[g.reg].fr, poids: 0.17, cles: [cle(g.fr), ...g.syn.map((x) => cle(x, 1.01))] })
  const syn: Record<string, string[]> = { poplite: ['arrière du genou', 'région poplitée', 'creux du genou'], cuisse: ['cuisses', 'région de la cuisse'], abdomen: ['ventre'], nuque: ['arrière du cou'], 'avant-bras': ['avant bras'], mollet: ['mollets'], fessiere: ['fesses', 'fessier'], tete: ['tête'], plante: ['voûte plantaire'], lombaire: ['bas du dos', 'reins région'], thorax: ['poitrine', 'torse'] }
  for (const r of atlas.regions) L.push({ type: 'region', id: r.id, nom: r.id === 'poplite' ? 'Région poplitée' : r.id === 'cuisse' ? 'Région de la cuisse' : r.fr, categorie: 'Région', region: r.par >= 0 ? atlas.regions[r.par].fr : '', poids: grandes.has(r.id) ? 0.08 : 0.12, cles: [cle(r.fr), ...[...(syn[r.id] ?? []), ...(SYNONYMES[r.id] ?? [])].map((x) => cle(x, 1.03))] })
  for (const s of atlas.systemes) if (s.id !== 'attaches') L.push({ type: 'systeme', id: s.id, nom: s.fr, categorie: 'Système', region: '', poids: 0.15, cles: [cle(s.fr), ...(SYNONYMES[s.id] ?? []).map((x) => cle(x, 0.99))] })
  for (const x of extra) L.push({ type: x.type, id: x.id, nom: x.nom, categorie: x.categorie, region: '', poids: 0.1, cles: [cle(x.nom), ...(x.syn ?? []).map((y) => cle(y, 0.99)), ...(x.cles ? motsCles(x.cles) : [])] })
  const noms = new Set(atlas.concepts.map((c) => normaliser(c.fr)))
  for (const [id, l] of Object.entries(reliefs)) { const c = atlas.parId.get(id); if (!c?.sids.length) continue; const s = atlas.structures[c.sids[0]], os = atlas.systemes[c.sys].id === 'squelette', vus = new Set<string>(); for (const [fr, la] of l) { if (vus.has(fr) || noms.has(normaliser(fr))) continue; vus.add(fr); L.push({ type: 'relief', id: atlas.idDe(c.sids.find((k) => atlas.structures[k].cote !== 'l') ?? c.sids[0]), relief: cleRelief(fr), nom: fr, categorie: os ? 'Relief osseux' : 'Partie', region: c.fr, sid: c.sids[0], pair: s.cote !== 'm', poids: 0.03, cles: [cle(fr), ...(la ? [cle(la, 0.96)] : [])] }) } }
  return new Moteur(L)
}
