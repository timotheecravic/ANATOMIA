/** Leçons guidées : le texte de chaque sujet, une idée par écran, écrit en lignes courtes.
 *  @sujet          début d'une leçon
 *  I               ce que c'est, en une ou deux phrases simples (écran d'accueil)
 *  # Chapitre      titre de partie, à sa première étape
 *  .1 .3 c | Titre | Texte      étape : extrait de l'animation, de 0 à 1 ; c : dans le corps, m : au microscope ; ~ : en boucle ; @x,y,z,recul,angle : gros plan
 *  influx .1 .3 | Titre | Texte    même chose avec une autre animation (elle reste choisie pour la suite)
 *  * g:coeur ; coeur=1 squelette=.1 ; .4 1.5 | Titre | Texte    structures du modèle 3D (« femur@r » : un seul côté, « s:digestif+coeur » : systèmes entiers) ; couches (« tissus=1 » : chaque pièce a la couleur de son tissu) ; angle de vue et, si besoin, rapprochement
 *  ! squat | Titre | Texte      mouvement joué par le modèle
 *  > …             ce que l'étape entraîne : le lien avec la suite
 *  = mot : …       mot nouveau et sa définition
 *  + …             précision ajoutée à partir du niveau lycée
 *  - …             élément de liste
 *  S .5 .7 c | …   pourquoi on ressent ces signes (la liste des signes vient de la fiche)
 *  R a > b > c     l'enchaînement à retenir
 *  Q question | bonne réponse | autre | autre | explication */
import type { Etape, Extrait } from '../apprendre/visites'
export interface Question { q: string; /** la première est la bonne */ choix: string[]; explication: string }
export interface Lecon { intro: string; etapes: Etape[]; signes?: { texte: string; film?: Extrait }; chaine: string[]; questions: Question[] }
const NB = /^\d*\.?\d+$/
/** Extrait d'animation : « nom? début fin options ». */
function extrait(s: string, avant: string): Extrait { const m = s.trim().split(/\s+/), id = NB.test(m[0]) ? avant : m.shift()!, v = m.slice(2).find((x) => x[0] === '@')?.slice(1).split(',').map(Number), o = m.slice(2).filter((x) => x[0] !== '@').join(''); return { id, de: +m[0], a: +m[1], une: !o.includes('~'), ...(o.includes('c') && { vue: 'corps' }), ...(o.includes('m') && { vue: 'micro' }), ...(v && { c: [v[0], v[1], v[2]] as [number, number, number], ...(v[3] && { d: v[3] }), ...(v[4] !== undefined && { t: v[4] }) }) } }
export function lire(t: string, film?: (id: string) => string): Record<string, Lecon> {
  const o: Record<string, Lecon> = {}
  for (const b of t.split(/(?:^|\n)@/).map((x) => x.trim()).filter(Boolean)) {
    const [tete, ...l] = b.split('\n'), id = tete.trim(), L: Lecon = { intro: '', etapes: [], chaine: [], questions: [] }; let chap = '', f = film?.(id) ?? id
    for (const brut of l) {
      const x = brut.trim(); if (!x) continue; const s = x.slice(2).trim(), e = L.etapes[L.etapes.length - 1], c = x.slice(0, 2)
      if (c === 'I ') L.intro = s
      else if (c === '# ') chap = s
      else if (c === '> ') e.donc = s
      else if (c === '= ') { const i = s.indexOf(' : '); (e.mots ??= []).push([s.slice(0, i), s.slice(i + 3)]) }
      else if (c === '+ ') e.plus = s
      else if (c === '- ') (e.liste ??= []).push(s)
      else if (c === 'R ') L.chaine = s.split(' > ').map((y) => y.trim())
      else if (c === 'Q ') { const p = s.split('|').map((y) => y.trim()); L.questions.push({ q: p[0], choix: p.slice(1, -1), explication: p[p.length - 1] }) }
      else if (c === 'S ') { const i = s.indexOf('|'); L.signes = i < 0 ? { texte: s } : { film: extrait(s.slice(0, i), f), texte: s.slice(i + 1).trim() } }
      else {
        const [ou, nom, texte] = x.split('|').map((y) => y.trim()), n: Etape = { c: '', nom, texte, ...(chap && { chap }) }; chap = ''
        if (c === '* ') { const [ids, co, vue] = ou.slice(2).split(';').map((y) => y.trim()); n.c = ids; if (co) n.montre = Object.fromEntries(co.split(/\s+/).map((k) => { const [a, v] = k.split('='); return [a, +(v ?? 1)] })); if (vue) { const [a, h, pres] = vue.split(/\s+/).map(Number); n.vue = [a, h]; if (pres) n.marge = pres } }
        else if (c === '! ') n.mvt = ou.slice(2).trim()
        else { n.film = extrait(ou, f); f = n.film.id }
        L.etapes.push(n)
      }
    }
    o[id] = L
  }
  return o
}
