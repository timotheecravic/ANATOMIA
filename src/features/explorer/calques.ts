/** Notes, mesures et reliefs : jointes aux liens et aux fichiers de scène, redessinées dans les images enregistrées. */
import type { V3 } from '@/data/atlas'
import { useLocal, type Annotation, type Mesure, type PointAncre } from '@/state/prefs'
import { useOutils } from './outils-etat'
type Ids = { id: (sid: number) => string; sid: (id: string) => number | undefined }
type P = [string, number, number, number]
export interface ReperesExport { n?: { i: string; t: Annotation['type']; p: P[]; x: string; c: string }[]; m?: { i: string; t: Mesure['type']; p: P[] }[]; r?: { s: string; c: string | null; t: boolean } }
const r4 = (x: number) => +x.toFixed(4)
export function exporterReperes(ids: Ids, L: { annotations: Annotation[]; mesures: Mesure[] } = useLocal.getState(), R = useOutils.getState().reliefs): ReperesExport | undefined {
  const pts = (l: PointAncre[]) => l.map((q): P => [ids.id(q.sid), r4(q.p[0]), r4(q.p[1]), r4(q.p[2])]), e: ReperesExport = {}
  if (L.annotations.length) e.n = L.annotations.map((a) => ({ i: a.id, t: a.type, p: pts(a.pts), x: a.texte, c: a.col }))
  if (L.mesures.length) e.m = L.mesures.map((a) => ({ i: a.id, t: a.type, p: pts(a.pts) }))
  if (R) e.r = { s: ids.id(R.sid), c: R.choix, t: R.tous }
  return Object.keys(e).length ? e : undefined
}
/** Contrôle tout ce qui vient d'un lien ou d'un fichier : rien d'inconnu n'est gardé. */
export function lireReperes(x: unknown, ids: Ids): { annotations: Annotation[]; mesures: Mesure[]; reliefs: { sid: number; choix: string | null; tous: boolean } | null } {
  const e = (x && typeof x === 'object' ? x : {}) as Record<string, any>, liste = (l: unknown, n: number): any[] => (Array.isArray(l) ? l.slice(0, n).filter((o) => o && typeof o === 'object' && /^[\w-]{1,40}$/.test(String(o.i))) : [])
  const pts = (l: unknown): PointAncre[] | null => { if (!Array.isArray(l) || !l.length || l.length > 400) return null; const o: PointAncre[] = []; for (const q of l) { const sid = Array.isArray(q) ? ids.sid(String(q[0])) : undefined, p = Array.isArray(q) ? q.slice(1, 4) : []; if (sid === undefined || p.length !== 3 || !p.every((v) => typeof v === 'number' && Math.abs(v) < 5)) return null; o.push({ sid, p: p as unknown as V3 }) } return o }
  const annotations = liste(e.n, 200).flatMap((o): Annotation[] => { const p = pts(o.p), t = o.t as Annotation['type']; return p && ((t === 'epingle' && p.length === 1) || (t === 'fleche' && p.length === 2) || (t === 'dessin' && p.length > 1)) ? [{ id: String(o.i), type: t, pts: p, texte: String(o.x ?? '').slice(0, 400), col: /^#[0-9a-f]{6}$/i.test(o.c) ? o.c : '#6366F1', date: Date.now() }] : [] })
  const mesures = liste(e.m, 200).flatMap((o): Mesure[] => { const p = pts(o.p); return p && ((o.t === 'distance' && p.length === 2) || (o.t === 'angle' && p.length === 3)) ? [{ id: String(o.i), type: o.t, pts: p }] : [] })
  const sr = e.r && typeof e.r === 'object' ? ids.sid(String(e.r.s)) : undefined; return { annotations, mesures, reliefs: sr === undefined ? null : { sid: sr, choix: e.r.c ? String(e.r.c).slice(0, 120) : null, tous: !!e.r.t } }
}
/** Ajoute les repères reçus aux vôtres, sans doublon. */
export function importerReperes(x: unknown, ids: Ids): number {
  if (!x) return 0; const r = lireReperes(x, ids); let n = 0
  useLocal.getState().noter((l) => { const a = r.annotations.filter((o) => !l.annotations.some((y) => y.id === o.id)), m = r.mesures.filter((o) => !l.mesures.some((y) => y.id === o.id)); n = a.length + m.length; return { annotations: [...l.annotations, ...a], mesures: [...l.mesures, ...m] } })
  if (r.reliefs) setTimeout(() => useOutils.getState().regler({ reliefs: r.reliefs }), 150); return n
}
const visible = (e: Element) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.05 }
function cadre(g: CanvasRenderingContext2D, k: number, o: DOMRect, e: HTMLElement, fond: string, texte: string, taille: number, bord?: string) {
  const r = e.getBoundingClientRect(), x = (r.left - o.left) * k, y = (r.top - o.top) * k, w = r.width * k, h = r.height * k; g.fillStyle = fond; g.beginPath(); g.roundRect(x, y, w, h, 7 * k); g.fill(); if (bord) { g.fillStyle = bord; g.beginPath(); g.roundRect(x, y, 4 * k, h, [7 * k, 0, 0, 7 * k]); g.fill() }
  g.font = `600 ${taille * k}px "Inter Variable", sans-serif`; g.fillStyle = texte; g.textAlign = 'left'; g.textBaseline = 'middle'; const mots = (e.textContent ?? '').split(/\s+/).filter(Boolean), l: string[] = [], max = w - (bord ? 18 : 12) * k
  for (const m of mots) { const t = l.length ? `${l.at(-1)} ${m}` : m; if (l.length && g.measureText(t).width <= max + 2) l[l.length - 1] = t; else l.push(m) } const pas = taille * 1.45 * k; l.forEach((t, i) => g.fillText(t, x + (bord ? 11 : 7) * k, y + h / 2 + (i - (l.length - 1) / 2) * pas))
}
/** Redessine dans l'image ce qui est posé au-dessus de la scène : traits, points et noms visibles. */
export function dessinerCalques(g: CanvasRenderingContext2D, k: number, scene: Element) {
  const o = scene.getBoundingClientRect(), css = getComputedStyle(document.documentElement), col = (n: string) => css.getPropertyValue(n).trim(); g.save(); g.lineCap = 'round'; g.lineJoin = 'round'
  for (const e of document.querySelectorAll<SVGGElement>('[data-calque="reperes"] g[data-id]')) {
    if (e.style.display === 'none') continue; const s = e.ownerSVGElement!.getBoundingClientRect(), p = e.querySelector('path'); g.setTransform(k, 0, 0, k, (s.left - o.left) * k, (s.top - o.top) * k)
    if (p?.getAttribute('d')) { const c = getComputedStyle(p), d = p.getAttribute('d')!; if (c.stroke !== 'none') { g.strokeStyle = c.stroke; g.lineWidth = parseFloat(c.strokeWidth); g.stroke(new Path2D(d)); if (p.hasAttribute('marker-end')) { const q = d.split(/[ML ]/).filter(Boolean).map(Number), [xa, ya, xb, yb] = q.slice(-4), a = Math.atan2(yb - ya, xb - xa); g.fillStyle = c.stroke; g.beginPath(); for (const [u, v] of [[2, 0], [-10, 6], [-10, -6]]) g.lineTo(xb + u * Math.cos(a) - v * Math.sin(a), yb + u * Math.sin(a) + v * Math.cos(a)); g.fill() } } }
    for (const q of e.querySelectorAll('circle')) { const c = getComputedStyle(q); g.beginPath(); g.arc(+q.getAttribute('cx')!, +q.getAttribute('cy')!, +q.getAttribute('r')!, 0, 7); g.fillStyle = c.fill; g.fill(); g.strokeStyle = c.stroke; g.lineWidth = parseFloat(c.strokeWidth); g.stroke() }
  }
  g.setTransform(1, 0, 0, 1, 0, 0)
  for (const e of document.querySelectorAll<HTMLElement>('[data-test="calque-reliefs"] .relief')) { if (e.style.display === 'none') continue; const pt = e.querySelector('i'), nom = e.querySelector('span'), choisi = e.getAttribute('aria-pressed') === 'true'; if (pt && visible(pt)) { const r = pt.getBoundingClientRect(); g.beginPath(); g.arc((r.left + r.width / 2 - o.left) * k, (r.top + r.height / 2 - o.top) * k, 4.5 * k, 0, 7); g.fillStyle = col('--accent'); g.fill(); g.lineWidth = 2 * k; g.strokeStyle = '#fff'; g.stroke() } if (nom && e.dataset.nom && visible(nom)) cadre(g, k, o, nom, choisi ? col('--plein') || col('--accent') : col('--carte'), choisi ? '#fff' : col('--texte'), 12) }
  for (const e of document.querySelectorAll<HTMLElement>('[data-calque="reperes"] [data-test="mesure"], [data-calque="reperes"] [data-test="note"]')) if (visible(e)) { const note = e.dataset.test === 'note'; cadre(g, k, o, e, note ? col('--carte') : col('--plein') || col('--accent'), note ? col('--texte') : '#fff', note ? 13 : 12, note ? e.style.borderLeftColor : undefined) }
  g.restore()
}
