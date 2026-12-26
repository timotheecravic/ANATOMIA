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
const ENVELOPPE = /^(articular-capsule|.*bursa|zona-orbicularis|pleura|greater-omentum|lesser-omentum|mesocolon|platysma$|investing|spinal-dura|pericardium|peritoneum)/
export function cibleDe(atlas: Atlas, sv: Savoir, id: string, cote: 'r' | 'l' | null = null): Cible | null {
  const att = atlas.sys('attaches'), at = id.startsWith('s:') ? -1 : id.indexOf('@'); if (at > 0) return cibleDe(atlas, sv, id.slice(0, at), id.slice(at + 1) as 'r' | 'l') // « femur@r » : un seul côté
  // un ou plusieurs systèmes entiers, d'un seul côté si besoin (« s:muscles@r+nerfs ») ; les grandes enveloppes, qui cacheraient le reste, n'en font pas partie
  if (id.startsWith('s:')) { const D = new Map(id.slice(2).split('+').map((k) => { const [n, c] = k.split('@'); return [atlas.sys(n), c] as const })), S = [...D.keys()], sids = atlas.structures.filter((s) => s.c >= 0 && D.has(s.sys) && (!D.get(s.sys) || s.cote === D.get(s.sys) || s.cote === 'm') && !ENVELOPPE.test(atlas.concepts[s.c].id)).map((s) => s.sid); return sids.length ? { id, nom: atlas.systemes[S[0]].fr, cote: 'm', sids, ok: sids, concept: atlas.structures[sids[0]].c, fiche: null, texte: '' } : null }
  if (id.startsWith('g:')) {
    const g = sv.parId.get(id.slice(2)); if (!g) return null; const tous = g.membres.flatMap((i) => atlas.concepts[i].sids).filter((s) => atlas.structures[s].sys !== att), lat = tous.some((s) => atlas.structures[s].cote === 'r') && tous.every((s) => atlas.structures[s].cote !== 'm'), c = lat && cote ? cote : 'm', sids = c === 'm' ? tous : tous.filter((s) => atlas.structures[s].cote === c); if (!sids.length) return null
    return { id, nom: avecCote(COURTS[id] ?? g.fr, c), cote: c, sids, ok: sids, concept: g.membres[0], fiche: null, texte: [g.s, g.d].filter(Boolean).join(' ') }
  }
  const c = atlas.parId.get(id); if (!c?.sids.length) return null; const lat = c.sids.some((s) => atlas.structures[s].cote === 'r') && c.sids.some((s) => atlas.structures[s].cote === 'l'), k = lat && cote ? cote : 'm', sids = k === 'm' ? c.sids : c.sids.filter((s) => atlas.structures[s].cote === k), f = sv.fiche(c.i), seul = atlas.structures[sids[0]].cote
  const enf = atlas.concepts.filter((x) => x.par === c.i).flatMap((x) => x.sids.filter((s) => k === 'm' || atlas.structures[s].cote === k)); return { id, nom: avecCote(c.fr, lat ? k : seul), cote: k, sids, ok: [...new Set([...sids, ...enf])], concept: c.i, fiche: f, texte: [f?.s, f?.f ?? (f?.a && `Action : ${f.a[0].toLowerCase()}${f.a.slice(1)}.`)].filter(Boolean).join(' ') }
}
const lateral = (atlas: Atlas, sv: Savoir, id: string) => { const c = cibleDe(atlas, sv, id); return !!c && c.sids.some((s) => atlas.structures[s].cote === 'r') && c.sids.some((s) => atlas.structures[s].cote === 'l') }
/** Subdivisions répétitives ou impossibles à distinguer d'une voisine de même nom : jamais interrogées. */
const TROP_FIN = /^(Rameaux?|Branches?|Division|Réseau|Muqueuse|Artère segmentaire|Bronche segmentaire|Segment |Veine cardiaque tributaire|Gyrus et sillon|Racine (antérieure|postérieure) du nerf cutané|Processus latéral du cartilage|Cellules osseuses|Nœuds? lymphatiques?(?! (poplités|cubitaux|mastoïdiens|cœliaques|appendiculaires|intercostaux)$))|\((partie|branche) |^Capsules? articulaires? .*interphalangienne|^(Artères?|Veines?) .*(poumon|gyrus|sillon)/
/** Le nom dit déjà l'action : « extenseur du petit doigt ». */
const NOM_PARLANT = /(abduct|adduct|fl[ée]chiss|extens|[ée]l[ée]vat|abaiss|supinat|pronat|oppos|tenseur|constrict|sphincter|corrugat|dilatat)/i
const VERBES = 'élev abaiss ferm tir tourn inclin particip stabilis écart rapproch aid resserr ramèn oppos plaqu avanc amorc protèg détend amèn pliss élargi tend étend soutien renseign accompagn'.split(' ')
/** Met les verbes au pluriel ou au singulier, pour que l'accord ne trahisse pas la bonne réponse. */
export function accorder(t: string, pluriel: boolean): string {
  return t.replace(/(?<![a-zà-ÿœ’])([A-Za-zÀ-ÿ]+)(?![a-zà-ÿœ])/g, (m) => {
    const b = m.toLowerCase(), maj = m[0] !== m[0].toLowerCase(), rend = (x: string) => (maj ? x[0].toUpperCase() + x.slice(1) : x)
    if (pluriel) { if (/^(fléchit|élargit)$/.test(b)) return rend(b.replace(/t$/, 'ssent')); if (/^(étend|détend|tend)$/.test(b)) return rend(b + 'ent'); if (b === 'soutient') return rend('soutiennent'); if (/e$/.test(b) && VERBES.some((v) => b === v + 'e' || b === v.replace(/e(?=.$)/, 'è') + 'e')) return rend(b + 'nt') }
    else { if (/^(fléchissent|élargissent)$/.test(b)) return rend(b.replace(/ssent$/, 't')); if (/^(étendent|détendent|tendent)$/.test(b)) return rend(b.slice(0, -3)); if (b === 'soutiennent') return rend('soutient'); if (/ent$/.test(b) && VERBES.some((v) => b === v + 'ent' || b === v.replace(/e(?=.$)/, 'è') + 'ent')) return rend(b.slice(0, -2)) }
    return m
  })
}
const cles = (t: string) => new Set(t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z]+/).filter((m) => m.length > 3 && !/^(avec|dans|pour|toutes|positions|aide|participe|legerement|force|vers|cote)$/.test(m)).map((m) => m.replace(/^(etend|extens).*/, 'exten').replace(/^(flech|flex).*/, 'flex').replace(/^(elev).*/, 'elev').replace(/^(ecart|abduc).*/, 'abduc').replace(/^(rapproch|ramen|adduc).*/, 'adduc').replace(/^(tourn|rotat).*/, 'rotat').replace(/(ent|es|e|s)$/, '')))
/** Part des mots de « a » présents dans « b ». */
const inclus = (a: string, b: string) => { const x = cles(a), y = cles(b); let n = 0; for (const m of x) if (y.has(m)) n++; return x.size ? n / x.size : 0 }
export type Niveau = 'essentiel' | 'complet'
/** Identifiants interrogés pour un thème. Le niveau complet ajoute toutes les structures qui ont une fiche rédigée et une taille suffisante. */
export function vivier(atlas: Atlas, sv: Savoir, t: Theme, niveau: Niveau): string[] {
  const l = t.essentiels.split(' ').filter((id) => cibleDe(atlas, sv, id)); if (niveau === 'essentiel') return l
  const vus = new Set(l), r = t.region ? atlas.regParId.get(t.region) : null, regs = r ? new Set([r.i, ...(r.par >= 0 ? [r.par] : [])]) : null
  for (const c of atlas.concepts) { if (vus.has(c.id) || !c.sids.length || c.inconstant || TROP_FIN.test(c.fr)) continue; const f = sv.fiche(c.i); if (!f || f.g || !f.s) continue; const s = atlas.structures[c.sids[0]]; if (Math.hypot(...s.max.map((v, i) => v - s.min[i])) < 0.012) continue; if (t.sys ? t.sys.includes(atlas.systemes[c.sys].id) : ['muscles', 'squelette', 'articulations'].includes(atlas.systemes[c.sys].id) && c.reg.some((x) => regs!.has(x) || regs!.has(atlas.regions[x].par))) l.push(c.id) } return l
}
export interface Demande { theme: string; /** quiz d'un cours : structures vues pendant ce cours */ pool?: string[]; n: number; niveau: Niveau; types: TypeQ[]; graine: number; /** clés à reprendre telles quelles (révision des erreurs) */ cles?: string[]; /** question sur une animation, fournie par la bibliothèque de mouvements */ mouvement?: (r: () => number, id?: string) => Question | null }
const CONS: Record<TypeQ, string> = { trouver: 'Touchez la structure sur le modèle.', nommer: 'Comment s’appelle la structure en couleur ?', savoir: 'Choisissez la bonne réponse.', action: 'Choisissez la bonne réponse.', nerf: 'Choisissez la bonne réponse.', mouvement: '', fiche: 'Rappelez-vous son nom et son rôle, puis retournez la carte.' }
/** Reconstruit une question depuis sa clé : « type|identifiant|côté|thème ». */
export function questionDe(atlas: Atlas, sv: Savoir, cle: string, r: () => number, niveau: Niveau = 'essentiel'): Question | null {
  const [type, id, ct, th] = cle.split('|') as [TypeQ, string, string, string], t = theme(th) ?? THEMES[1], cote = ct === 'r' || ct === 'l' ? ct : null
  if (type === 'savoir') { const s = SAVOIRS[+id]; if (!s) return null; const c = cibleDe(atlas, sv, s[1]); if (!c) return null; const T = theme(s[2]) ?? t, nom = (x: string) => cibleDe(atlas, sv, x)?.nom, l = melanger([c.nom, ...melanger(s[3].split(' '), r).map(nom).filter((x): x is string => !!x && x !== c.nom).slice(0, 3)], r); return { cle, type, titre: s[0], consigne: ct === '3' ? CONS.trouver : CONS.savoir, cible: c, choix: ct === '3' ? [] : l, bonne: l.indexOf(c.nom), explication: c.texte, theme: T, toucher: ct === '3' } }
  const c = cibleDe(atlas, sv, id, cote); if (!c) return null; const base = { cle, type, consigne: CONS[type], cible: c, explication: c.texte, theme: t, toucher: type === 'trouver' }
  if (type === 'trouver') return { ...base, titre: `Sélectionnez ${avecArticle(c.nom)}`, choix: [], bonne: -1 }
  if (type === 'fiche') return { ...base, titre: 'Quelle est cette structure ?', choix: [], bonne: -1 }
  const V = vivier(atlas, sv, t, niveau), leurres = (f: (x: Cible) => string | undefined, vrai: string, faux: (v: string) => boolean = () => false, n = 3) => { const y0 = atlas.concepts[c.concept].sys, p0 = c.sids.reduce((a, s) => a + atlas.structures[s].ctr[1], 0) / c.sids.length, out: string[] = []; const L = melanger(V.length > 6 ? V : [...V, ...vivier(atlas, sv, t, 'complet')], r).map((x) => cibleDe(atlas, sv, x, cote)).filter((x): x is Cible => !!x && x.id !== id).map((x) => ({ x, d: (atlas.concepts[x.concept].sys === y0 ? 0 : 0.6) + Math.abs(x.sids.reduce((a, s) => a + atlas.structures[s].ctr[1], 0) / x.sids.length - p0) * 0.8 + r() * 0.25 })).sort((a, b) => a.d - b.d); for (const { x } of L) { const v = f(x); if (v && !vrai.includes(v) && !v.includes(vrai) && !faux(v) && !out.includes(v)) out.push(v); if (out.length === n) break } return out }
  if (type === 'nommer') { const l = melanger([c.nom, ...leurres((x) => x.nom, c.nom)], r); return l.length < 3 ? null : { ...base, titre: CONS.nommer, consigne: 'Tournez le modèle pour mieux voir.', choix: l, bonne: l.indexOf(c.nom) } }
  const court = (s?: string) => s?.replace(/\s*\([^)]*\)/g, '').split(/[;.]/)[0].trim()
  if (type === 'action') { if (NOM_PARLANT.test(c.nom)) return null; const pl = /^m|^f/.test(genre(c.nom) ?? '') && genre(c.nom)?.endsWith('p'), dire = (s?: string) => { const x = court(s); return x && accorder(x, !!pl) }, v = dire(c.fiche?.a), tout = c.fiche?.a ?? ''; if (!v) return null; const l = melanger([v, ...leurres((x) => dire(x.fiche?.a), v, (x) => inclus(x, tout) > 0.6 || inclus(v, x) > 0.6)], r); return l.length < 3 ? null : { ...base, titre: `Que ${pl ? 'font' : 'fait'} ${avecArticle(sansCote(c.nom))} ?`, choix: l, bonne: l.indexOf(v) } }
  if (type === 'nerf') { const v = court(c.fiche?.n)?.split(',')[0]; if (!v || !/^Nerf/.test(v)) return null; const l = melanger([v, ...leurres((x) => { const y = court(x.fiche?.n)?.split(',')[0]; return y && /^Nerf/.test(y) ? y : undefined }, v, (x) => x.split(/ et |, /).some((y) => (c.fiche!.n ?? '').toLowerCase().includes(y.toLowerCase().replace(/^nerfs? /, ''))))], r); return l.length < 3 ? null : { ...base, titre: `Quel nerf commande ${avecArticle(sansCote(c.nom))} ?`, choix: l, bonne: l.indexOf(v) } }
  return null
}
export function creerQuestions(atlas: Atlas, sv: Savoir, d: Demande): Question[] {
  const r = hasard(d.graine), out: Question[] = [], vues = new Set<string>(), ajouter = (cle: string) => { if (vues.has(cle)) return false; const q = cle.startsWith('mouvement|') ? (d.mouvement?.(r, cle.split('|')[1]) ?? null) : questionDe(atlas, sv, cle, r, d.niveau); if (!q || (q.type !== 'savoir' && out.some((x) => x.cible.id === q.cible.id && x.type === q.type))) return false; vues.add(cle); out.push(q); return true }
  if (d.cles) { for (const c of melanger(d.cles, r)) { if (out.length >= d.n) break; ajouter(c) } return out }
  // un cours interroge ses propres structures, rangées sous le thème de leur système pour l'affichage
  const range = new Map<string, string[]>(); for (const id of d.pool ?? []) { const c = cibleDe(atlas, sv, id), y = c && atlas.systemes[atlas.structures[c.sids[0]].sys].id, t = y && THEMES.find((x) => x.type === 'systeme' && (x.sys!.includes(y) || (y === 'genital' && x.id === 'organes'))); if (c?.texte && t) range.set(t.id, [...(range.get(t.id) ?? []), id]) }
  const T = range.size ? [...range.keys()].map((k) => theme(k)!) : d.theme === 'tout' ? THEMES.filter((t) => t.type === 'systeme') : [theme(d.theme) ?? THEMES[1]], viviers = T.map((t) => melanger(range.get(t.id) ?? vivier(atlas, sv, t, d.niveau), r)), types = d.types.length ? d.types : (['trouver', 'nommer'] as TypeQ[])
  for (let i = 0, essais = 0; out.length < d.n && essais < d.n * 40; essais++) {
    const k = essais % T.length, t = T[k], type = types[i % types.length]
    if (type === 'mouvement') { const q = d.mouvement?.(r); if (!q || ajouter(q.cle)) i++; continue }
    if (type === 'savoir') { const l = SAVOIRS.map((s, n) => ({ s, n })).filter(({ s, n }) => (range.size ? d.pool!.includes(s[1]) : d.theme === 'tout' || s[2] === t.id || (t.type === 'region' && t.essentiels.split(' ').includes(s[1]))) && !out.some((q) => q.cle.startsWith(`savoir|${n}|`))); if (l.length && ajouter(`savoir|${l[Math.floor(r() * l.length)].n}|${r() < 0.45 ? '3' : 'c'}|${t.id}`)) i++; else if (!l.length) i++; continue }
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
