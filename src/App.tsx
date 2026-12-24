/** Structure de l'application : thème, navigation, pages chargées à la demande. */
import { Activity, BookOpen, Box, HeartPulse, House, Settings, Star } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, type ReactNode } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router'
import { Attente, cx, dire, Messages, useMobile } from '@/components/ui'
import { appliquerMaj, useHorsLigne } from '@/services/horsligne'
import { guetter } from '@/services/precharger'
import { Limite } from '@/components/Limite'
import { Logo } from '@/components/Logo'
import { usePrefs, useStockage } from '@/state/prefs'
import Accueil from '@/features/accueil/Accueil'
const Explorer = lazy(() => import('@/features/explorer/Explorer')), Parcourir = lazy(() => import('@/features/parcourir/Parcourir')), Favoris = lazy(() => import('@/features/favoris/Favoris')), Parametres = lazy(() => import('@/features/parametres/Parametres')), Seance = lazy(() => import('@/features/apprendre/Seance')), Visite = lazy(() => import('@/features/apprendre/Visite')), Reassemblage = lazy(() => import('@/features/apprendre/Reassemblage')), Associer = lazy(() => import('@/features/apprendre/Associer')), Aide = lazy(() => import('@/features/aide/Aide')), Comparer = lazy(() => import('@/features/comparer/Comparer')), Mouvements = lazy(() => import('@/features/mouvements/Mouvements')), Lecteur = lazy(() => import('@/features/mouvements/Lecteur')), Physiologie = lazy(() => import('@/features/physiologie/Physiologie')), LecteurProcessus = lazy(() => import('@/features/physiologie/Lecteur')), Apprendre = lazy(() => import('@/features/apprendre/Apprendre'))
export const NAV = [{ a: '/', nom: 'Accueil', i: House }, { a: '/explorer', nom: 'Explorer', i: Box }, { a: '/mouvements', nom: 'Mouvements', i: Activity }, { a: '/physiologie', nom: 'Physiologie', i: HeartPulse }, { a: '/apprendre', nom: 'Apprendre', i: BookOpen }, { a: '/favoris', nom: 'Favoris', i: Star }, { a: '/parametres', nom: 'Paramètres', i: Settings }]
function useTheme() {
  const { theme, texte, etiquettes, reduit, daltonien } = usePrefs()
  useEffect(() => { const q = matchMedia('(prefers-color-scheme: dark)'), f = () => { const s = theme === 'sombre' || (theme === 'auto' && q.matches), h = document.documentElement; if (h.dataset.theme !== (s ? 'sombre' : 'clair')) { h.dataset.theme = s ? 'sombre' : 'clair'; void import('@/engine/partage').then((p) => { const c = p.contexte(); if (c) p.appliquerPrefs(c) }) } h.style.setProperty('--t', String(texte)); h.style.setProperty('--e', String(etiquettes)); h.dataset.reduit = reduit === 'oui' ? '1' : ''; h.dataset.dalto = daltonien ? '1' : '' }; f(); q.addEventListener('change', f); return () => q.removeEventListener('change', f) }, [theme, texte, etiquettes, reduit, daltonien])
}
/** Prévient d'une coupure de connexion, d'une nouvelle version ou d'un enregistrement refusé, sans interrompre. */
function useReseau() {
  const { enLigne, maj } = useHorsLigne(), avant = useRef(enLigne)
  useEffect(() => { if (avant.current === enLigne) return; avant.current = enLigne; dire(enLigne ? 'Connexion rétablie.' : 'Hors connexion. Les contenus déjà chargés restent disponibles.') }, [enLigne])
  const echec = useStockage((s) => s.echec); useEffect(() => { if (echec) dire('Ce navigateur refuse d’enregistrer : favoris, notes et réglages seront perdus à la fermeture.') }, [echec])
  useEffect(() => { if (maj) dire('Une nouvelle version est prête.', { nom: 'Mettre à jour', faire: () => void appliquerMaj() }, true) }, [maj])
}
export function Page({ children, large }: { children: ReactNode; large?: boolean }) { return <main id="contenu" className={cx('mx-auto w-full px-4 pt-6 pb-28 md:px-8 md:pt-10 md:pb-16', large ? 'max-w-7xl' : 'max-w-5xl')}>{children}</main> }
function Entete() {
  return <header className="sticky top-0 z-40 border-b border-bord bg-fond/90 backdrop-blur-lg"><div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 md:px-8"><Link to="/" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight"><Logo />Anatomia</Link><nav aria-label="Navigation principale" className="hidden flex-1 items-center gap-1 md:flex">{NAV.slice(0, 6).map((n) => <NavLink key={n.a} to={n.a} end={n.a === '/'} className={({ isActive }) => cx('rounded-lg px-3 py-2 text-sm font-medium transition', isActive ? 'text-texte' : 'text-doux hover:text-texte')}>{n.nom}</NavLink>)}</nav><div className="flex-1 md:hidden" /><NavLink to="/parametres" aria-label="Paramètres" className={({ isActive }) => cx('grid size-10 place-items-center rounded-xl hover:bg-creux', isActive ? 'text-accent-texte' : 'text-doux')}><Settings size={20} strokeWidth={1.75} /></NavLink></div></header>
}
function BarreMobile() { return <nav aria-label="Navigation principale" className="verre fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-x-0 border-b-0 pb-[env(safe-area-inset-bottom)] md:hidden">{NAV.slice(0, 6).map((n) => <NavLink key={n.a} to={n.a} end={n.a === '/'} className={({ isActive }) => cx('flex min-h-14 flex-col items-center justify-center gap-0.5 text-[10px] font-medium', isActive ? 'text-accent-texte' : 'text-doux')}><n.i size={21} strokeWidth={1.75} aria-hidden />{n.nom}</NavLink>)}</nav> }
/** Les pages 3D occupent tout l'écran, sans l'en-tête du site. */
const SCENE = /^\/(explorer|comparer|mouvements\/.+|physiologie\/.+|apprendre\/(quiz|visite|reassemblage).*)/
export default function App() {
  useTheme(); useReseau(); useEffect(guetter, []); const loc = useLocation(), plein = SCENE.test(loc.pathname); useMobile()
  useEffect(() => { window.scrollTo(0, 0) }, [loc.pathname])
  return <Limite cle={loc.pathname}>{!plein && <><a href="#contenu" className="fixed top-2 left-2 z-50 -translate-y-20 rounded-lg bg-plein px-4 py-2 text-white focus:translate-y-0">Aller au contenu</a><Entete /></>}<Suspense fallback={<div className="grid min-h-[60dvh] place-items-center"><Attente /></div>}><Routes><Route path="/" element={<Accueil />} /><Route path="/explorer" element={<Explorer />} /><Route path="/parcourir/*" element={<Parcourir />} /><Route path="/mouvements" element={<Mouvements />} /><Route path="/mouvements/:id" element={<Lecteur />} /><Route path="/physiologie" element={<Physiologie />} /><Route path="/physiologie/:id" element={<LecteurProcessus />} /><Route path="/apprendre/quiz" element={<Seance />} /><Route path="/apprendre/visite/:id" element={<Visite />} /><Route path="/apprendre/reassemblage" element={<Reassemblage />} /><Route path="/apprendre/associer" element={<Associer />} /><Route path="/apprendre/*" element={<Apprendre />} /><Route path="/favoris" element={<Favoris />} /><Route path="/comparer" element={<Comparer />} /><Route path="/parametres" element={<Parametres />} /><Route path="/aide/*" element={<Aide />} /><Route path="*" element={<Page><h1 className="text-2xl font-semibold">Cette page n’existe pas</h1><p className="mt-2 text-doux">L’adresse est peut-être incomplète.</p><Link to="/" className="mt-5 inline-block font-medium text-accent-texte">Revenir à l’accueil</Link></Page>} /></Routes></Suspense>{!plein && <BarreMobile />}<Messages /></Limite>
}
