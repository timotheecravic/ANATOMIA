/** Grands noms reliés aux structures par des flèches, pour la visite sur ordinateur : ils suivent le modèle quand il tourne, s'assemble ou bouge. */
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import type { V3 } from '@/data/atlas'
import type { Nom } from '@/data/apprendre/cours'
import { chargerReliefs, modelesDecrits, reliefsDe, type Reliefs } from '@/data/reliefs'
import type { Contexte } from '@/engine/partage'
interface Item { cle: string; texte: string; sids: number[]; doux: boolean; fixe?: { sid: number; p: V3; n: V3 } }
const NS = 'http://www.w3.org/2000/svg'
/** Base des reliefs, demandée seulement quand une étape en montre. */
function useReliefs(oui: boolean) { const [b, set] = useState<Reliefs | null>(null); useEffect(() => { if (oui && !b) void chargerReliefs().then(set).catch(() => {}) }, [oui, b]); return b }
export function Fleches({ c, noms, titre, cible, cadre }: { c: Contexte; noms: Nom[]; /** fin du titre : départ de la grande flèche */ titre: RefObject<HTMLElement | null>; /** structure désignée par le titre */ cible: number[] | null; /** pièces à contourner */ cadre: number[] }) {
  const hote = useRef<HTMLDivElement>(null), svg = useRef<SVGSVGElement>(null), b = useReliefs(noms.some((n) => n.relief)), grand = useRef<HTMLDivElement>(null)
  const L = useMemo<Item[]>(() => noms.flatMap((n, i): Item[] => {
    if (!n.relief) return [{ cle: `n${i}${n.texte}`, texte: n.texte, sids: n.sids, doux: false }]; if (!b) return []
    for (const s of n.sids) { const R = reliefsDe(c.atlas, b, s), r = R.find((x) => x.id === n.relief) ?? modelesDecrits(c.atlas, b, s).flatMap((k) => { const o = reliefsDe(c.atlas, b, k).find((x) => x.id === n.relief), A = c.atlas.structures[k], B = c.atlas.structures[s]; return o ? [{ ...o, p: o.p.map((v, a) => B.min[a] + ((v - A.min[a]) / (A.max[a] - A.min[a])) * (B.max[a] - B.min[a])) as V3 }] : [] })[0]; if (r) return [{ cle: `r${i}${r.id}`, texte: r.fr.replace(/ (du|de la|de l’os|de l’|des) (fémur|tibia|fibula|humérus|radius|ulna|clavicule|scapula|mandibule|os [a-zéèï]+|[a-zéèï]+ien|calcanéus|talus|sacrum|vertèbre|côte|axis|atlas|sphénoïde|hamatum).*$/, ''), sids: [s], doux: true, fixe: { sid: s, p: r.p, n: r.n } }] } return []
  }), [noms, b, c])
  useEffect(() => {
    const H = hote.current, G = svg.current; if (!H || !G) return; const { m, ctl, atlas } = c, cam = m.camera, defaut = (l: number[]) => { const s = [...l].sort((x, y) => atlas.structures[y].vol - atlas.structures[x].vol)[0]; return { sid: s, p: atlas.structures[s].ctr } }
    const tous: (Item & { a: { sid: number; p: V3 }; el: HTMLElement | null; t: [SVGPathElement, SVGPathElement]; w: number; h: number; g: boolean | null; vu: boolean })[] = [...(cible?.length ? [{ cle: '*', texte: '', sids: cible, doux: false }] : []), ...L].map((x) => { const mk = (cl: string) => { const e = document.createElementNS(NS, 'path'); e.setAttribute('class', cl); G.append(e); return e }, gr = x.cle === '*', el = gr ? null : (H.querySelector(`[data-cle="${CSS.escape(x.cle)}"]`) as HTMLElement); return { ...x, a: x.fixe ?? defaut(x.sids), el, t: [mk('fl-halo'), mk(gr ? 'fl fl-titre' : x.doux ? 'fl fl-doux' : 'fl')] as [SVGPathElement, SVGPathElement], w: el?.offsetWidth ?? 0, h: el?.offsetHeight ?? 0, g: null, vu: true } })
    let minuteur = 0, dernier = '', mort = false, cours = false
    // point vraiment visible de chaque structure, relevé quand la vue se pose
    const viser = async () => { if (cours || mort) return; cours = true; try { const vus = await m.pointage.carte(); if (mort) return; for (const x of tous) { if (x.fixe) continue; let best = 0, k = -1; for (const s of x.sids) { const v = vus.get(s); if (v && v.n > best) { best = v.n; k = s } } if (k >= 0) x.a = { sid: k, p: ctl.versRepos(k, vus.get(k)!.point) } } placer() } catch { /* contexte perdu */ } finally { cours = false } }
    const trace = (x: (typeof tous)[number], d: string) => { x.t[0].setAttribute('d', d); x.t[1].setAttribute('d', d) }, voir = (x: (typeof tous)[number], v: boolean) => { for (const e of x.t) e.style.opacity = v ? '' : '0'; if (x.el) x.el.style.opacity = v ? '1' : '0' }
    /** bord droit réel des lignes de texte sous le titre */
    let bord = 0; const bordTexte = () => { if (!bord) { const h = titre.current?.closest('h2'); for (const e of h?.parentElement?.querySelectorAll('p, dl') ?? []) if (h!.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING) { const g = document.createRange(); g.selectNodeContents(e); for (const q of g.getClientRects()) bord = Math.max(bord, q.right) } } return bord }
    const placer = () => {
      const M = cam.margesVers ?? cam.marges, R = H.getBoundingClientRect(), haut = M.h + 12, bas = cam.h - M.b - 8, zg = M.g, zd = cam.w - M.d, z = cam.axes().z; let x0 = 1e9, x1 = -1e9
      const bo = ctl.boite(cadre.length ? cadre : tous.flatMap((x) => x.sids)); if (!bo.vide) for (let i = 0; i < 8; i++) { const [x] = cam.projeterPoint([i & 1 ? bo.max[0] : bo.min[0], i & 2 ? bo.max[1] : bo.min[1], i & 4 ? bo.max[2] : bo.min[2]]); x0 = Math.min(x0, x); x1 = Math.max(x1, x) }
      const mil = (Math.max(zg, x0) + Math.min(zd, x1)) / 2, P = tous.map((x) => { const [ax, ay, az] = cam.projeterPoint(ctl.versCourant(x.a.sid, x.a.p)), face = !x.fixe || x.fixe.n[0] * z[0] + x.fixe.n[1] * z[1] + x.fixe.n[2] * z[2] > -0.12; return { x, ax, ay, ok: az < 1 && ax > zg - 60 && ax < cam.w + 10 && ay > haut - 50 && ay < bas + 50 && face } })
      for (const p of P) voir(p.x, p.ok)
      const t = P.find((p) => p.x.cle === '*'), fin = titre.current; let route: ((x: number) => number) | null = null
      if (t && fin) { const r = fin.getBoundingClientRect(), ox = r.right - R.left + 18, oy = r.top + r.height / 2 - R.top, ow = Math.max(ox, Math.min(t.ax - 90, t.ay > oy + 24 ? bordTexte() - R.left + 14 : ox)), dx = t.ax - ow
        // la flèche file tout droit au-dessus du texte, puis descend vers la structure
        if (dx > 40) { trace(t.x, `M${ox.toFixed(1)} ${oy.toFixed(1)}H${ow.toFixed(1)}C${(ow + dx * 0.55).toFixed(1)} ${oy.toFixed(1)} ${(t.ax - dx * 0.3).toFixed(1)} ${(t.ay + (oy - t.ay) * 0.1).toFixed(1)} ${t.ax.toFixed(1)} ${t.ay.toFixed(1)}`); if (t.ok) route = (x) => { const k = Math.min(1, Math.max(0, (x - ow) / dx)), e = k * k * (3 - 2 * k); return oy + (t.ay - oy) * e } } else voir(t.x, false) }
      const col = P.filter((p) => p.ok && p.x.el), demi = Math.ceil(col.length / 2) + (col.length > 3 ? 1 : 0); let ng = 0, nd = 0; for (const p of [...col].sort((a, b) => Math.abs(b.ax - mil) - Math.abs(a.ax - mil))) { let g = p.x.g ?? p.ax < mil; if (g && ng >= demi) g = false; else if (!g && nd >= demi) g = true; if (g) ng++; else nd++; p.x.g = g }
      for (const g of [true, false]) {
        const l = col.filter((p) => p.x.g === g).sort((a, b) => a.ay - b.ay), Y: number[] = []; let y = haut; l.forEach((p, i) => { Y[i] = Math.max(y, p.ay - p.x.h / 2 - (l.length > 1 ? (l.length / 2 - i) * 4 : 26)); y = Y[i] + p.x.h + 10 }); let lim = bas; for (let i = l.length - 1; i >= 0; i--) { Y[i] = Math.min(Y[i], lim - p_h(l[i])); lim = Y[i] - 10 }
        // la grande flèche du titre passe à gauche : un nom qu'elle couperait se décale au-dessus ou au-dessous
        if (g && route) for (let pass = 0; pass < 2; pass++) l.forEach((p, i) => { const { h } = p.x, yc = route(Math.max(zg + 20, Math.min(x0 - 54, p.ax - 60)) - p.x.w / 2), d = Y[i] + h / 2 - yc; if (Math.abs(d) < h / 2 + 9) { const sens = l.length > 1 && i > 0 ? 1 : p.ay > yc + 4 ? 1 : -1; Y[i] = yc + sens * (h / 2 + 11) - h / 2; for (let k = i + 1; k < l.length; k++) Y[k] = Math.max(Y[k], Y[k - 1] + p_h(l[k - 1]) + 8) } })
        l.forEach((p, i) => { const { w, h } = p.x, bx = g ? Math.max(zg + 20, Math.min(x0 - 54, p.ax - 60) - w) : Math.min(zd - w - 18, Math.max(x1 + 54, p.ax + 60)), ly = Y[i] + h / 2, lx = g ? bx + w + 8 : bx - 8, dx = p.ax - lx; p.x.el!.style.transform = `translate(${bx.toFixed(1)}px,${Y[i].toFixed(1)}px)`; trace(p.x, `M${lx.toFixed(1)} ${ly.toFixed(1)}C${(lx + dx * 0.45).toFixed(1)} ${ly.toFixed(1)} ${(p.ax - dx * 0.3).toFixed(1)} ${(p.ay + (ly - p.ay) * 0.12).toFixed(1)} ${p.ax.toFixed(1)} ${p.ay.toFixed(1)}`) })
      }
    }
    const p_h = (p: { x: { h: number } }) => p.x.h
    const off = m.on('image', () => { placer(); const p = cam.pose, k = `${p.c.map((v) => v.toFixed(4))}${p.d.toFixed(4)}${p.t.toFixed(3)}${p.p.toFixed(3)}`; if (k !== dernier) { dernier = k; clearTimeout(minuteur); minuteur = window.setTimeout(() => void viser(), 260) } })
    placer(); minuteur = window.setTimeout(() => void viser(), 500); const re = [120, 400, 1400, 2600].map((ms) => window.setTimeout(() => ((bord = 0), ms > 1000 ? void viser() : placer()), ms)), ob = new ResizeObserver(() => { bord = 0; for (const x of tous) { x.w = x.el?.offsetWidth ?? 0; x.h = x.el?.offsetHeight ?? 0 } placer() }); ob.observe(H)
    return () => { mort = true; off(); clearTimeout(minuteur); re.forEach(clearTimeout); ob.disconnect(); for (const x of tous) x.t.forEach((e) => e.remove()) }
  }, [c, L, cible, cadre, titre])
  return <div ref={hote} data-test="fleches" className="fleches pointer-events-none absolute inset-0 z-10 overflow-hidden"><svg ref={svg} aria-hidden className="absolute inset-0 size-full"><defs>{(['fl-p', 'fl-p-titre'] as const).map((id) => <marker key={id} id={id} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth={id === 'fl-p' ? 6.5 : 6} markerHeight={id === 'fl-p' ? 6.5 : 6} orient="auto-start-reverse"><path d="M0.8 0.8 9.2 5 0.8 9.2 3 5z" className={id} /></marker>)}</defs></svg><div ref={grand}>{L.map((x) => <span key={x.cle} data-cle={x.cle} className={`fl-nom ${x.doux ? 'fl-nom-doux' : ''}`}>{x.texte}</span>)}</div></div>
}
