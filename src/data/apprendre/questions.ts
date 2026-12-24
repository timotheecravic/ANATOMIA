/** Fabrique des questions à partir du catalogue et des fiches. Aucune dépendance à l'affichage : testé seul. */
import { avecCote, genre, type Atlas } from '@/data/atlas'
import type { Fiche, Savoir } from '@/data/fiches'
import { SAVOIRS } from './savoirs'
import { THEMES, theme, type Theme } from './themes'
export type TypeQ = 'trouver' | 'nommer' | 'savoir' | 'action' | 'nerf' | 'fiche' | 'mouvement'
export interface Cible { id: string; nom: string; cote: 'r' | 'l' | 'm'; /** pièces à montrer */ sids: number[]; /** pièces acceptées comme bonne réponse */ ok: number[]; concept: number; fiche: Fiche | null; texte: string }
export interface Question { cle: string; type: TypeQ; titre: string; consigne: string; cible: Cible; choix: string[]; bonne: number; explication: string; theme: Theme; /** réponse donnée en touchant le modèle */ toucher: boolean; mouvement?: string }
export const hasard = (g: number) => () => ((g = (g + 0x6d2b79f5) | 0), ((g = Math.imul(g ^ (g >>> 15), 1 | g)), (g = (g + Math.imul(g ^ (g >>> 7), 61 | g)) ^ g), ((g ^ (g >>> 14)) >>> 0) / 4294967296))
export const melanger = <T,>(l: T[], r: () => number) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const VOY = /^[aeiouyàâéèêëîïôœùûh]/i
/** « Muscle sartorius droit » → « le muscle sartorius droit ». */
export function avecArticle(nom: string): string { const g = genre(nom), n = /^[A-ZÀ-Ü][a-zà-ü]/.test(nom) && !/^(L\d|T\d|C\d)/.test(nom) ? nom[0].toLowerCase() + nom.slice(1) : nom; return g === 'mp' || g === 'fp' ? `les ${n}` : VOY.test(n) && !/^(hamat|hallux|haut|huit)/.test(n) ? `l’${n}` : `${g === 'f' ? 'la' : 'le'} ${n}` }
/** Nom court dans une question. */
const COURTS: Record<string, string> = { 'g:foie': 'Foie', 'g:colon': 'Côlon', 'g:coeur': 'Cœur' }
const sansCote = (n: string) => n.replace(/ (droite?s?|gauches?)(?= \(|$)/, '')
/** Construit une cible depuis un identifiant de concept ou de groupe. */
export function cibleDe(atlas: Atlas, sv: Savoir, id: string, cote: 'r' | 'l' | null = null): Cible | null {
  const att = atlas.sys('attaches'); if (id.startsWith('g:')) {
    const g = sv.parId.get(id.slice(2)); if (!g) return null; const tous = g.membres.flatMap((i) => atlas.concepts[i].sids).filter((s) => atlas.structures[s].sys !== att), lat = tous.some((s) => atlas.structures[s].cote === 'r') && tous.every((s) => atlas.structures[s].cote !== 'm'), c = lat && cote ? cote : 'm', sids = c === 'm' ? tous : tous.filter((s) => atlas.structures[s].cote === c); if (!sids.length) return null
    return { id, nom: avecCote(COURTS[id] ?? g.fr, c), cote: c, sids, ok: sids, concept: g.membres[0], fiche: null, texte: [g.s, g.d].filter(Boolean).join(' ') }
  }
  const c = atlas.parId.get(id); if (!c?.sids.length) return null; const lat = c.sids.some((s) => atlas.structures[s].cote === 'r') && c.sids.some((s) => atlas.structures[s].cote === 'l'), k = lat && cote ? cote : 'm', sids = k === 'm' ? c.sids : c.sids.filter((s) => atlas.structures[s].cote === k), f = sv.fiche(c.i), seul = atlas.structures[sids[0]].cote
  const enf = atlas.concepts.filter((x) => x.par === c.i).flatMap((x) => x.sids.filter((s) => k === 'm' || atlas.structures[s].cote === k)); return { id, nom: avecCote(c.fr, lat ? k : seul), cote: k, sids, ok: [...new Set([...sids, ...enf])], concept: c.i, fiche: f, texte: [f?.s, f?.f ?? (f?.a && `Action : ${f.a[0].toLowerCase()}${f.a.slice(1)}.`)].filter(Boolean).join(' ') }
}
const lateral = (atlas: Atlas, sv: Savoir, id: string) => { const c = cibleDe(atlas, sv, id); return !!c && c.sids.some((s) => atlas.structures[s].cote === 'r') && c.sids.some((s) => atlas.structures[s].cote === 'l') }
export type Niveau = 'essentiel' | 'complet'
/** Identifiants interrogés pour un thème. Le niveau complet ajoute toutes les structures qui ont une fiche rédigée et une taille suffisante. */
export function vivier(atlas: Atlas, sv: Savoir, t: Theme, niveau: Niveau): string[] {
  const l = t.essentiels.split(' ').filter((id) => cibleDe(atlas, sv, id)); if (niveau === 'essentiel') return l
  const vus = new Set(l), r = t.region ? atlas.regParId.get(t.region) : null, regs = r ? new Set([r.i, ...(r.par >= 0 ? [r.par] : [])]) : null
  for (const c of atlas.concepts) { if (vus.has(c.id) || !c.sids.length || c.inconstant) continue; const f = sv.fiche(c.i); if (!f || f.g || !f.s) continue; const s = atlas.structures[c.sids[0]]; if (Math.hypot(...s.max.map((v, i) => v - s.min[i])) < 0.012) continue; if (t.sys ? t.sys.includes(atlas.systemes[c.sys].id) : ['muscles', 'squelette', 'articulations'].includes(atlas.systemes[c.sys].id) && c.reg.some((x) => regs!.has(x) || regs!.has(atlas.regions[x].par))) l.push(c.id) } return l
}
export interface Demande { theme: string; n: number; niveau: Niveau; types: TypeQ[]; graine: number; /** clés à reprendre telles quelles (révision des erreurs) */ cles?: string[]; /** question sur une animation, fournie par la bibliothèque de mouvements */ mouvement?: (r: () => number, id?: string) => Question | null }
const CONS: Record<TypeQ, string> = { trouver: 'Touchez la structure sur le modèle.', nommer: 'Comment s’appelle la structure en couleur ?', savoir: 'Choisissez la bonne réponse.', action: 'Choisissez la bonne réponse.', nerf: 'Choisissez la bonne réponse.', mouvement: '', fiche: 'Rappelez-vous son nom et son rôle, puis retournez la carte.' }
/** Reconstruit une question depuis sa clé : « type|identifiant|côté|thème ». */
export function questionDe(atlas: Atlas, sv: Savoir, cle: string, r: () => number, niveau: Niveau = 'essentiel'): Question | null {
  const [type, id, ct, th] = cle.split('|') as [TypeQ, string, string, string], t = theme(th) ?? THEMES[1], cote = ct === 'r' || ct === 'l' ? ct : null
  if (type === 'savoir') { const s = SAVOIRS[+id]; if (!s) return null; const c = cibleDe(atlas, sv, s[1]); if (!c) return null; const T = theme(s[2]) ?? t, nom = (x: string) => cibleDe(atlas, sv, x)?.nom, l = melanger([c.nom, ...melanger(s[3].split(' '), r).map(nom).filter((x): x is string => !!x && x !== c.nom).slice(0, 3)], r); return { cle, type, titre: s[0], consigne: ct === '3' ? CONS.trouver : CONS.savoir, cible: c, choix: ct === '3' ? [] : l, bonne: l.indexOf(c.nom), explication: c.texte, theme: T, toucher: ct === '3' } }
  const c = cibleDe(atlas, sv, id, cote); if (!c) return null; const base = { cle, type, consigne: CONS[type], cible: c, explication: c.texte, theme: t, toucher: type === 'trouver' }
  if (type === 'trouver') return { ...base, titre: `Sélectionnez ${avecArticle(c.nom)}`, choix: [], bonne: -1 }
  if (type === 'fiche') return { ...base, titre: 'Quelle est cette structure ?', choix: [], bonne: -1 }
  const V = vivier(atlas, sv, t, niveau), leurres = (f: (x: Cible) => string | undefined, vrai: string, n = 3) => { const y0 = atlas.concepts[c.concept].sys, p0 = c.sids.reduce((a, s) => a + atlas.structures[s].ctr[1], 0) / c.sids.length, out: string[] = []; const L = melanger(V.length > 6 ? V : [...V, ...vivier(atlas, sv, t, 'complet')], r).map((x) => cibleDe(atlas, sv, x, cote)).filter((x): x is Cible => !!x && x.id !== id).map((x) => ({ x, d: (atlas.concepts[x.concept].sys === y0 ? 0 : 0.6) + Math.abs(x.sids.reduce((a, s) => a + atlas.structures[s].ctr[1], 0) / x.sids.length - p0) * 0.8 + r() * 0.25 })).sort((a, b) => a.d - b.d); for (const { x } of L) { const v = f(x); if (v && !vrai.includes(v) && !v.includes(vrai) && !out.includes(v)) out.push(v); if (out.length === n) break } return out }
  if (type === 'nommer') { const l = melanger([c.nom, ...leurres((x) => x.nom, c.nom)], r); return l.length < 3 ? null : { ...base, titre: CONS.nommer, consigne: 'Tournez le modèle pour mieux voir.', choix: l, bonne: l.indexOf(c.nom) } }
  const court = (s?: string) => s?.replace(/\s*\([^)]*\)/g, '').split(/[;.]/)[0].trim()
  if (type === 'action') { const v = court(c.fiche?.a); if (!v) return null; const l = melanger([v, ...leurres((x) => court(x.fiche?.a), v)], r); return l.length < 3 ? null : { ...base, titre: `Que fait ${avecArticle(sansCote(c.nom))} ?`, choix: l, bonne: l.indexOf(v) } }
  if (type === 'nerf') { const v = court(c.fiche?.n)?.split(',')[0]; if (!v || !/^Nerf/.test(v)) return null; const l = melanger([v, ...leurres((x) => { const y = court(x.fiche?.n)?.split(',')[0]; return y && /^Nerf/.test(y) ? y : undefined }, v)], r); return l.length < 3 ? null : { ...base, titre: `Quel nerf commande ${avecArticle(sansCote(c.nom))} ?`, choix: l, bonne: l.indexOf(v) } }
  return null
}
export function creerQuestions(atlas: Atlas, sv: Savoir, d: Demande): Question[] {
  const r = hasard(d.graine), out: Question[] = [], vues = new Set<string>(), ajouter = (cle: string) => { if (vues.has(cle)) return false; const q = cle.startsWith('mouvement|') ? (d.mouvement?.(r, cle.split('|')[1]) ?? null) : questionDe(atlas, sv, cle, r, d.niveau); if (!q || (q.type !== 'savoir' && out.some((x) => x.cible.id === q.cible.id && x.type === q.type))) return false; vues.add(cle); out.push(q); return true }
  if (d.cles) { for (const c of melanger(d.cles, r)) { if (out.length >= d.n) break; ajouter(c) } return out }
  const T = d.theme === 'tout' ? THEMES.filter((t) => t.type === 'systeme') : [theme(d.theme) ?? THEMES[1]], viviers = T.map((t) => melanger(vivier(atlas, sv, t, d.niveau), r)), types = d.types.length ? d.types : (['trouver', 'nommer'] as TypeQ[])
  for (let i = 0, essais = 0; out.length < d.n && essais < d.n * 40; essais++) {
    const k = essais % T.length, t = T[k], type = types[i % types.length]
    if (type === 'mouvement') { const q = d.mouvement?.(r); if (!q || ajouter(q.cle)) i++; continue }
    if (type === 'savoir') { const l = SAVOIRS.map((s, n) => ({ s, n })).filter(({ s, n }) => (d.theme === 'tout' || s[2] === t.id || (t.type === 'region' && t.essentiels.split(' ').includes(s[1]))) && !out.some((q) => q.cle.startsWith(`savoir|${n}|`))); if (l.length && ajouter(`savoir|${l[Math.floor(r() * l.length)].n}|${r() < 0.45 ? '3' : 'c'}|${t.id}`)) i++; else if (!l.length) i++; continue }
    const v = viviers[k]; if (!v.length) continue; const id = v[essais % v.length === 0 && essais ? Math.floor(r() * v.length) : Math.floor(r() * v.length)], cote = lateral(atlas, sv, id) ? (r() < 0.5 ? 'r' : 'l') : 'm'
    if (ajouter(`${type}|${id}|${cote}|${t.id}`)) i++; else if (essais % 7 === 6) i++
  }
  return out
}
/** Paires à associer : un nom et un fait court, tous différents. */
export function creerPaires(atlas: Atlas, sv: Savoir, th: string, n: number, graine: number): { id: string; nom: string; fait: string; sid: number }[] {
  const r = hasard(graine), T = th === 'tout' ? THEMES.filter((t) => t.type === 'systeme') : [theme(th) ?? THEMES[1]], out: { id: string; nom: string; fait: string; sid: number }[] = []
  for (const id of melanger(T.flatMap((t) => vivier(atlas, sv, t, 'essentiel')), r)) { const c = cibleDe(atlas, sv, id); if (!c || out.some((x) => x.id === id)) continue; const f = c.fiche, g = id.startsWith('g:') ? sv.parId.get(id.slice(2))!.s : null, fait = (g ?? f?.a ?? f?.f ?? f?.s)?.split(/(?<=[a-zé])[;.]/)[0].replace(/\s*\([^)]*\)/g, '').trim(); if (!fait || fait.length < 12 || fait.length > 130 || out.some((x) => x.fait === fait)) continue; const m = c.nom.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[ ,’-]/).filter((w) => w.length > 4), ff = fait.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); if (m.some((w) => ff.includes(w))) continue; out.push({ id, nom: c.nom, fait, sid: c.sids[0] }); if (out.length === n) break }
  return out
}
