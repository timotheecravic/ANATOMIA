/** Catalogue publié rangé par colonnes : deux fois plus léger à télécharger que le fichier de travail, sans aucune perte.
 *  Compacté à la compilation (scripts/vite/compact.ts), déplié par Atlas. Les voisins de chaque pièce, utiles à la fiche seulement, sont à part. */
type Ligne = any[]
export interface Compact { n: number; k: unknown[]; att: [number, unknown][]; ext: [number, unknown][]; axe: [number, unknown][] }
const E4 = 1e4, ent = (x: number) => Math.round(x * E4), ecarts = (l: number[]) => l.map((x, i) => x - (i ? l[i - 1] : 0)), cumul = (l: number[]) => { let s = 0; return l.map((x) => (s += x)) }
/** Colonnes d'une ligne : 0 concept, 1 côté, 2 bloc, 3-4 couleurs, 5 matière, 6-8 centre, 9-11 min, 12-14 max, 15-17 profondeur et volume, 18-19 place dans les blocs, 20 fermé, 21 voisins, 22 axe, 23 attache. */
export function compacter<T extends { s: Ligne[] }>(b: T): { atlas: Omit<T, 's'> & { s: Compact }; voisins: number[][] } {
  const S = b.s, col = (i: number) => S.map((x) => x[i]), k: unknown[] = [ecarts(col(0)), col(1), col(2), col(3), null, col(5)]
  for (let i = 6; i < 9; i++) k.push(S.map((x) => 2 * ent(x[i]) - ent(x[i + 3]) - ent(x[i + 6])))
  for (let i = 9; i < 12; i++) k.push(ecarts(S.map((x) => ent(x[i]))))
  for (let i = 12; i < 15; i++) k.push(S.map((x) => ent(x[i]) - ent(x[i - 3])))
  k.push(col(15), col(16), col(17), S.map((x) => x[18][1]), S.map((x) => x[18][3]), S.map((x) => x[19][1]), S.map((x) => x[19][3]), col(20))
  const rares = (i: number) => S.flatMap((x, n) => (x[i] ? [[n, x[i]] as [number, unknown]] : []))
  return { atlas: { ...b, s: { n: S.length, k, ext: rares(4), axe: rares(22), att: rares(23) } }, voisins: S.map((x) => x[21]) }
}
export function deplier(c: Compact): Ligne[] {
  const K = c.k as number[][], conc = cumul(K[0]), lo = [9, 10, 11].map((i) => cumul(K[i])), place = new Map<number, number[]>(), S: Ligne[] = []
  for (let n = 0; n < c.n; n++) {
    const min = lo.map((l) => l[n]), max = min.map((v, i) => v + K[12 + i][n]), ctr = min.map((v, i) => (K[6 + i][n] + v + max[i]) / 2); let p = place.get(K[2][n]); if (!p) place.set(K[2][n], (p = [0, 0, 0, 0]))
    S.push([conc[n], K[1][n], K[2][n], K[3][n], '', K[5][n], ...[...ctr, ...min, ...max].map((x) => x / E4), K[15][n], K[16][n], K[17][n], [p[0], K[18][n], p[1], K[19][n]], [p[2], K[20][n], p[3], K[21][n]], K[22][n], [], 0]); p[0] += K[18][n]; p[1] += K[19][n]; p[2] += K[20][n]; p[3] += K[21][n]
  }
  for (const [n, x] of c.ext) S[n][4] = x
  for (const [n, x] of c.axe) S[n][22] = x
  for (const [n, x] of c.att) S[n][23] = x
  return S
}
