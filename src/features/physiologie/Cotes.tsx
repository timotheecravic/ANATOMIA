/** Comparaison avec le corps sain : les deux côtés de l'écran sont nommés et séparés. */
import type { Contexte } from '@/engine/partage'
const E = 'absolute rounded-full bg-carte px-4 py-1.5 text-[15px] font-semibold shadow-carte'
export function Cotes({ c, haut, sousVues }: { c: Contexte; /** l'un au-dessus de l'autre */ haut: boolean; /** place laissée au choix de la vue */ sousVues?: boolean }) {
  const M = c.m.camera.margesVers ?? c.m.camera.marges, L = { left: M.g, right: M.d, top: M.h, bottom: M.b }
  return <div aria-hidden className="pointer-events-none absolute inset-0 z-10"><div className="absolute" style={L}>{haut ? <><div className="absolute inset-x-6 top-1/2 h-px bg-bord" /><span className={`${E} left-3 text-[#2F8F5B]`} style={{ top: sousVues ? 54 : 4 }}>Sain</span><span className={`${E} top-[calc(50%+6px)] left-3 text-[#D8403C]`}>Atteint</span></> : <><div className="absolute top-4 bottom-0 left-1/2 w-px bg-bord" /><span className={`${E} left-1/4 -translate-x-1/2 text-[#2F8F5B]`} style={{ top: sousVues ? 66 : 12 }}>Sain</span><span className={`${E} left-3/4 -translate-x-1/2 text-[#D8403C]`} style={{ top: sousVues ? 66 : 12 }}>Atteint</span></>}</div></div>
}
