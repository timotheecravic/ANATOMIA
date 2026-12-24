/** Préférences et données personnelles : tout reste sur l'appareil (localStorage). */
import { create } from 'zustand'
import type { Langue, V3 } from '@/data/atlas'
import type { Qualite } from '@/engine/renderer/moteur'
import type { SceneExport } from './scene'
export interface Prefs { theme: 'auto' | 'clair' | 'sombre'; fond: string | null; texte: number; etiquettes: number; langue: Langue; synonymes: boolean; niveau: 'simple' | 'approfondi'; /** profondeur des cours */ cours: 'essentiel' | 'lycee' | 'sup'; sensRot: number; sensZoom: number; inverse: boolean; vitesse: number; reduit: 'auto' | 'oui' | 'non'; qualite: Qualite; daltonien: boolean; tuto: boolean; roles: string[] | null }
export const PREFS0: Prefs = { theme: 'auto', fond: null, texte: 1, etiquettes: 1, langue: 'fr', synonymes: true, niveau: 'simple', cours: 'essentiel', sensRot: 1, sensZoom: 1, inverse: false, vitesse: 1, reduit: 'auto', qualite: 'auto', daltonien: false, tuto: false, roles: null }
export interface PointAncre { sid: number; p: V3 }
export interface Annotation { id: string; type: 'epingle' | 'fleche' | 'dessin'; pts: PointAncre[]; texte: string; col: string; date: number }
export interface Mesure { id: string; type: 'distance' | 'angle'; pts: PointAncre[] }
export interface Config { id: string; nom: string; scene: SceneExport; date: number }
export interface Reponse { q: string; ok: number; ko: number; date: number }
export interface Local { favoris: string[]; recents: string[]; derniere: { scene: SceneExport; titre: string; date: number } | null; configs: Config[]; annotations: Annotation[]; mesures: Mesure[]; quiz: Record<string, Reponse>; parties: { date: number; theme: string; bon: number; total: number }[]; lecons: string[] }
export const LOCAL0: Local = { favoris: [], recents: [], derniere: null, configs: [], annotations: [], mesures: [], quiz: {}, parties: [], lecons: [] }
const CP = 'anatomia.prefs.v1', CL = 'anatomia.local.v1'
/** Certains navigateurs refusent jusqu'à la lecture de localStorage : on continue alors sans mémoire. */
const memoire = (): Storage | null => { try { return typeof localStorage === 'undefined' ? null : localStorage } catch { return null } }
export function lire<T extends object>(cle: string, defaut: T, st: Pick<Storage, 'getItem'> | null = memoire()): T {
  try { const b = JSON.parse(st?.getItem(cle) ?? 'null'); if (!b || typeof b !== 'object') return { ...defaut }; const o: any = { ...defaut }; for (const k of Object.keys(defaut)) { const d = (defaut as any)[k]; if (k in b && (d === null || b[k] === null ? true : Array.isArray(d) === Array.isArray(b[k]) && typeof d === typeof b[k])) o[k] = b[k] } return o } catch { return { ...defaut } }
}
/** Vrai quand le navigateur refuse d'enregistrer (stockage bloqué ou plein) : l'application prévient une fois. */
export const useStockage = create<{ echec: boolean }>(() => ({ echec: false }))
const ecrire = (cle: string, v: unknown) => { try { localStorage.setItem(cle, JSON.stringify(v)); if (useStockage.getState().echec) useStockage.setState({ echec: false }) } catch { useStockage.setState({ echec: true }) } }
interface EtatPrefs extends Prefs { regler(p: Partial<Prefs>): void }
export const usePrefs = create<EtatPrefs>((set, get) => ({ ...lire(CP, PREFS0), regler(p) { set(p); const s = get() as any; ecrire(CP, Object.fromEntries(Object.keys(PREFS0).map((k) => [k, s[k]]))) } }))
interface EtatLocal extends Local { noter(f: (l: Local) => Partial<Local>): void; favori(id: string): void; vu(id: string): void }
export const useLocal = create<EtatLocal>((set, get) => ({
  ...lire(CL, LOCAL0), noter(f) { set(f(get())); const s = get() as any; ecrire(CL, Object.fromEntries(Object.keys(LOCAL0).map((k) => [k, s[k]]))) },
  favori(id) { get().noter((l) => ({ favoris: l.favoris.includes(id) ? l.favoris.filter((x) => x !== id) : [id, ...l.favoris] })) }, vu(id) { get().noter((l) => ({ recents: [id, ...l.recents.filter((x) => x !== id)].slice(0, 24) })) },
}))
/** Garde la trace d'un élément vu, pour la progression des parcours. */
export const marquerVu = (cle: string) => { const l = useLocal.getState(); if (!l.lecons.includes(cle)) l.noter((x) => ({ lecons: [...x.lecons, cle] })) }
export const exporterDonnees = () => ({ app: 'anatomia', type: 'donnees', v: 1, prefs: Object.fromEntries(Object.keys(PREFS0).map((k) => [k, (usePrefs.getState() as any)[k]])), local: Object.fromEntries(Object.keys(LOCAL0).map((k) => [k, (useLocal.getState() as any)[k]])) })
export function importerDonnees(x: any) { if (x?.app !== 'anatomia' || x.type !== 'donnees') throw new Error('Ce fichier ne contient pas de données Anatomia.'); const faux = (v: unknown) => ({ getItem: () => JSON.stringify(v) }); usePrefs.getState().regler(lire('', PREFS0, faux(x.prefs))); const l = lire('', LOCAL0, faux(x.local)); useLocal.getState().noter(() => l) }
export function toutEffacer() { usePrefs.getState().regler(PREFS0); useLocal.getState().noter(() => LOCAL0); try { localStorage.removeItem(CP); localStorage.removeItem(CL) } catch { /* stockage bloqué */ } }
export const mouvementReduit = () => { const r = usePrefs.getState().reduit; return r === 'oui' || (r === 'auto' && typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches) }
