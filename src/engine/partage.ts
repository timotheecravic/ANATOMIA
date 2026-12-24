/** Une seule scène WebGL pour toute l'application : le canevas change de page sans être recréé. */
import { useEffect, useState, type RefObject } from 'react'
import { chargerAtlas, chargerVoisins, type Atlas } from '@/data/atlas'
import { chargerSavoir, type Savoir } from '@/data/fiches'
import { mouvementReduit, usePrefs } from '@/state/prefs'
import { useScene } from '@/state/scene'
import { Moteur } from './renderer/moteur'
import { Controleur } from './scene/controleur'
export interface Contexte { m: Moteur; ctl: Controleur; atlas: Atlas; savoir: Savoir; racine: HTMLDivElement }
let ctx: Contexte | null = null, attente: Promise<Contexte> | null = null
export const contexte = () => ctx
export const webglOk = () => { try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false } }
const FONDS = { clair: ['#FFFFFF', '#E7EAF0'], sombre: ['#23272F', '#0E1013'] } as const
export function appliquerPrefs(c: Contexte) {
  const p = usePrefs.getState(), sombre = document.documentElement.dataset.theme === 'sombre', cam = c.m.camera, r = mouvementReduit()
  cam.sensRot = p.sensRot; cam.sensZoom = p.sensZoom; cam.inverse = p.inverse; cam.vitesse = p.vitesse; cam.reduit = r; if (c.m.qualite !== p.qualite) c.m.reglerQualite(p.qualite)
  const [a, b] = p.fond ? [p.fond, p.fond] : FONDS[sombre ? 'sombre' : 'clair']; c.m.reglerFond(a, b); const e = c.ctl.etiquettes!; e.langue = p.langue; e.echelle = p.etiquettes; e.planifier(30)
}
/** Crée un moteur complet dans son propre conteneur. */
function fabriquer(atlas: Atlas, savoir: Savoir, nom = 'Modèle 3D du corps humain. Une liste des structures est disponible dans le panneau Couches.'): Contexte {
  const racine = document.createElement('div'); racine.className = 'scene-hote'; racine.setAttribute('role', 'application'); racine.setAttribute('aria-label', nom); const canvas = document.createElement('canvas'); canvas.dataset.scene = '1'; canvas.tabIndex = 0; canvas.setAttribute('aria-label', 'Scène 3D : flèches pour tourner, plus et moins pour zoomer'); const etq = document.createElement('div'); etq.className = 'etq-calque'; racine.append(canvas, etq)
  document.body.append(racine); const m = new Moteur(canvas, atlas, racine), ctl = new Controleur(m, atlas, etq); racine.remove(); m.pause = true; const c = { m, ctl, atlas, savoir, racine }; appliquerPrefs(c); return c
}
export function obtenir(): Promise<Contexte> {
  return (attente ??= Promise.all([chargerAtlas(), chargerSavoir()]).then(([atlas, savoir]) => {
    ctx = fabriquer(atlas, savoir); const { m, ctl } = ctx; usePrefs.subscribe(() => requestAnimationFrame(() => ctx && appliquerPrefs(ctx)))
    if (import.meta.env.DEV || new URLSearchParams(location.search).has('test')) (window as any).ANATOMIA = { ...ctx, useScene, usePrefs, rig: () => import('./skeleton/rig').then((x) => x.obtenirRig(m, ctl)), joueur: () => import('./biomechanics/joueur').then((x) => x.creerJoueur(ctx!)), mouvements: () => import('@/data/mouvements'), sceneMvt: () => import('@/features/mouvements/scene') }
    setTimeout(() => void chargerVoisins(atlas).catch(() => {}), 2500); return ctx
  }).catch((e) => { attente = null; throw e }))
}
/** Seconde scène, pour comparer deux vues ; elle est détruite en quittant la page. */
export async function creerSeconde(): Promise<{ c: Contexte; fermer: () => void }> {
  const a = await obtenir(), c = fabriquer(a.atlas, a.savoir, 'Seconde vue 3D à comparer.'), off = usePrefs.subscribe(() => requestAnimationFrame(() => !fini && appliquerPrefs(c))); let fini = false
  if (import.meta.env.DEV || new URLSearchParams(location.search).has('test')) (window as any).ANATOMIA2 = c
  return { c, fermer() { fini = true; off(); c.racine.remove(); c.m.dispose(); c.m.renderer.forceContextLoss() } }
}
/** Monte la scène partagée dans un conteneur React. */
export function useScene3D(ref: RefObject<HTMLElement | null>): { c: Contexte | null; erreur: string | null } {
  const [c, set] = useState<Contexte | null>(null), [erreur, setErr] = useState<string | null>(null)
  useEffect(() => { let vivant = true; if (!webglOk()) { setErr('Votre navigateur ne prend pas en charge WebGL 2, nécessaire à l’affichage en 3D. Mettez-le à jour ou essayez-en un autre.'); return }
    obtenir().then((x) => { if (!vivant || !ref.current) return; ref.current.prepend(x.racine); x.m.pause = false; x.m.taille(); set(x) }).catch((e) => vivant && setErr(e?.message ?? 'Le modèle 3D n’a pas pu être chargé.'))
    return () => { vivant = false; if (ctx && ctx.racine.parentElement === ref.current) { ctx.racine.remove(); ctx.m.pause = true } } }, [ref])
  return { c, erreur }
}
