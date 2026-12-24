/** Préférences et données personnelles : lecture tolérante, export, import et effacement. */
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { exporterDonnees, importerDonnees, lire, LOCAL0, PREFS0, toutEffacer, useLocal, usePrefs } from '@/state/prefs'
const boite = new Map<string, string>(); vi.stubGlobal('localStorage', { getItem: (k: string) => boite.get(k) ?? null, setItem: (k: string, v: string) => void boite.set(k, v), removeItem: (k: string) => void boite.delete(k) })
const faux = (v: string | null) => ({ getItem: () => v })
beforeEach(() => { toutEffacer(); boite.clear() })
describe('stockage local', () => {
  it('part des valeurs par défaut', () => { expect(lire('x', PREFS0, faux(null))).toEqual(PREFS0) })
  it('ignore un contenu abîmé ou d’un autre type', () => { expect(lire('x', PREFS0, faux('{cassé'))).toEqual(PREFS0); expect(lire('x', PREFS0, faux('{"texte":"grand","theme":"sombre","inconnu":1}'))).toEqual({ ...PREFS0, theme: 'sombre' }); expect(lire('x', LOCAL0, faux('{"favoris":{"a":1}}')).favoris).toEqual([]) })
  it('enregistre et relit les préférences', () => { usePrefs.getState().regler({ theme: 'sombre', texte: 1.15 }); expect(lire('anatomia.prefs.v1', PREFS0)).toMatchObject({ theme: 'sombre', texte: 1.15 }) })
  it('ajoute et retire un favori', () => { const l = useLocal.getState(); l.favori('femur'); l.favori('patella'); expect(useLocal.getState().favoris).toEqual(['patella', 'femur']); l.favori('femur'); expect(lire('anatomia.local.v1', LOCAL0).favoris).toEqual(['patella']) })
  it('garde les structures récentes sans doublon et en nombre limité', () => { for (let i = 0; i < 40; i++) useLocal.getState().vu(`s${i % 30}`); const r = useLocal.getState().recents; expect(r.length).toBe(24); expect(new Set(r).size).toBe(24); expect(r[0]).toBe('s9') })
  it('exporte puis réimporte à l’identique', () => { useLocal.getState().favori('femur'); usePrefs.getState().regler({ daltonien: true }); const x = JSON.parse(JSON.stringify(exporterDonnees())); toutEffacer(); expect(useLocal.getState().favoris).toEqual([]); importerDonnees(x); expect(useLocal.getState().favoris).toEqual(['femur']); expect(usePrefs.getState().daltonien).toBe(true) })
  it('refuse un fichier étranger', () => { expect(() => importerDonnees({ app: 'x' })).toThrow(); expect(() => importerDonnees(null)).toThrow() })
  it('continue si le stockage est bloqué', () => { vi.stubGlobal('localStorage', { getItem: () => { throw new Error('bloqué') }, setItem: () => { throw new Error('plein') }, removeItem: () => { throw new Error('bloqué') } }); expect(() => { usePrefs.getState().regler({ texte: 1.3 }); toutEffacer() }).not.toThrow(); expect(lire('x', PREFS0)).toEqual(PREFS0) })
})
