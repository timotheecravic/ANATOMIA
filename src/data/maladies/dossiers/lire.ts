/** Texte d'une maladie. Écrit en lignes courtes : une lettre, puis le contenu ; « | » sépare les éléments d'une liste. */
export interface Dossier { /** ce qu'on ressent */ signes: string[]; causes: string[]; evolution: string; /** comment on confirme */ examens: string; /** grands principes, jamais une prescription */ soins: string[]; prevention: string[]; /** quand demander un avis */ avis: string; urgence?: string; /** repères pour les professionnels et les étudiants */ pro: [string, string][]; /** idée reçue et réponse */ idee?: [string, string] }
const liste = (s = '') => s.split('|').map((x) => x.trim()).filter(Boolean), paires = (s = '') => liste(s).map((x) => { const i = x.indexOf('='); return [x.slice(0, i).trim(), x.slice(i + 1).trim()] as [string, string] })
export function lire(t: string): Record<string, Dossier> {
  const o: Record<string, Dossier> = {}
  for (const b of t.split(/\n@/).map((x) => x.replace(/^@/, '').trim()).filter(Boolean)) { const [id, ...l] = b.split('\n'), v: Record<string, string> = {}; for (const x of l) v[x[0]] = x.slice(2).trim(); o[id.trim()] = { signes: liste(v.S), causes: liste(v.C), evolution: v.E ?? '', examens: v.X ?? '', soins: liste(v.T), prevention: liste(v.P), avis: v.A ?? '', ...(v.U && { urgence: v.U }), pro: paires(v.R), ...(v.I && { idee: paires(v.I)[0] }) } }
  return o
}
