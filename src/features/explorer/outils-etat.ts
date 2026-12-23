import { create } from 'zustand'
import type { PointAncre } from '@/state/prefs'
interface E { typeMesure: 'distance' | 'angle'; typeNote: 'epingle' | 'fleche' | 'dessin'; couleur: string; enCours: PointAncre[]; regler(p: Partial<Omit<E, 'regler'>>): void }
export const useOutils = create<E>((set) => ({ typeMesure: 'distance', typeNote: 'epingle', couleur: '#6366F1', enCours: [], regler: (p) => set(p) }))
