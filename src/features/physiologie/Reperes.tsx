/** Noms affichés dans la scène d'un processus, partagés par le lecteur et les visites guidées. */
import { useEffect, useRef } from 'react'
import { useLecture } from '@/components/Transport'
import type { Contexte } from '@/engine/partage'
import type { Projecteur, Repere } from '@/engine/physiology/atelier'
/** Ce qui décide des noms écrits à l'écran : texte, posé dans le décor (^), discret (~). */
const cleDe = (l: Repere[]) => l.map((x) => x.t + (x.pose ? '^' : '') + (x.doux ? '~' : '')).join('|')
/** Noms ancrés dans la scène, écartés les uns des autres et reliés à leur point. */
export function Reperes({ c, j, mobile, grand }: { c: Contexte; j: Projecteur; mobile: boolean; /** visite en grand format */ grand?: boolean }) {
  const r = useRef<HTMLDivElement>(null), cle = useLecture(j, () => cleDe(j.film.reperes?.(j.u) ?? [])), noms = cle ? cle.split('|') : []
  useEffect(() => {
    const maj = () => {
      const e = r.current; if (!e) return; const L: Repere[] = j.film.reperes?.(j.u) ?? [], cam = c.m.camera, M = cam.zone(), mil = M.g + (cam.w - M.g - M.d) / 2
      if (e.dataset.cle !== cleDe(L)) return // une image peut être dessinée avant que les noms de la nouvelle étape soient en place
      const ecrits: { x: number; y: number; w: number }[] = [], ligne = grand && !mobile ? 21 : 15
      const P = L.map((x, i) => { const p = x.p ? (x.fixe ? x.p : x.sid !== undefined ? c.ctl.versCourant(x.sid, x.p) : j.a.point(x.p)) : c.ctl.versCourant(x.sid!, c.atlas.structures[x.sid!].ctr), q = cam.projeterPoint(p), n = e.children[i] as HTMLElement, w = n.dataset.w ? +n.dataset.w : ((n.dataset.w = String((n.lastElementChild as HTMLElement).offsetWidth)), +n.dataset.w); const dehors = q[0] < M.g - 8 || q[0] > cam.w - M.d + 8 || q[1] < M.h - 30 || q[1] > cam.h - M.b + 30; n.style.opacity = dehors ? '0' : '1'; if (x.pose) { // écrit dans le décor : reste dans l'écran, et passe au-dessus d'un autre nom qu'il toucherait
          const px = Math.min(cam.w - w / 2 - 5, Math.max(w / 2 + 5, q[0])); let py = q[1]; if (!dehors && x.t.length > 3) { for (const o of ecrits) if (Math.abs(o.x - px) < (o.w + w) / 2 + 4 && Math.abs(o.y - py) < ligne) py = o.y - ligne; ecrits.push({ x: px, y: py, w }) }
          (n.lastElementChild as HTMLElement).style.transform = 'translate(-50%,-50%)'; n.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px)` }
         return { x: q[0], y: q[1], ty: q[1], g: q[0] < mil, w, n, dehors: dehors || !!x.pose } }).filter((x) => !x.dehors)
      for (const g of [true, false]) { const l = P.filter((x) => x.g === g).sort((a, b) => a.y - b.y); for (let k = 0; k < 3; k++) for (let i = 1; i < l.length; i++) { const d = (grand ? 38 : 25) - (l[i].ty - l[i - 1].ty); if (d > 0) { l[i].ty += d / 2; l[i - 1].ty -= d / 2 } }
        // repoussés contre le haut ou le bas de la vue, ils se rangent les uns après les autres au lieu de se tasser
        let haut = M.h + 14, bas = cam.h - M.b - 12; for (const x of l) { x.ty = Math.max(x.ty, haut); haut = x.ty + (grand ? 38 : 25) }
        for (let i = l.length - 1; i >= 0; i--) { l[i].ty = Math.min(l[i].ty, bas); bas = l[i].ty - (grand ? 38 : 25) } }
      const e0 = mobile ? 22 : grand ? 54 : 34; for (const x of P) { const dx = x.g ? -e0 : e0, dy = Math.min(cam.h - M.b - 12, Math.max(M.h + 14, x.ty)) - x.y; let ox = dx; const bx = x.x + (x.g ? dx - x.w : dx); if (bx < M.g + 6) ox += M.g + 6 - bx; if (bx + x.w > cam.w - M.d - 6) ox -= bx + x.w - (cam.w - M.d - 6); x.n.style.transform = `translate(${x.x.toFixed(1)}px,${x.y.toFixed(1)}px)`; const li = x.n.children[1].firstElementChild as SVGLineElement; li.setAttribute('x2', ox.toFixed(1)); li.setAttribute('y2', dy.toFixed(1)); (x.n.lastElementChild as HTMLElement).style.transform = `translate(${(x.g ? ox - x.w : ox).toFixed(1)}px,calc(${dy.toFixed(1)}px - 50%))` }
    }
    maj(); return c.m.on('image', maj)
  }, [c, j, cle, mobile])
  return <div ref={r} data-test="reperes" data-cle={cle} className="pointer-events-none absolute inset-0 z-10 overflow-hidden">{noms.map((n, i) => n.includes('^') ? <div key={n + i} className="absolute top-0 left-0 transition-opacity duration-200"><span className={`absolute whitespace-nowrap ${grand ? 'text-[17px]' : 'text-[12px]'} leading-none ${n.endsWith('~') ? 'text-doux' : 'font-semibold'}`}>{n.replace(/[\^~]/g, '')}</span></div> : <div key={n + i} className="absolute top-0 left-0 transition-opacity duration-200"><span className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-texte ring-2 ring-carte" /><svg aria-hidden className="absolute overflow-visible" width="1" height="1"><line x1="0" y1="0" x2="0" y2="0" stroke="var(--texte)" strokeOpacity=".45" /></svg><span className={`absolute rounded-md whitespace-nowrap shadow-carte ${grand ? 'px-2.5 py-1 text-[17px] leading-tight' : 'px-2 py-0.5 text-[12px] leading-tight'} ${n.endsWith('~') ? 'bg-carte/85 text-doux' : 'bg-carte font-medium'}`}>{n.replace('~', '')}</span></div>)}</div>
}
