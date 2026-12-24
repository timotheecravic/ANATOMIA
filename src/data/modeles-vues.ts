/** Systèmes affichés par chaque vue de départ (les mêmes que PRESETS dans src/state/scene.ts : un test le vérifie), pour les demander d'avance. */
export const MUSCLES = ['squelette', 'muscles', 'tendons', 'articulations', 'sens']
export const MODELES: Record<string, string[]> = {
  '': MUSCLES, muscles: MUSCLES, corps: ['peau', 'sens'], squelette: ['squelette'], 'muscles-os': ['muscles', 'squelette'], articulations: ['squelette', 'articulations', 'tendons'],
  organes: ['coeur', 'respiratoire', 'digestif', 'urinaire', 'endocrinien', 'genital', 'squelette', 'snc'], vaisseaux: ['coeur', 'arteres', 'veines', 'squelette'], nerfs: ['snc', 'nerfs', 'squelette', 'sens'],
}
