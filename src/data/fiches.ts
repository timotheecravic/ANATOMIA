/** Base de connaissances : textes rédigés, groupes composites, relations dérivées du catalogue. */
import { BASE, type Atlas, type Concept } from './atlas'
export interface Fiche { s?: string; d?: string; f?: string; o?: string; t?: string; n?: string; v?: string; a?: string; /** texte générique construit depuis la hiérarchie */ g?: 1 }
export interface GroupeComp { id: string; fr: string; type: string; reg: number; syn: string[]; membres: number[]; s: string; d: string }
export class Savoir {
  groupes: GroupeComp[]; parId = new Map<string, GroupeComp>(); parConcept = new Map<number, GroupeComp[]>()
  constructor(private b: { t: Fiche[]; c: number[]; g: any[][] }) { this.groupes = b.g.map((g) => ({ id: g[0], fr: g[1], type: g[2], reg: g[3], syn: g[4], membres: g[5], s: g[6], d: g[7] })); for (const g of this.groupes) { this.parId.set(g.id, g); for (const m of g.membres) (this.parConcept.get(m) ?? this.parConcept.set(m, []).get(m)!).push(g) } }
  fiche(c: number): Fiche | null { const i = this.b.c[c]; return i >= 0 ? this.b.t[i] : null }
}
let p: Promise<Savoir> | null = null
export const chargerSavoir = () => (p ??= fetch(`${BASE}data/fiches.json`).then((r) => { if (!r.ok) throw new Error('Fiches indisponibles'); return r.json() }).then((b) => new Savoir(b)).catch((e) => { p = null; throw e }))
export type Reliefs = Record<string, [string, string, number, number, number, number][]>
let q: Promise<Reliefs> | null = null
export const chargerReliefs = () => (q ??= fetch(`${BASE}data/reliefs.json`).then((r) => r.json()).catch((e) => { q = null; throw e }))
const net = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
export interface Relations { attaches: { o: number[]; t: number[] }; os: number[]; voisins: number[]; groupes: GroupeComp[]; nerfs: number[]; vaisseaux: number[]; muscles: number[]; parent: number; enfants: number[] }
const cache = new Map<number, Relations>()
/** Relations d'une structure : tout vient du catalogue (attaches, contacts mesurés) ou de noms cités dans sa fiche. */
export function relations(atlas: Atlas, sv: Savoir, sid: number): Relations {
  const vu = cache.get(sid); if (vu) return vu
  const s = atlas.structures[sid], c = atlas.concepts[s.c], f = sv.fiche(s.c), sys = (k: number) => atlas.systemes[atlas.structures[k].sys].id, uniq = (a: number[]) => [...new Set(a)]
  const meme = (k: number) => { const t = atlas.structures[k]; return t.cote === 'm' || s.cote === 'm' || t.cote === s.cote }
  const att = atlas.structures.filter((a) => a.attache && a.c === s.c && meme(a.sid)), os = uniq(att.map((a) => a.attache!.os).filter((x) => x >= 0)).flatMap((i) => atlas.concepts[i].sids.filter(meme)).slice(0, 12)
  const citer = (txt: string | undefined, ids: string[]) => { if (!txt) return []; const t = net(txt), out: number[] = []; for (const x of atlas.concepts) { if (!ids.includes(atlas.systemes[x.sys].id) || x.fr.length < 9) continue; const n = net(x.fr).replace(/ \(.*\)/, ''); if (t.includes(n) && !/[a-z]/.test(t[t.indexOf(n) + n.length] ?? ' ')) out.push(...x.sids.filter(meme)) } return out }
  const vois = s.vois.filter((k) => atlas.structures[k].c >= 0 && sys(k) !== 'attaches' && sys(k) !== 'peau')
  const muscles = sys(sid) === 'squelette' ? uniq(atlas.structures.filter((a) => a.attache && a.attache.os === s.c && a.c >= 0 && meme(a.sid)).flatMap((a) => atlas.concepts[a.c].sids.filter(meme))) : []
  const r: Relations = { attaches: { o: att.filter((a) => a.attache!.bout === 'o').map((a) => a.sid), t: att.filter((a) => a.attache!.bout === 'e').map((a) => a.sid) }, os, voisins: vois.slice(0, 14), groupes: sv.parConcept.get(s.c) ?? [], nerfs: uniq(citer(f?.n, ['nerfs'])).slice(0, 6), vaisseaux: uniq(citer(f?.v, ['arteres', 'veines'])).slice(0, 8), muscles, parent: c.par >= 0 ? (atlas.concepts[c.par].sids.find(meme) ?? -1) : -1, enfants: atlas.concepts.filter((x) => x.par === c.i).flatMap((x) => x.sids.filter(meme)).slice(0, 20) }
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
