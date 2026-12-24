/** Lecture des fichiers binaires publiés (écrits par scripts/optimization/compact.py) : gzip ouvert ici, car les hébergeurs ne compressent pas les .bin. */
import { panne } from '../reseau'
export async function ouvrir(b: ArrayBuffer): Promise<Uint8Array> {
  const u = new Uint8Array(b); if (u[0] !== 0x1f || u[1] !== 0x8b) return u // déjà ouvert par le serveur
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
}
export async function lireBinaire(url: string, quoi: string): Promise<Uint8Array> { const r = await fetch(url); if (!r.ok) throw new Error(panne(quoi)); return ouvrir(await r.arrayBuffer()) }
export function colonnes16(u: Uint8Array, c: number): Int16Array {
  const t = u.length / 2, n = t / c, r = new Int16Array(t)
  for (let j = 0; j < c; j++) for (let i = 0, p = 0, o = j * n; i < n; i++, o++) { const z = u[o] | (u[t + o] << 8); p = (p + ((z >>> 1) ^ -(z & 1))) | 0; r[i * c + j] = p }
  return r
}
export function colonnes8(u: Uint8Array, c: number): Uint8Array { const n = u.length / c, r = new Uint8Array(u.length); for (let j = 0; j < c; j++) for (let i = 0, p = 0, o = j * n; i < n; i++, o++) { p = (p + u[o]) & 255; r[i * c + j] = p } return r }
/** Volume rangé par couches de « k » octets, rétabli sur place. */
export function couches(u: Uint8Array, k: number): Uint8Array { for (let i = k; i < u.length; i++) u[i] = u[i] + u[i - k]; return u }
