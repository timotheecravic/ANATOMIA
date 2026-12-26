/** Leçons guidées, chargées par paquets, et leur montage en visite : départ de zéro, mécanisme, signes, soins, résumé, questions. */
import type { Etape, Extrait, Visite } from '../apprendre/visites'
import type { Base, Partie } from '../bases/liste'
import { filmDe, type Famille, type Maladie } from '../maladies/liste'
import type { Dossier } from '../maladies/dossiers/lire'
import type { Cat, Fiche } from '../processus/liste'
import type { Chapitre } from '../svt/lire'
import type { ChapitreSvt, Niveau } from '../svt/liste'
import type { Processus } from '@/engine/physiology/atelier'
import { lire, type Lecon } from './lire'
type Texte = () => Promise<{ default: string }>
const MAL: Record<Famille, Texte> = { urgences: () => import('./maladies/urgences'), mental: () => import('./maladies/mental'), os: () => import('./maladies/os'), articulations: () => import('./maladies/articulations'), muscles: () => import('./maladies/muscles'), dos: () => import('./maladies/dos'), coeur: () => import('./maladies/coeur'), cerveau: () => import('./maladies/cerveau'), poumons: () => import('./maladies/poumons'), digestion: () => import('./maladies/digestion'), reins: () => import('./maladies/reins'), hormones: () => import('./maladies/hormones'), infections: () => import('./maladies/infections'), sang: () => import('./maladies/sang'), cancers: () => import('./maladies/cancers'), sens: () => import('./maladies/sens'), peau: () => import('./maladies/peau'), femmes: () => import('./maladies/femmes'), genes: () => import('./maladies/genes') }
const PRO: Record<Cat, Texte> = { circulation: () => import('./processus/circulation'), respiration: () => import('./processus/respiration'), fluides: () => import('./processus/fluides'), digestion: () => import('./processus/digestion'), rein: () => import('./processus/rein'), nerveux: () => import('./processus/nerveux'), sens: () => import('./processus/sens'), locomoteur: () => import('./processus/locomoteur'), hormones: () => import('./processus/hormones'), reproduction: () => import('./processus/reproduction'), genetique: () => import('./processus/genetique'), defense: () => import('./processus/defense'), cellule: () => import('./processus/cellule') }
const SVT: Record<Niveau, Texte> = { c4: () => import('./svt/c4'), '2de': () => import('./svt/2de'), '1re': () => import('./svt/1re'), tle: () => import('./svt/tle') }
const BAS: Record<Partie, Texte> = { corps: () => import('./bases/corps'), tissus: () => import('./bases/tissus'), organes: () => import('./bases/organes'), equilibre: () => import('./bases/vivre'), sens: () => import('./bases/vivre') }
export const leconBase = async (b: Base): Promise<Lecon | undefined> => lire((await BAS[b.partie]()).default)[b.id]
export const leconMaladie = async (m: Maladie): Promise<Lecon | undefined> => lire((await MAL[m.fam]()).default, (id) => (id === m.id ? filmDe(m) : id))[m.id]
export const leconProcessus = async (f: Fiche): Promise<Lecon | undefined> => lire((await PRO[f.cat]()).default)[f.id]
export const leconSvt = async (c: ChapitreSvt): Promise<Lecon | undefined> => lire((await SVT[c.niveau]()).default)[c.id]
const base = (id: string, nom: string, intro: string, etapes: Etape[], accueil?: Extrait): Visite => ({ id, nom, desc: '', minutes: Math.max(2, Math.round(etapes.length * 0.45)), groupe: 'cellules', montre: { squelette: 0.12, peau: 0.08 }, intro, etapes, accueil, propre: true })
const questions = (l: Lecon['questions'], film?: Extrait): Etape[] => l.map((q, k) => ({ c: '', ...(k === 0 && { chap: 'À vous' }), nom: q.q, texte: '', question: q, film }))
export function monterMaladie(m: Maladie, L: Lecon, d: Dossier, p: Processus): Visite {
  const secours = m.fam === 'urgences', id = p.id, e = p.etapes, ext = (de: number, a: number, plus: Partial<Extrait> = {}): Extrait => ({ id, de, a, une: true, ...plus }), corps = p.vues ? 'corps' : undefined, S = L.signes?.film ?? ext(e[Math.min(2, e.length - 1)].de, e[Math.min(2, e.length - 1)].a, { vue: corps }), fin = ext(e[e.length - 1].de, 1, { vue: corps }), sain = ext(0, e[0].a, { vue: corps })
  return base(m.id, m.nom, L.intro, [...L.etapes,
    { c: '', chap: 'Reconnaître', nom: secours ? 'Les signes qui alertent' : 'Ce que l’on ressent', texte: L.signes?.texte ?? '', liste: d.signes, film: S },
    { c: '', nom: 'Pourquoi ça arrive', texte: m.genre === 'b' || secours ? 'Les situations où cela arrive le plus souvent :' : 'Souvent, plusieurs raisons s’ajoutent :', liste: d.causes, film: ext(e[1]?.de ?? 0, e[1]?.a ?? 1, { vue: corps }) },
    { c: '', chap: 'Soigner et prévenir', nom: secours ? 'Comment en être sûr' : 'Comment on le confirme', texte: d.examens, film: S },
    { c: '', nom: secours ? 'Les gestes, dans l’ordre' : 'Comment on soigne', texte: secours ? 'À faire tout de suite, en attendant les secours.' : 'Voici les grands principes. Le traitement se choisit avec un professionnel de santé.', liste: d.soins, film: fin },
    { c: '', nom: 'Combien de temps ?', texte: d.evolution, film: fin },
    ...(d.prevention.length ? [{ c: '', nom: 'Prévenir', texte: 'Ce qui diminue le risque :', liste: d.prevention, film: sain }] : []),
    { c: '', nom: 'Quand demander un avis', texte: d.avis, alerte: d.urgence, film: S },
    ...(d.idee ? [{ c: '', nom: 'Idée reçue', texte: `« ${d.idee[0]} »`, donc: d.idee[1], film: S }] : []),
    { c: '', chap: 'À retenir', nom: 'L’enchaînement', texte: 'Chaque étape entraîne la suivante.', chaine: L.chaine, film: { ...S, ...(p.sain !== undefined && { deux: true, muet: true }) } },
    ...questions(L.questions, S)], { id, de: 0, a: 1, une: false })
}
export function monterProcessus(f: Fiche, L: Lecon, p: Processus): Visite {
  const tout: Extrait = { id: p.id, de: 0, a: 1, une: false }
  return base(f.id, f.nom, L.intro, [...L.etapes, { c: '', chap: 'À retenir', nom: 'L’essentiel', texte: '', chaine: L.chaine, film: tout }, ...questions(L.questions, tout)], tout)
}
/** Leçon des bases : l'accueil montre l'étape qui sert d'image ; l'enchaînement et les questions gardent la dernière animation. */
export function monterBase(b: Base, L: Lecon): Visite {
  const film = [...L.etapes].reverse().find((e) => e.film)?.film, tout: Extrait | undefined = film && { ...film, une: true }, u = L.etapes[b.image - 1]?.film ?? L.etapes.find((e) => e.film)?.film
  return base(b.id, b.titre, L.intro, [...L.etapes, { c: '', chap: 'À retenir', nom: 'L’essentiel', texte: '', chaine: L.chaine, film: tout }, ...questions(L.questions, tout)], u && { ...u, une: true })
}
export function monterSvt(c: ChapitreSvt, L: Lecon, x: Chapitre): Visite {
  const film = [...L.etapes].reverse().find((e) => e.film)?.film, tout: Extrait | undefined = film && { id: film.id, de: 0, a: 1, une: false }
  return base(c.id, c.titre, L.intro, [...L.etapes, { c: '', chap: 'À retenir', nom: 'L’essentiel', texte: '', chaine: L.chaine, film: tout }, ...questions(x.questions, tout)], L.etapes[0].film && { ...L.etapes[0].film, de: 0, a: 1, une: false })
}
