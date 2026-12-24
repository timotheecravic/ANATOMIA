/** Position de chaque sommet le long du tube digestif et des uretères, pour y faire passer des ondes de contraction. */
import type { V3 } from '@/data/atlas'
import type { Bloc } from '../renderer/bloc'
import type { Atelier } from './atelier'
export class Tube {
  /** Chaîne de structures : début et longueur de chacune sur une même abscisse, en mètres. */
  debut = new Map<number, number>(); lon = new Map<number, number>(); total = 0; private ax = new Map<number, { p: V3[]; s: number[] }>()
  constructor(private a: Atelier, chaines: number[][], cle: 'digestif' | 'uretere') {
    for (const ch of chaines) { let S = 0; for (const sid of ch) { const seg = a.trajets.parSid(sid).filter((x) => x.cle === cle).sort((x, y) => y.lon - x.lon)[0]; if (!seg) continue; const p = a.trajets.ligne(seg), s = [S]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2])); this.ax.set(sid, { p, s }); this.debut.set(sid, S); S = s[s.length - 1]; this.lon.set(sid, S - this.debut.get(sid)!) } this.total = Math.max(this.total, S) }
    a.m.arcs = (b) => this.arcs(b); for (const b of a.m.blocs) b.arc = false; a.m.recomposer()
  }
  private arcs(b: Bloc): Float32Array | null {
    if (!b.maille || !b.sids.some((s) => this.ax.has(s))) return null; const M = b.maille, A = new Float32Array(M.pos.length / 4), f = M.echelle / 65535, d = M.decalage
    for (const sid of b.sids) { const L = this.ax.get(sid); if (!L) continue; const st = this.a.atlas.structures[sid], pl = b.niveau === 2 ? st.h : st.l, n = L.p.length; let k = 0
      for (let v = pl[2]; v < pl[2] + pl[3]; v++) { const x = M.pos[v * 4] * f + d[0], y = M.pos[v * 4 + 1] * f + d[1], z = M.pos[v * 4 + 2] * f + d[2]; let best = Infinity; const pas = n > 60 ? 3 : 1; for (let i = 0; i < n; i += pas) { const q = L.p[i], e = (q[0] - x) ** 2 + (q[1] - y) ** 2 + (q[2] - z) ** 2; if (e < best) { best = e; k = i } }
        const a = L.p[Math.max(0, k - 1)], c = L.p[Math.min(n - 1, k + 1)], ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], l = Math.hypot(ux, uy, uz) || 1, q = L.p[k]; A[v] = L.s[k] + Math.max(-0.01, Math.min(0.01, ((x - q[0]) * ux + (y - q[1]) * uy + (z - q[2]) * uz) / l)) } }
    return A
  }
  /** Point de l'axe et structure à une abscisse donnée. */
  en(s: number): { p: V3; sid: number } { for (const [sid, L] of this.ax) { const a = L.s[0], b = L.s[L.s.length - 1]; if (s >= a && s <= b) { let i = 0; while (i < L.s.length - 2 && L.s[i + 1] < s) i++; const t = (s - L.s[i]) / (L.s[i + 1] - L.s[i] || 1), p = L.p[i], q = L.p[i + 1]; return { sid, p: [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t] } } } const d = [...this.ax].pop()!; return { sid: d[0], p: d[1].p[d[1].p.length - 1] } }
  axe(sid: number) { return this.ax.get(sid)?.p ?? [] }
}
