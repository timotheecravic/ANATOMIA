/** Petit repère d'orientation interactif : faces du corps cliquables, à glisser pour tourner. */
import { useEffect, useRef } from 'react'
import { VUES, type Vue } from '@/engine/camera/camera'
import type { Moteur } from '@/engine/renderer/moteur'
const F: { v: Vue; t: string; d: [number, number, number]; nom: string }[] = [{ v: 'face', t: 'Face', d: [0, 0, 1], nom: 'Vue de face' }, { v: 'dos', t: 'Dos', d: [0, 0, -1], nom: 'Vue de dos' }, { v: 'gauche', t: 'G', d: [1, 0, 0], nom: 'Vue du côté gauche' }, { v: 'droite', t: 'D', d: [-1, 0, 0], nom: 'Vue du côté droit' }, { v: 'dessus', t: 'Haut', d: [0, 1, 0], nom: 'Vue de dessus' }, { v: 'dessous', t: 'Bas', d: [0, -1, 0], nom: 'Vue de dessous' }]
export function Repere3D({ m, onVue, compact }: { m: Moteur; onVue: (v: Vue) => void; compact?: boolean }) {
  const g = useRef<HTMLDivElement>(null), T = compact ? 72 : 96, R = T * 0.36
  useEffect(() => { const maj = () => { const e = g.current; if (!e) return; const { x, y, z } = m.camera.axes(); F.forEach((f, i) => { const b = e.children[i] as HTMLElement, d = f.d, px = d[0] * x[0] + d[1] * x[1] + d[2] * x[2], py = d[0] * y[0] + d[1] * y[1] + d[2] * y[2], pz = d[0] * z[0] + d[1] * z[1] + d[2] * z[2]; b.style.transform = `translate(-50%,-50%) translate(${(px * R).toFixed(1)}px,${(-py * R).toFixed(1)}px) scale(${(0.82 + pz * 0.2).toFixed(3)})`; b.style.opacity = (pz > -0.25 ? 1 : 0.38).toString(); b.style.zIndex = String(Math.round(pz * 10) + 12); b.dataset.devant = pz > 0.86 ? '1' : '' }) }; maj(); return m.on('image', maj) }, [m, R])
  const gl = useRef<{ x: number; y: number; b: boolean } | null>(null)
  return <div className="relative touch-none rounded-full border border-bord/70 bg-[var(--verre)]" style={{ width: T, height: T }} role="group" aria-label="Repère d’orientation" onPointerDown={(e) => { gl.current = { x: e.clientX, y: e.clientY, b: false } }} onPointerMove={(e) => { const p = gl.current; if (!p || !e.buttons) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; if (p.b || Math.hypot(dx, dy) > 4) { p.b = true; m.camera.rotation(dx * 1.6, dy * 1.6); p.x = e.clientX; p.y = e.clientY } }} onPointerUp={() => setTimeout(() => (gl.current = null))} onDoubleClick={() => onVue('perspective')}>
    <div ref={g} className="absolute top-1/2 left-1/2">{F.map((f) => <button key={f.v} type="button" title={f.nom} aria-label={f.nom} data-test={`vue-${f.v}`} onClick={() => { if (!gl.current?.b) onVue(f.v) }} className="absolute grid h-6 min-w-6 place-items-center rounded-full border border-bord bg-carte px-1.5 text-[10px] font-semibold text-doux hover:border-accent hover:text-texte data-[devant='1']:border-accent data-[devant='1']:bg-accent data-[devant='1']:text-white">{f.t}</button>)}</div>
  </div>
}
export { VUES }
