/** Page où revenir : celle qui a ouvert l'élément (un parcours, par exemple), sinon la bibliothèque. */
import { useState } from 'react'
import { useLocation } from 'react-router'
export function useRetour(defaut: string): string { const l = useLocation(), [r] = useState(() => (l.state as { retour?: string } | null)?.retour ?? defaut); return r }
