/** Texte d'un chapitre de SVT, écrit en lignes courtes. Une lettre dit ce que contient la ligne :
 *  E l'essentiel, V « mot=définition », C une idée pour la classe, X « idée reçue=réponse »,
 *  Q « question|bonne réponse|autre|autre|explication ». */
export interface Question { q: string; /** la première est la bonne ; l'ordre est mélangé à l'affichage */ choix: string[]; explication: string }
export interface Chapitre { essentiel: string[]; vocabulaire: [string, string][]; classe: string[]; idees: [string, string][]; questions: Question[] }
const paire = (x: string): [string, string] => { const i = x.indexOf('='); return [x.slice(0, i).trim(), x.slice(i + 1).trim()] }
export function lire(t: string): Record<string, Chapitre> {
  const o: Record<string, Chapitre> = {}
  for (const b of t.split(/\n@/).map((x) => x.trim()).filter(Boolean)) {
    const [id, ...l] = b.split('\n'), de = (c: string) => l.filter((x) => x.startsWith(`${c} `)).map((x) => x.slice(2).trim())
    o[id.trim()] = { essentiel: de('E'), vocabulaire: de('V').map(paire), classe: de('C'), idees: de('X').map(paire), questions: de('Q').map((x) => { const p = x.split('|').map((y) => y.trim()); return { q: p[0], choix: p.slice(1, -1), explication: p[p.length - 1] } }) }
  }
  return o
}
/** Ordre d'affichage des réponses : toujours le même pour une question donnée. */
export const melange = (id: string, k: number, n: number) => { let s = 7 + k * 31; for (const c of id) s = (s * 33 + c.charCodeAt(0)) >>> 0; const l = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { s = (s * 1664525 + 1013904223) >>> 0; const j = (s >>> 8) % (i + 1); [l[i], l[j]] = [l[j], l[i]] } return l }
