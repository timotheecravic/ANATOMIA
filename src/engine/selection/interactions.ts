/** Souris, tactile et stylet : un geste = une intention, sans conflit entre outils. */
import type { Camera } from '../camera/camera'
export type Outil = 'selection' | 'deplacer' | 'pivoter' | 'zoomer' | 'mesure' | 'annotation' | 'piece' | 'dessin'
export interface Gestes {
  clic(x: number, y: number, e: { ajout: boolean; tactile: boolean }): void; double(x: number, y: number): void; contexte(x: number, y: number): void; survol(x: number, y: number): void; sortie(): void
  pieceDebut?(x: number, y: number): boolean; pieceBouge?(dx: number, dy: number, rot: boolean): void; pieceFin?(): void; trait?(x: number, y: number, phase: 0 | 1 | 2): void
}
export function brancher(el: HTMLElement, cam: Camera, g: Gestes, outil: () => Outil, bouge: (v: boolean) => void): () => void {
  const pts = new Map<number, { x: number; y: number; b: number }>(); let debut = { x: 0, y: 0, t: 0 }, glisse = false, dernier = { t: 0, x: 0, y: 0 }, pince = { d: 0, x: 0, y: 0 }, long = 0, mode: string = '', ignore = false
  const pos = (e: PointerEvent | MouseEvent | WheelEvent) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }
  const deux = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } }
  const down = (e: PointerEvent) => {
    if (e.target !== el && !(e.target as HTMLElement).dataset.scene) return
    el.setPointerCapture?.(e.pointerId); const p = pos(e); pts.set(e.pointerId, { ...p, b: e.button }); cam.stopInertie(); clearTimeout(long)
    if (pts.size === 1) {
      debut = { ...p, t: performance.now() }; glisse = false; ignore = false; const o = outil()
      mode = e.button === 2 || e.button === 1 || e.shiftKey && o !== 'selection' ? 'deplacer' : o === 'deplacer' ? 'deplacer' : o === 'zoomer' ? 'zoomer' : o === 'dessin' ? 'dessin' : o === 'piece' && g.pieceDebut?.(p.x, p.y) ? (e.altKey ? 'piece-rot' : 'piece') : 'pivoter'
      if (mode === 'dessin') g.trait?.(p.x, p.y, 0)
      if (e.pointerType !== 'mouse') long = window.setTimeout(() => { if (!glisse && pts.size === 1) { ignore = true; navigator.vibrate?.(12); g.contexte(p.x, p.y) } }, 520)
    } else if (pts.size === 2) { pince = deux(); glisse = true; mode = 'pince' }
  }
  const move = (e: PointerEvent) => {
    const p = pos(e), a = pts.get(e.pointerId)
    if (!a) { if (e.pointerType === 'mouse' && (e.target === el || (e.target as HTMLElement).dataset?.scene)) g.survol(p.x, p.y); return }
    const dx = p.x - a.x, dy = p.y - a.y; a.x = p.x; a.y = p.y
    if (pts.size >= 2) { const n = deux(); if (pince.d > 0) cam.zoomer(pince.d / Math.max(8, n.d), n.x, n.y); cam.deplacer(n.x - pince.x, n.y - pince.y); pince = n; return }
    if (!glisse && Math.hypot(p.x - debut.x, p.y - debut.y) > (e.pointerType === 'mouse' ? 4 : 9)) { glisse = true; clearTimeout(long); bouge(true) }
    if (!glisse || ignore) return
    if (mode === 'deplacer') cam.deplacer(dx, dy); else if (mode === 'zoomer') cam.zoomer(Math.exp(dy * 0.008 * cam.sensZoom)); else if (mode === 'dessin') g.trait?.(p.x, p.y, 1); else if (mode.startsWith('piece')) g.pieceBouge?.(dx, dy, mode === 'piece-rot'); else cam.rotation(dx, dy)
  }
  const up = (e: PointerEvent) => {
    const a = pts.get(e.pointerId); if (!a) return; clearTimeout(long); pts.delete(e.pointerId); if (pts.size) { if (pts.size === 1) { mode = 'pivoter'; glisse = true } return }
    bouge(false); const p = pos(e); if (mode === 'dessin') { g.trait?.(p.x, p.y, 2); return }
    if (mode.startsWith('piece') && glisse) { g.pieceFin?.(); return }
    if (glisse || ignore) return
    if (a.b === 2) { g.contexte(p.x, p.y); return }
    if (a.b !== 0) return
    const t = performance.now(); if (t - dernier.t < 320 && Math.hypot(p.x - dernier.x, p.y - dernier.y) < 24) { dernier.t = 0; g.double(p.x, p.y) } else { dernier = { t, ...p }; g.clic(p.x, p.y, { ajout: e.shiftKey || e.metaKey || e.ctrlKey, tactile: e.pointerType !== 'mouse' }) }
  }
  const annule = (e: PointerEvent) => { pts.delete(e.pointerId); clearTimeout(long); bouge(false) }
  const wheel = (e: WheelEvent) => { e.preventDefault(); const p = pos(e); if (e.ctrlKey || Math.abs(e.deltaY) >= Math.abs(e.deltaX) || e.deltaMode) { const k = e.deltaMode === 1 ? 18 : 1; cam.zoomer(Math.exp(Math.max(-90, Math.min(90, e.deltaY * k)) * (e.ctrlKey ? 0.011 : 0.0021) * cam.sensZoom), p.x, p.y) } else cam.deplacer(-e.deltaX * 0.8, 0) }
  const menu = (e: Event) => e.preventDefault(), leave = () => g.sortie()
  el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', annule); el.addEventListener('wheel', wheel, { passive: false }); el.addEventListener('contextmenu', menu); el.addEventListener('pointerleave', leave)
  return () => { clearTimeout(long); el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', annule); el.removeEventListener('wheel', wheel); el.removeEventListener('contextmenu', menu); el.removeEventListener('pointerleave', leave) }
}
