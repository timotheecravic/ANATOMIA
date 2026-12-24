/** Base de connaissances : textes rédigés, groupes composites, relations dérivées du catalogue. */
import { BASE, type Atlas, type Concept } from './atlas'
export interface Fiche { s?: string; d?: string; f?: string; o?: string; t?: string; n?: string; v?: string; a?: string; /** trajet */ p?: string; /** territoire irrigué ou drainé */ z?: string; /** moteur */ m?: string; /** sensitif */ e?: string; /** variation courante */ y?: string; /** type de circulation : 1 générale, 2 pulmonaire, 3 coronaire, 4 cérébrale, 5 porte */ k?: number; /** texte générique construit depuis la hiérarchie */ g?: 1 }
export interface GroupeComp { id: string; fr: string; type: string; reg: number; syn: string[]; membres: number[]; s: string; d: string }
/** Action musculaire : les muscles qui la produisent, ceux qui aident, et l'action opposée (ou une explication quand aucun muscle ne s'y oppose). */
export interface Action { id: string; nom: string; opp: number | string; pr: number[]; ai: number[] }
export class Savoir {
  actions: Action[]; parMuscle = new Map<number, number[]>()
  groupes: GroupeComp[]; parId = new Map<string, GroupeComp>(); parConcept = new Map<number, GroupeComp[]>()
  constructor(private b: { t: Fiche[]; c: number[]; g: any[][]; x?: any[][] }) { this.actions = (b.x ?? []).map((x) => ({ id: x[0], nom: x[1], opp: x[2], pr: x[3], ai: x[4] })); this.actions.forEach((a, i) => { for (const c of new Set([...a.pr, ...a.ai])) (this.parMuscle.get(c) ?? this.parMuscle.set(c, []).get(c)!).push(i) }); this.groupes = b.g.map((g) => ({ id: g[0], fr: g[1], type: g[2], reg: g[3], syn: g[4], membres: g[5], s: g[6], d: g[7] })); for (const g of this.groupes) { this.parId.set(g.id, g); for (const m of g.membres) (this.parConcept.get(m) ?? this.parConcept.set(m, []).get(m)!).push(g) } }
  fiche(c: number): Fiche | null { const i = this.b.c[c]; return i >= 0 ? this.b.t[i] : null }
}
let p: Promise<Savoir> | null = null
export const chargerSavoir = () => (p ??= fetch(`${BASE}data/fiches.json`).then((r) => { if (!r.ok) throw new Error('Fiches indisponibles'); return r.json() }).then((b) => new Savoir(b)).catch((e) => { p = null; throw e }))
const net = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
/** Rôle d'un muscle dans chacune de ses actions : agonistes, synergistes (muscles qui aident) et antagonistes. */
export interface RoleMuscle { action: Action; principal: boolean; avec: number[]; aides: number[]; contre: number[]; note: string }
export function roles(sv: Savoir, c: number): RoleMuscle[] {
  return (sv.parMuscle.get(c) ?? []).map((i) => { const a = sv.actions[i], o = typeof a.opp === 'number' ? sv.actions[a.opp] : null; return { action: a, principal: a.pr.includes(c), avec: a.pr.filter((x) => x !== c), aides: a.ai.filter((x) => x !== c), contre: o ? o.pr.filter((x) => x !== c) : [], note: typeof a.opp === 'string' ? a.opp : '' } }).sort((x, y) => +y.principal - +x.principal)
}
/** Type de circulation et sens du sang. */
export const CIRCULATION: Record<number, string> = { 1: 'Circulation générale', 2: 'Circulation pulmonaire', 3: 'Circulation du cœur (coronaire)', 4: 'Circulation du cerveau', 5: 'Circulation porte, vers le foie' }
export const sensDuSang = (artere: boolean, k: number) => (artere ? (k === 2 ? 'Du cœur vers les poumons, avec du sang pauvre en oxygène' : 'Du cœur vers les organes, avec du sang riche en oxygène') : k === 2 ? 'Des poumons vers le cœur, avec du sang riche en oxygène' : k === 5 ? 'De la digestion vers le foie, avec du sang chargé en nutriments' : 'Des organes vers le cœur, avec du sang pauvre en oxygène')
export interface Relations { attaches: { o: number[]; t: number[] }; os: number[]; voisins: number[]; groupes: GroupeComp[]; nerfs: number[]; vaisseaux: number[]; muscles: number[]; parent: number; enfants: number[]; /** muscles commandés par un nerf, structures irriguées par un vaisseau */ servis: number[] }
/** « artères radiale et ulnaire » → « artère radiale, artère ulnaire », pour reconnaître chaque nom. */
export const deplier = (t: string) => t.replace(/\b(arteres|nerfs|veines) ([a-z' -]+(?:, [a-z' -]+)*) et ([a-z' -]+)/g, (_, w: string, l: string, d: string) => [...l.split(', '), d].map((x) => `${w.slice(0, -1)} ${x.trim()}`).join(', '))
const cache = new Map<number, Relations>()
/** Relations d'une structure : tout vient du catalogue (attaches, contacts mesurés) ou de noms cités dans sa fiche. */
export function relations(atlas: Atlas, sv: Savoir, sid: number): Relations {
  const vu = cache.get(sid); if (vu && atlas.complet) return vu
  const s = atlas.structures[sid], c = atlas.concepts[s.c], f = sv.fiche(s.c), sys = (k: number) => atlas.systemes[atlas.structures[k].sys].id, uniq = (a: number[]) => [...new Set(a)]
  const meme = (k: number) => { const t = atlas.structures[k]; return t.cote === 'm' || s.cote === 'm' || t.cote === s.cote }
  const att = atlas.structures.filter((a) => a.attache && a.c === s.c && meme(a.sid)), os = uniq(att.map((a) => a.attache!.os).filter((x) => x >= 0)).flatMap((i) => atlas.concepts[i].sids.filter(meme)).slice(0, 12)
  const citer = (txt: string | undefined, ids: string[]) => { if (!txt) return []; const t = deplier(net(txt)), out: number[] = []; for (const x of atlas.concepts) { if (!ids.includes(atlas.systemes[x.sys].id) || x.fr.length < 9) continue; const n = net(x.fr).replace(/ \(.*\)/, ''); if (t.includes(n) && !/[a-z]/.test(t[t.indexOf(n) + n.length] ?? ' ')) out.push(...x.sids.filter(meme)) } return out }
  const cle = net(c.fr).replace(/ \(.*\)/, ''), champ = sys(sid) === 'nerfs' ? 'n' : ['arteres', 'veines'].includes(sys(sid)) ? 'v' : null, servis = !champ || c.fr.length < 9 ? [] : atlas.concepts.filter((x) => { const txt = sv.fiche(x.i)?.[champ]; if (!txt || !x.sids.length) return false; const t = deplier(net(txt)), i = t.indexOf(cle); return i >= 0 && !/[a-z]/.test(t[i + cle.length] ?? ' ') }).flatMap((x) => x.sids.filter(meme)).slice(0, 24)
  const vois = s.vois.filter((k) => atlas.structures[k].c >= 0 && sys(k) !== 'attaches' && !['peau', 'graisse', 'cavites'].includes(sys(k)) && (sys(sid) !== 'peau' || meme(k)))
  const muscles = sys(sid) === 'squelette' ? uniq(atlas.structures.filter((a) => a.attache && a.attache.os === s.c && a.c >= 0 && meme(a.sid)).flatMap((a) => atlas.concepts[a.c].sids.filter(meme))) : []
  const r: Relations = { attaches: { o: att.filter((a) => a.attache!.bout === 'o').map((a) => a.sid), t: att.filter((a) => a.attache!.bout === 'e').map((a) => a.sid) }, os, voisins: vois.slice(0, 16), groupes: sv.parConcept.get(s.c) ?? [], nerfs: uniq(citer(f?.n, ['nerfs'])).slice(0, 6), vaisseaux: uniq(citer(f?.v, ['arteres', 'veines'])).slice(0, 8), muscles, parent: c.par >= 0 ? (atlas.concepts[c.par].sids.find(meme) ?? -1) : -1, enfants: atlas.concepts.filter((x) => x.par === c.i).flatMap((x) => x.sids.filter(meme)).slice(0, 20), servis }
  if (cache.size > 400) cache.clear()
  cache.set(sid, r); return r
}
/** Classement interne de fiabilité (cahier §42). */
export function niveau(c: Concept, f: Fiche | null): { code: 'doc' | 'modele' | 'construit' | 'valider'; texte: string } {
  if (c.src === 3) return { code: 'construit', texte: 'Forme reconstruite par Anatomia à partir de descriptions générales : illustration pédagogique.' }
  if (c.derive) return { code: 'construit', texte: 'Forme découpée ou recalée par Anatomia à partir de modèles identifiés : les limites sont indicatives.' }
  if (!f || f.g) return { code: 'valider', texte: 'Modèle issu d’une source identifiée ; texte générique, à compléter.' }
  return { code: 'modele', texte: 'Modèle issu d’une source identifiée ; texte rédigé à partir des connaissances anatomiques courantes, sans validation médicale indépendante.' }
}
export const SOURCES = ['Z-Anatomy — CC BY-SA 4.0 (Gauthier Kervyn, Marcin Zielinski, Lluis Vinent et contributeurs)', 'BodyParts3D — The Database Center for Life Science — CC BY 4.0', 'HuBMAP / Human Reference Atlas — CC BY 4.0', 'Anatomia — modélisation originale, CC BY-SA 4.0']
