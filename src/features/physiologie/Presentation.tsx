/** Mode présentation : la scène en grand, une étape à la fois, un texte lisible depuis le fond d'une salle ou d'un cabinet. */
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react'
import { useEffect } from 'react'
import { useLecture } from '@/components/Transport'
import type { Processus, Projecteur } from '@/engine/physiology/atelier'
export function Presentation({ j, p, visiter, quitter }: { j: Projecteur; p: Processus; visiter: (i: number) => void; quitter: () => void }) {
  const k = useLecture(j, () => j.phase), lit = useLecture(j, () => j.lecture), n = p.etapes.length, e = p.etapes[k]
  const aller = (i: number) => { if (i < 0 || i >= n) return; j.pause(); j.aller(p.etapes[i].de + 1e-4); visiter(i); j.jouer() }
  // la lecture s'arrête à la fin de chaque étape : c'est la personne qui présente qui avance
  useEffect(() => { let i = j.phase; return j.on(() => { if (!j.lecture) { i = j.phase; return } const x = p.etapes[i]; if (x && j.sens > 0 && (j.u >= x.a - 0.004 || j.u < x.de - 0.004)) { j.pause(); j.aller(x.a - 0.003) } }) }, [j, p])
  useEffect(() => { const f = (ev: KeyboardEvent) => { const m: Record<string, () => void> = { ArrowRight: () => aller(j.phase + 1), PageDown: () => aller(j.phase + 1), ArrowLeft: () => aller(j.phase - 1), PageUp: () => aller(j.phase - 1), Escape: quitter }; if (m[ev.key]) { ev.preventDefault(); ev.stopImmediatePropagation(); m[ev.key]() } }; addEventListener('keydown', f, true); return () => removeEventListener('keydown', f, true) })
  const B = 'grid size-12 shrink-0 place-items-center rounded-2xl bg-creux transition hover:brightness-95 disabled:opacity-35 md:size-14'
  return <><p className="pointer-events-none absolute inset-x-16 top-[max(16px,env(safe-area-inset-top))] z-30 truncate text-center text-xl font-semibold tracking-tight md:text-3xl">{p.nom}</p>
    <button type="button" data-test="quitter-presentation" aria-label="Quitter la présentation" onClick={quitter} className="verre absolute top-[max(12px,env(safe-area-inset-top))] right-3 z-30 grid size-11 place-items-center rounded-2xl shadow-flotte"><X size={20} /></button>
    <section data-test="presentation" aria-label="Présentation" className="verre absolute inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-30 mx-auto flex max-w-5xl items-center gap-3 rounded-3xl p-3 shadow-flotte md:gap-5 md:p-5">
      <button type="button" data-test="pres-avant" aria-label="Étape précédente" disabled={k === 0} onClick={() => aller(k - 1)} className={B}><ChevronLeft size={26} /></button>
      <div className="min-w-0 flex-1 text-center" aria-live="polite"><p className="text-[13px] font-medium text-doux tabular-nums md:text-base">Étape {k + 1} sur {n}</p><p className="text-lg leading-tight font-semibold md:text-3xl">{e.nom}</p><p className="mx-auto mt-1 max-w-3xl text-[15px] leading-snug text-balance md:mt-2 md:text-[22px]">{e.texte}</p></div>
      <div className="flex flex-col gap-2 md:flex-row"><button type="button" data-test="pres-lire" aria-label={lit ? 'Pause' : 'Revoir l’étape'} onClick={() => (lit ? j.pause() : aller(k))} className={`${B} hidden md:grid`}>{lit ? <Pause size={24} /> : <Play size={24} />}</button><button type="button" data-test="pres-apres" aria-label="Étape suivante" disabled={k === n - 1} onClick={() => aller(k + 1)} className={`${B} !bg-plein text-white`}><ChevronRight size={26} /></button></div>
    </section></>
}
