/** Tutoriel facultatif : cinq gestes à essayer, chacun validé dès qu'il est fait. */
import { Check, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Bouton, BoutonIcone, cx } from '@/components/ui'
import type { Contexte } from '@/engine/partage'
import { usePrefs } from '@/state/prefs'
import { useScene, type Scene } from '@/state/scene'
interface Pas { nom: string; souris: string; doigt: string; fait: (c: Contexte, d: Depart) => boolean }
interface Depart { t: number; p: number; d: number; s: Scene }
const PAS: Pas[] = [
  { nom: 'Tournez le modèle', souris: 'Cliquez et faites glisser.', doigt: 'Faites glisser un doigt.', fait: (c, d) => Math.abs(c.m.camera.pose.t - d.t) + Math.abs(c.m.camera.pose.p - d.p) > 0.5 },
  { nom: 'Rapprochez-vous', souris: 'Utilisez la molette, ou pincez le pavé tactile.', doigt: 'Écartez deux doigts.', fait: (c, d) => c.m.camera.pose.d < d.d * 0.82 },
  { nom: 'Choisissez un muscle', souris: 'Cliquez dessus : sa fiche s’ouvre.', doigt: 'Touchez-le : sa fiche s’ouvre.', fait: () => useScene.getState().scene.selection.length > 0 },
  { nom: 'Masquez-le pour voir dessous', souris: 'Touche H, ou le bouton Masquer de la fiche.', doigt: 'Bouton Masquer de la fiche.', fait: (_, d) => useScene.getState().scene.masquees.length > d.s.masquees.length },
  { nom: 'Séparez les pièces', souris: 'Touche E, ou l’outil Vue éclatée en bas.', doigt: 'Outil Vue éclatée, en bas de l’écran.', fait: () => useScene.getState().scene.eclate.v > 0 },
]
export default function Tutoriel({ c, mobile, demande, fermer, gauche, cache }: { c: Contexte; cache: boolean; gauche: number; mobile: boolean; demande: boolean; fermer: () => void }) {
  const [i, setI] = useState(demande ? 0 : -1), [ok, setOk] = useState(false), depart = useRef<Depart | null>(null), tactile = matchMedia('(pointer: coarse)').matches, fini = i >= PAS.length, quitter = () => { usePrefs.getState().regler({ tuto: true }); fermer() }
  useEffect(() => { if (demande) setI(0) }, [demande])
  useEffect(() => {
    if (i < 0 || fini) return; const p = c.m.camera.pose; depart.current = { t: p.t, p: p.p, d: p.d, s: useScene.getState().scene }; setOk(false); let sorti = 0
    const id = setInterval(() => { if (!sorti && PAS[i].fait(c, depart.current!)) { sorti = window.setTimeout(() => setI((k) => k + 1), 850); setOk(true) } }, 150); return () => { clearInterval(id); clearTimeout(sorti) }
  }, [i, c, fini])
  const boite = cx('verre absolute z-30 rounded-2xl shadow-flotte', mobile ? 'inset-x-3 top-[calc(68px+env(safe-area-inset-top))]' : 'top-[72px] w-[340px]')
  if (i < 0 && cache) return null
  if (i < 0) return <aside aria-label="Tutoriel" style={mobile ? undefined : { left: gauche }} data-test="invitation" className={cx(boite, 'flex items-center gap-2 py-2 pr-2 pl-4')}><p className="flex-1 text-sm"><span className="block font-medium">Première visite ?</span><span className="block text-[13px] text-doux">Les gestes en une minute.</span></p><Bouton petit variante="plein" onClick={() => setI(0)} test="tuto-oui">Essayer</Bouton><BoutonIcone i={X} nom="Fermer cette proposition" test="tuto-non" taille={36} onClick={quitter} /></aside>
  return <aside aria-label="Tutoriel" style={mobile ? undefined : { left: gauche }} data-test="tutoriel" data-pas={i} className={cx(boite, 'p-4')}><div className="flex items-start gap-3"><span aria-hidden className={cx('mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-semibold', ok || fini ? 'bg-[#0B7A6E] text-white' : 'bg-accent-doux text-accent-texte')}>{ok || fini ? <Check size={16} /> : i + 1}</span><div className="min-w-0 flex-1" aria-live="polite"><p className="font-semibold">{fini ? 'Vous connaissez l’essentiel' : PAS[i].nom}</p><p className="mt-0.5 text-sm text-doux">{fini ? 'Le bouton Annuler revient en arrière, et toutes les commandes sont dans l’aide.' : tactile ? PAS[i].doigt : PAS[i].souris}</p></div><BoutonIcone i={X} nom="Quitter le tutoriel" test="tuto-quitter" taille={36} onClick={quitter} /></div>
    <div className="mt-3 flex items-center justify-between gap-3"><div className="flex gap-1" aria-hidden>{PAS.map((_, k) => <span key={k} className={cx('h-1.5 w-6 rounded-full', k < i || (k === i && ok) ? 'bg-accent' : 'bg-bord')} />)}</div>{fini ? <Bouton petit variante="plein" onClick={quitter} test="tuto-fin">Explorer</Bouton> : <Bouton petit onClick={() => setI(i + 1)} test="tuto-passer">Passer</Bouton>}</div></aside>
}
