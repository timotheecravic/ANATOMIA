/** Fichiers demandés d'avance : le vrai chargement reprend la même réponse au lieu de la télécharger deux fois. */
const attente = new Map<string, Promise<ArrayBuffer>>()
export function demander(url: string) { if (attente.has(url)) return; const p = fetch(url).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.arrayBuffer() }); p.catch(() => attente.delete(url)); attente.set(url, p) }
/** Réponse déjà demandée, une seule fois ; rien si elle ne l'a pas été ou si elle a échoué. */
export async function prendre(url: string): Promise<ArrayBuffer | null> { const p = attente.get(url); if (!p) return null; attente.delete(url); return p.catch(() => null) }
