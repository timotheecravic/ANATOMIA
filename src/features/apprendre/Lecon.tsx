/** Leçon guidée d'une maladie, d'un phénomène du corps ou d'un chapitre de SVT : mêmes grands écrans que les cours. */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { Attente } from '@/components/ui'
import type { Visite } from '@/data/apprendre/visites'
import { baseDe, BASES } from '@/data/bases/liste'
import { filmDe, maladieDe, MALADIES } from '@/data/maladies/liste'
import { ficheDe, PROCESSUS } from '@/data/processus/liste'
import { chapitre, CHAPITRES, NIVEAUX } from '@/data/svt/liste'
import { useScene3D } from '@/engine/partage'
import { charger } from '@/features/physiologie/films'
import { signaler } from '@/services/depart'
import { panne as messagePanne } from '@/services/reseau'
import { usePrefs } from '@/state/prefs'
import { Guide, type Sujet } from './Guide'
export type Genre = 'maladie' | 'processus' | 'svt' | 'mouvement' | 'bases'
const MOTS: Record<Genre, { base: string; liste: string; absent: string }> = { maladie: { base: '/maladies', liste: 'Voir toutes les blessures et maladies', absent: 'Cette fiche n’existe pas' }, processus: { base: '/physiologie', liste: 'Voir tous les processus', absent: 'Ce processus n’existe pas' }, svt: { base: '/svt', liste: 'Voir tous les chapitres', absent: 'Ce chapitre n’existe pas' }, mouvement: { base: '/mouvements', liste: 'Voir tous les mouvements', absent: 'Ce mouvement n’existe pas' }, bases: { base: '/bases', liste: 'Voir toutes les bases', absent: 'Cette leçon n’existe pas' } }
type Prete = { v: Visite; sujet: Sujet }
async function preparer(genre: Genre, id: string): Promise<Prete | null> {
  if (genre === 'mouvement') {
    const [L, { mouvement }, S, { Travail }] = await Promise.all([import('@/data/lecons/mouvement'), import('@/data/mouvements'), import('@/features/mouvements/scene'), import('@/features/mouvements/Travail')]), m = mouvement(id); if (!m) return null; const s = L.suivant(m), col = S.couleursRoles(usePrefs.getState()), v = L.monterMouvement(m)
    return { v: { ...v, etapes: v.etapes.map((e) => (e.role ? { ...e, teinte: col[e.role] } : e)) }, sujet: { cle: `m-${id}`, retour: '/mouvements', quitter: 'Tous les mouvements', travail: Travail, outil: { nom: 'Explorer', a: `/mouvements/${id}?outil=1` }, suite: s && { nom: s.nom, a: `/mouvements/${s.id}` } } }
  }
  const L = await import('@/data/lecons')
  if (genre === 'maladie') {
    const m = maladieDe(id); if (!m) return null; const [l, D, p, { FicheMaladie }] = await Promise.all([L.leconMaladie(m), import('@/data/maladies/dossiers'), charger(filmDe(m)), import('@/features/maladies/Dossier')]); if (!l || !p) return null
    const F = MALADIES.filter((x) => x.fam === m.fam), s = F[(F.indexOf(m) + 1) % F.length]
    return { v: L.monterMaladie(m, l, D.DOSSIERS[id], p), sujet: { cle: `b-${id}`, retour: '/maladies', quitter: 'Toutes les blessures et maladies', niveaux: l.etapes.some((e) => e.plus), alerte: D.DOSSIERS[id].urgence, fiche: { nom: 'Fiche', contenu: <FicheMaladie m={m} p={p} /> }, video: `/maladies/${id}?video=1`, suite: s && s !== m ? { nom: s.nom, a: `/maladies/${s.id}` } : undefined } }
  }
  if (genre === 'processus') {
    const f = ficheDe(id); if (!f) return null; const [l, p, { FicheProcessus }] = await Promise.all([L.leconProcessus(f), charger(id), import('@/features/physiologie/FicheProcessus')]); if (!l || !p) return null
    const F = PROCESSUS.filter((x) => x.cat === f.cat), s = F[(F.indexOf(f) + 1) % F.length]
    return { v: L.monterProcessus(f, l, p), sujet: { cle: `f-${id}`, retour: '/physiologie', quitter: 'Tous les processus', niveaux: l.etapes.some((e) => e.plus), fiche: { nom: 'Fiche', contenu: <FicheProcessus p={p} /> }, video: `/physiologie/${id}?video=1`, suite: s && s !== f ? { nom: s.nom, a: `/physiologie/${s.id}` } : undefined } }
  }
  if (genre === 'bases') {
    const b = baseDe(id); if (!b) return null; const [l, { FicheBase }] = await Promise.all([L.leconBase(b), import('@/features/bases/FicheBase')]); if (!l) return null
    const films = await Promise.all([...new Set(l.etapes.flatMap((e) => (e.film ? [e.film.id] : [])))].map(charger)), sources = [...new Set([...b.sources, ...films.flatMap((p) => p?.sources ?? [])])], s = BASES[BASES.indexOf(b) + 1]
    return { v: L.monterBase(b, l), sujet: { cle: `a-${id}`, retour: '/bases', quitter: 'Toutes les bases', niveaux: l.etapes.some((e) => e.plus), fiche: { nom: 'Fiche', contenu: <FicheBase b={b} l={l} sources={sources} /> }, suite: s && { nom: s.titre, a: `/bases/${s.id}` } } }
  }
  const c = chapitre(id); if (!c) return null; const [l, x] = await Promise.all([L.leconSvt(c), import('@/data/svt').then((k) => k.chargerNiveau(c.niveau))]); if (!l) return null
  const F = CHAPITRES.filter((k) => k.niveau === c.niveau), s = F[F.indexOf(c) + 1]
  return { v: L.monterSvt(c, l, x[id]), sujet: { cle: `svt-${id}`, retour: `/svt?n=${c.niveau}`, quitter: `SVT, ${NIVEAUX.find((n) => n.id === c.niveau)!.nom}`, fiche: { nom: 'Fiche et vidéos', a: `/svt/${id}/fiche` }, suite: s && { nom: s.titre, a: `/svt/${s.id}` } } }
}
export default function Lecon({ genre }: { genre: Genre }) {
  const { id = '' } = useParams(), hote = useRef<HTMLDivElement>(null), { c, erreur } = useScene3D(hote), [x, setX] = useState<{ cle: string; r?: Prete | null; panne?: string } | null>(null), cle = `${genre}:${id}`, M = MOTS[genre]
  useEffect(() => { let v = true; preparer(genre, id).then((r) => v && setX({ cle, r })).catch((e) => { signaler(e); if (v) setX({ cle, panne: messagePanne('cette leçon') }) }); return () => { v = false } }, [genre, id, cle])
  const y = x?.cle === cle ? x : null, panne = erreur ?? y?.panne, vide = !!y && y.r === null, titre = useMemo(() => (genre === 'maladie' ? maladieDe(id)?.nom : genre === 'processus' ? ficheDe(id)?.nom : genre === 'bases' ? baseDe(id)?.titre : chapitre(id)?.titre), [genre, id])
  return <main className="fixed inset-0 overflow-hidden supports-[overflow:clip]:overflow-clip bg-fond"><div ref={hote} className="absolute inset-0" />{panne || vide ? <div className="absolute inset-0 grid place-items-center p-6 text-center"><div>{vide ? <h1 className="text-xl font-semibold">{M.absent}</h1> : <><h1 className="sr-only">{titre}</h1><p className="max-w-sm text-doux">{panne}</p></>}<Link to={M.base} className="mt-4 inline-block font-medium text-accent-texte">{vide ? M.liste : 'Revenir à la liste'}</Link></div></div> : c && y?.r ? <Guide key={cle} c={c} {...y.r} /> : <div className="absolute inset-0 grid place-items-center"><Attente texte="Préparation de la leçon…" /></div>}</main>
}
