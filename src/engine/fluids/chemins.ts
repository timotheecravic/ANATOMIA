/** Plus court chemin dans le réseau des trajets : relie un point de la peau, un muscle ou un organe à la moelle ou au cœur. */
import type { V3 } from '@/data/atlas'
import type { Cle, Trajets } from './trajets'
export interface Pas { p: V3; sid: number; r: number }
const D = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])
interface Reseau { pts: V3[]; sid: number[]; ray: number[]; V: [number, number][][] }
const memo = new WeakMap<Trajets, Map<string, Reseau>>()
/** Les segments sont liés par leur amont et, à défaut, par la proximité de leurs extrémités. */
function reseau(T: Trajets, cles: Cle[], lien: number): Reseau {
  let m = memo.get(T); if (!m) memo.set(T, (m = new Map())); const nom = `${cles.join()}|${lien}`, deja = m.get(nom); if (deja) return deja
  const S = T.de(cles), ids = new Set(S.map((s) => s.i)), pts: V3[] = [], sid: number[] = [], ray: number[] = [], deb = new Map<number, number>(), V: [number, number][][] = [], relier = (a: number, b: number, k = 1) => { const d = D(pts[a], pts[b]) * k; V[a].push([b, d]); V[b].push([a, d]) }
  for (const s of S) { deb.set(s.i, pts.length); for (let i = 0; i < s.n; i++) { pts.push(T.point(s.o + i)); sid.push(s.sid); ray.push(T.rayon(s.o + i)); V.push([]); if (i) relier(pts.length - 2, pts.length - 1) } }
  const grille = new Map<string, number[]>(), cle = (p: V3) => p.map((x) => Math.floor(x / lien)).join(); pts.forEach((p, i) => { const k = cle(p), l = grille.get(k); if (l) l.push(i); else grille.set(k, [i]) })
  for (const s of S) { const b = deb.get(s.i)!; if (s.amont && ids.has(s.amont[0])) relier(b, deb.get(s.amont[0])! + s.amont[1]); for (const e of [b, b + s.n - 1]) { const p = pts[e], c = p.map((x) => Math.floor(x / lien)); for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) for (const j of grille.get([c[0] + x, c[1] + y, c[2] + z].join()) ?? []) if ((j < b || j >= b + s.n) && D(p, pts[j]) < lien) relier(e, j, 3) } }
  const r = { pts, sid, ray, V }; m.set(nom, r); return r
}
/** Trajet entre les points du réseau les plus proches de deux lieux ; vide si rien ne les relie. */
export function chemin(T: Trajets, cles: Cle[], de: V3, vers: V3, filtre?: (sid: number, p: V3) => boolean, lien = 0.006): Pas[] {
  const { pts, sid, ray, V } = reseau(T, cles, lien), ok = (i: number) => !filtre || filtre(sid[i], pts[i])
  const pres = (p: V3) => { let m = -1, d = Infinity; pts.forEach((q, i) => { if (!ok(i)) return; const e = D(p, q); if (e < d) { d = e; m = i } }); return m }, a = pres(de), z = pres(vers); if (a < 0 || z < 0) return []
  const dist = new Float64Array(pts.length).fill(Infinity), av = new Int32Array(pts.length).fill(-1), tas: [number, number][] = [[0, a]]; dist[a] = 0
  const pousser = (x: [number, number]) => { tas.push(x); let i = tas.length - 1; while (i) { const p = (i - 1) >> 1; if (tas[p][0] <= tas[i][0]) break; [tas[p], tas[i]] = [tas[i], tas[p]]; i = p } }, tirer = () => { const h = tas[0], f = tas.pop()!; if (tas.length) { tas[0] = f; let i = 0; for (;;) { const g = 2 * i + 1, d = g + 1; let m = i; if (g < tas.length && tas[g][0] < tas[m][0]) m = g; if (d < tas.length && tas[d][0] < tas[m][0]) m = d; if (m === i) break; [tas[m], tas[i]] = [tas[i], tas[m]]; i = m } } return h }
  while (tas.length) { const [d, i] = tirer(); if (i === z) break; if (d > dist[i]) continue; for (const [j, w] of V[i]) if (ok(j) && d + w < dist[j]) { dist[j] = d + w; av[j] = i; pousser([dist[j], j]) } }
  if (!isFinite(dist[z])) return []; const l: Pas[] = []; for (let i = z; i >= 0; i = av[i]) l.push({ p: pts[i], sid: sid[i], r: ray[i] }); return l.reverse()
}
