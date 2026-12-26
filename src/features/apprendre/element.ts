/** Éléments que l'on range dans un parcours ou un chapitre : nom, adresse, image et durée. */
import { Activity, BookOpen, Layers, CircleHelp, HeartPulse, Puzzle, Stethoscope } from 'lucide-react'
import type { TypeLien } from '@/data/apprendre/parcours'
import { THEMES } from '@/data/apprendre/themes'
import { PUZZLES, visite } from '@/data/apprendre/visites'
import { BASE } from '@/data/atlas'
import { imageMaladie, maladieDe } from '@/data/maladies/liste'
import { baseDe, imageBase } from '@/data/bases/liste'
import { mouvement } from '@/data/mouvements'
import { ficheDe } from '@/data/processus/liste'
import { imageCours } from './Carte'
export const GENRE = { v: ['Cours', BookOpen], f: ['Animation', HeartPulse], m: ['Mouvement', Activity], b: ['Maladie', Stethoscope], q: ['Quiz', CircleHelp], r: ['Reconstruction', Puzzle], a: ['Les bases', Layers] } as const
export interface Element_ { t: TypeLien; nom: string; a: string; image?: string; duree?: string; genre: string }
export function element(lien: string): Element_ | null {
  const [t, id] = lien.split(':') as [TypeLien, string], genre: string = GENRE[t][0]
  if (t === 'v') { const v = visite(id); return v ? { t, genre, nom: v.nom, a: `/apprendre/visite/${id}`, image: imageCours(id), duree: `${v.minutes} min` } : null }
  if (t === 'f') { const f = ficheDe(id); return f ? { t, genre, nom: f.nom, a: `/physiologie/${id}`, image: `${BASE}vignettes/processus/${id}.webp` } : null }
  if (t === 'm') { const m = mouvement(id); return m ? { t, genre, nom: m.nom, a: `/mouvements/${id}`, image: `${BASE}vignettes/mouvements/${id}.webp` } : null }
  if (t === 'b') { const m = maladieDe(id); return m ? { t, genre: m.genre === 'b' ? 'Blessure' : genre, nom: m.nom, a: `/maladies/${id}`, image: `${BASE}vignettes/${imageMaladie(m)}.webp` } : null }
  if (t === 'a') { const b = baseDe(id); return b ? { t, genre, nom: b.titre, a: `/bases/${id}`, image: `${BASE}vignettes/${imageBase(id)}.webp` } : null }
  if (t === 'q') { const q = id === 'tout' ? { nom: 'Tout le corps' } : THEMES.find((x) => x.id === id); return q ? { t, genre, nom: q.nom, a: `/apprendre/quiz?theme=${id}&n=10&niveau=essentiel&types=trouver,nommer,savoir` } : null }
  const r = PUZZLES.find((x) => x.id === id); return r ? { t, genre, nom: r.nom, a: `/apprendre/reassemblage?g=${id}` } : null
}
