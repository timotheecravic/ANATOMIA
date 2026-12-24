import { create } from 'zustand'
import type { PointAncre } from '@/state/prefs'
interface E { typeMesure: 'distance' | 'angle'; typeNote: 'epingle' | 'fleche' | 'dessin'; couleur: string; enCours: PointAncre[]; /** reliefs affichés : un seul choisi, ou tous ceux de la structure */ reliefs: { sid: number; choix: string | null; tous: boolean } | null; regler(p: Partial<Omit<E, 'regler'>>): void }
export const useOutils = create<E>((set) => ({ typeMesure: 'distance', typeNote: 'epingle', couleur: '#6366F1', enCours: [], reliefs: null, regler: (p) => set(p) }))
