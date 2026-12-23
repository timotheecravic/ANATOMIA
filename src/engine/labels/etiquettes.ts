/** Étiquettes : colonnes latérales façon planche anatomique, lignes de liaison, sans superposition. */
import type { Atlas, Langue, V3 } from '@/data/atlas'
import type { ModeEtiquettes } from '@/state/scene'
import type { Moteur } from '../renderer/moteur'
const CAT: Partial<Record<ModeEtiquettes, string[]>> = { muscles: ['muscles'], os: ['squelette'], organes: ['coeur', 'respiratoire', 'digestif', 'urinaire', 'genital', 'endocrinien', 'snc', 'sens', 'lymphatique'], nerfs: ['nerfs', 'snc'], vaisseaux: ['arteres', 'veines', 'coeur'] }
interface Item { sid: number; p: V3; gauche: boolean; poids: number; el: HTMLButtonElement; ligne: SVGLineElement; pt: SVGCircleElement; y: number; h: number }
export class Etiquettes {
  mode: ModeEtiquettes = 'selection'; langue: Langue = 'fr'; echelle = 1; selection: number[] = []; clic: (sid: number) => void = () => {}; survol: (sid: number | null) => void = () => {}; courant: (sid: number, p: V3) => V3 = (_s, p) => p; filtre: ((sid: number) => boolean) | null = null
  private items = new Map<number, Item>(); private svg: SVGSVGElement; private minuteur = 0; private cours = false; private revoir = false
  constructor(private m: Moteur, private atlas: Atlas, private hote: HTMLElement) { this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); this.svg.setAttribute('class', 'etq-svg'); this.svg.setAttribute('aria-hidden', 'true'); hote.append(this.svg) }
  planifier(ms = 140) { clearTimeout(this.minuteur); this.minuteur = window.setTimeout(() => void this.calculer(), ms) }
  private async calculer() {
    if (this.cours) { this.revoir = true; return }
    if (this.mode === 'aucune' || this.mode === 'pointeur' || (this.mode === 'selection' && !this.selection.length)) { this.vider(); return }
    this.cours = true
    try {
      const vus = await this.m.pointage.carte(), cam = this.m.camera, sel = new Set(this.selection), L = cam.w - cam.marges.g - cam.marges.d, H = cam.h - cam.marges.h - cam.marges.b, cat = CAT[this.mode], ok = cat ? new Set(cat.map((c) => this.atlas.sys(c))) : null
      const place = Math.max(2, Math.floor(H / (24 * this.echelle))) * (L < 520 ? 1 : 2), max = this.mode === 'selection' ? 24 : this.mode === 'principales' ? Math.min(place, L < 520 ? 9 : 18) : Math.min(place, L < 520 ? 14 : 46)
      let c = [...vus].map(([sid, v]) => ({ sid, ...v })).filter((v) => { const s = this.atlas.structures[v.sid]; if (this.filtre && !this.filtre(v.sid)) return false; if (this.mode === 'selection') return sel.has(v.sid); if (sel.has(v.sid)) return true; if (ok) return ok.has(s.sys); if (s.attache || s.sys === this.atlas.sys('peau')) return this.mode === 'toutes'; return this.mode === 'toutes' ? true : v.n > 0.0006 })
      const doubles = new Set<string>(); c = c.sort((a, b) => (sel.has(b.sid) ? 1 : 0) - (sel.has(a.sid) ? 1 : 0) || b.n - a.n).filter((v) => { const k = this.atlas.nom(v.sid, this.langue).replace(/ (droite?s?|gauches?)$/, ''); if (this.mode !== 'selection' && doubles.has(k) && !sel.has(v.sid)) return false; doubles.add(k); return true }).slice(0, max)
      const cx = cam.marges.g + L / 2, garder = new Set(c.map((v) => v.sid)); for (const [k, it] of this.items) if (!garder.has(k)) this.retirer(k, it)
      let ng = 0, nd = 0; const demi = Math.ceil(max / (L < 520 ? 1 : 2))
      for (const v of c.sort((a, b) => a.y - b.y)) { const p = v.point, ex = this.items.get(v.sid); let g = ex ? ex.gauche : v.x * cam.w < cx; if (L < 520) g = false; else if (g && ng >= demi) g = false; else if (!g && nd >= demi) g = true; if (g) ng++; else nd++; const local = this.inverse(v.sid, p); if (ex) { ex.p = local; ex.gauche = g } else this.items.set(v.sid, this.creer(v.sid, local, g, v.n)) }
      for (const it of this.items.values()) { it.el.dataset.sel = sel.has(it.sid) ? '1' : ''; const t = this.atlas.nom(it.sid, this.langue); if (it.el.textContent !== t) it.el.textContent = t; it.h = it.el.offsetHeight }
      this.placer()
    } catch { /* contexte perdu : réessayé au prochain rendu */ } finally { this.cours = false; if (this.revoir) { this.revoir = false; this.planifier(60) } }
  }
  inverse: (sid: number, p: V3) => V3 = (_s, p) => p
  private creer(sid: number, p: V3, gauche: boolean, poids: number): Item {
    const el = document.createElement('button'), ns = 'http://www.w3.org/2000/svg', ligne = document.createElementNS(ns, 'line'), pt = document.createElementNS(ns, 'circle'); el.type = 'button'; el.className = 'etq'; el.style.opacity = '0'; pt.setAttribute('r', '2.4')
    el.onclick = () => this.clic(sid); el.onpointerenter = () => this.survol(sid); el.onpointerleave = () => this.survol(null); this.hote.append(el); this.svg.append(ligne, pt); return { sid, p, gauche, poids, el, ligne, pt, y: -1, h: 22 }
  }
  private retirer(k: number, it: Item) { it.el.remove(); it.ligne.remove(); it.pt.remove(); this.items.delete(k) }
  vider() { for (const [k, it] of this.items) this.retirer(k, it) }
  /** Appelé à chaque image : projette les ancres et empile les noms sans chevauchement. */
  placer() {
    if (!this.items.size) return; const cam = this.m.camera, ma = cam.marges, haut = ma.h + 6, bas = cam.h - ma.b - 6, col = [[] as (Item & { ax: number; ay: number; z: number })[], [] as (Item & { ax: number; ay: number; z: number })[]]
    let x0 = 1e9, x1 = -1e9; const P: [Item, number, number, number][] = []
    for (const it of this.items.values()) { const [x, y, z] = cam.projeterPoint(this.courant(it.sid, it.p)); P.push([it, x, y, z]); x0 = Math.min(x0, x); x1 = Math.max(x1, x) }
    const L = cam.w - ma.g - ma.d, ecart = Math.min(120, L * 0.09)
    for (const [it, ax, ay, z] of P) { const vis = z > -1 && z < 1 && ax > ma.g - 40 && ax < cam.w - ma.d + 40 && ay > haut - 60 && ay < bas + 60; it.el.style.opacity = vis ? '1' : '0'; it.el.style.pointerEvents = vis ? 'auto' : 'none'; it.ligne.style.opacity = it.pt.style.opacity = vis ? '1' : '0'; if (vis) col[it.gauche ? 0 : 1].push(Object.assign(it, { ax, ay, z })) }
    for (const c of [0, 1]) {
      const l = col[c].sort((a, b) => a.ay - b.ay); let y = haut; for (const it of l) { it.y = Math.max(y, it.ay - it.h / 2); y = it.y + it.h + 3 } const dep = y - 3 - bas; if (dep > 0) { let lim = bas; for (let i = l.length - 1; i >= 0; i--) { const it = l[i]; it.y = Math.min(it.y, lim - it.h); lim = it.y - 3 } }
      for (const it of l) { const w = it.el.offsetWidth, bx = c === 0 ? Math.max(ma.g + 8, Math.min(x0 - ecart, it.ax - 30) - w) : Math.min(cam.w - ma.d - w - 8, Math.max(x1 + ecart, it.ax + 30)), ex = c === 0 ? bx + w + 2 : bx - 2; it.el.style.transform = `translate(${bx.toFixed(1)}px,${it.y.toFixed(1)}px)`; it.ligne.setAttribute('x1', ex.toFixed(1)); it.ligne.setAttribute('y1', (it.y + it.h / 2).toFixed(1)); it.ligne.setAttribute('x2', it.ax.toFixed(1)); it.ligne.setAttribute('y2', it.ay.toFixed(1)); it.pt.setAttribute('cx', it.ax.toFixed(1)); it.pt.setAttribute('cy', it.ay.toFixed(1)); it.ligne.dataset.sel = it.pt.dataset.sel = it.el.dataset.sel ?? '' }
    }
  }
  get nombre() { return this.items.size }
  /** Pour l'export d'image : positions courantes. */
  releve() { return [...this.items.values()].filter((i) => i.el.style.opacity === '1').map((i) => { const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(i.el.style.transform)!; return { texte: i.el.textContent!, x: +m[1], y: +m[2], w: i.el.offsetWidth, h: i.h, x1: +i.ligne.getAttribute('x1')!, y1: +i.ligne.getAttribute('y1')!, x2: +i.ligne.getAttribute('x2')!, y2: +i.ligne.getAttribute('y2')!, sel: !!i.el.dataset.sel } }) }
  dispose() { clearTimeout(this.minuteur); this.vider(); this.svg.remove() }
}
