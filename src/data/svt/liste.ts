/** Chapitres de SVT sur le corps humain et la santé, rangés comme dans les programmes du collège et du lycée.
 *  Les titres sont les nôtres. L'enseignant reste libre de l'ordre et de la progression. */
import type { TypeLien } from '@/data/apprendre/parcours'
import { imageMaladie, maladieDe } from '@/data/maladies/liste'
export type Niveau = 'c4' | '2de' | '1re' | 'tle'
export interface ChapitreSvt { id: string; niveau: Niveau; theme: string; titre: string; question: string; /** f film, v cours, b blessure ou maladie, m mouvement */ liens: `${TypeLien}:${string}`[] }
export const NIVEAUX: { id: Niveau; nom: string; court: string; long: string; texte: string }[] = [
  { id: 'c4', nom: 'Collège', court: 'Collège', long: 'Collège · 5e, 4e, 3e', texte: 'Le corps humain et la santé au cycle 4, avec les gènes et l’hérédité.' },
  { id: '2de', nom: 'Seconde', court: '2de', long: 'Seconde', texte: 'La cellule, la sexualité humaine, les microbes et la santé.' },
  { id: '1re', nom: 'Première', court: '1re', long: 'Première · spécialité et enseignement scientifique', texte: 'L’ADN et son expression, la génétique et la santé, l’immunité.' },
  { id: 'tle', nom: 'Terminale', court: 'Tle', long: 'Terminale · spécialité', texte: 'Le brassage génétique, le système nerveux, le muscle et le stress.' },
]
const T: Record<string, string> = { a: 'Bouger et percevoir', b: 'Se nourrir', c: 'Microbes et défenses', d: 'Se reproduire', e: 'Gènes et hérédité', f: 'La cellule', g: 'Procréation et sexualité', h: 'Microbes et santé', i: 'L’information génétique', j: 'Génétique et santé', k: 'Le système immunitaire', l: 'Enseignement scientifique', m: 'Génétique et évolution', n: 'Système nerveux et mouvement', o: 'Le muscle et son énergie', p: 'Le stress' }
const L: [string, Niveau, string, string, string, string][] = [
  ['c4-effort', 'c4', 'a', 'Le corps à l’effort', 'Que change le corps quand on court ?', 'f:effort f:alveoles f:circulation f:capillaires v:coeur v:respirer m:course b:malaise'],
  ['c4-nerveux', 'c4', 'a', 'Percevoir et commander', 'Comment le cerveau reçoit-il des informations et commande-t-il un geste ?', 'f:commande-motrice f:voie-sensitive f:synapse f:lumiere v:cerveau v:oeil m:coude-flexion b:lesion-moelle'],
  ['c4-equilibre', 'c4', 'a', 'Prendre soin de son corps', 'Pourquoi le sommeil, les drogues ou le bruit agissent-ils sur le cerveau ?', 'f:sommeil f:recompense f:dopage f:son b:addictions b:insomnie b:surdite-bruit b:commotion'],
  ['c4-digestion', 'c4', 'b', 'Digérer les aliments', 'Que deviennent les aliments que l’on avale ?', 'f:digestion f:digestion-chimique f:absorption f:deglutition f:estomac v:digerer'],
  ['c4-alimentation', 'c4', 'b', 'Couvrir ses besoins', 'De quoi le corps a-t-il besoin, et en quelle quantité ?', 'f:microbiote f:glycemie b:obesite b:diabete-2 b:anemie b:carie'],
  ['c4-microbes', 'c4', 'c', 'Le monde des microbes', 'Comment un microbe entre-t-il et se multiplie-t-il ?', 'f:microbes f:epidemie b:grippe b:rhume b:angine b:gastro-enterite b:tuberculose v:peau'],
  ['c4-immunite', 'c4', 'c', 'Se défendre et se protéger', 'Comment le corps lutte-t-il contre une infection ?', 'f:immunite f:anticorps f:vaccination f:epidemie f:antibiotiques v:defenses b:vih'],
  ['c4-puberte', 'c4', 'd', 'La puberté', 'Comment le corps devient-il capable de se reproduire ?', 'f:puberte f:spermatozoides f:cycle-menstruel v:reproduction v:feminin v:hormones b:acne'],
  ['c4-grossesse', 'c4', 'd', 'De la fécondation à la naissance', 'Comment une cellule devient-elle un bébé ?', 'f:fecondation f:grossesse f:placenta f:accouchement v:feminin'],
  ['c4-contraception', 'c4', 'd', 'Choisir et se protéger', 'Comment éviter une grossesse ou une infection ?', 'f:contraception f:ist b:vih b:herpes v:feminin'],
  ['c4-genes', 'c4', 'e', 'Chromosomes, ADN et gènes', 'Où se trouve l’information qui nous rend uniques ?', 'f:groupes-sanguins f:sexe-chromosomes f:division v:cellule b:trisomie-21'],
  ['c4-heredite', 'c4', 'e', 'Transmettre et varier', 'Pourquoi ressemble-t-on à ses parents sans être identique ?', 'f:meiose f:fecondation f:mutation b:mucoviscidose b:drepanocytose'],
  ['2-cellules', '2de', 'f', 'De l’organisme à la molécule', 'Comment des cellules au même ADN peuvent-elles être si différentes ?', 'v:cellule f:muscle f:os-vivant f:replication f:proteine v:os-interieur'],
  ['2-metabolisme', '2de', 'f', 'Le métabolisme des cellules', 'Comment une cellule obtient-elle son énergie ?', 'f:energie-muscle f:enzymes f:capillaires f:alveoles v:cellule'],
  ['2-sexe', '2de', 'g', 'Devenir femme ou homme', 'Comment l’appareil sexuel se met-il en place ?', 'f:sexe-chromosomes f:puberte v:reproduction v:feminin'],
  ['2-plaisir', '2de', 'g', 'Cerveau, plaisir et sexualité', 'Quel rôle le cerveau joue-t-il dans le plaisir ?', 'f:recompense f:synapse b:addictions v:cerveau'],
  ['2-hormones', '2de', 'g', 'Hormones et procréation', 'Comment les hormones permettent-elles, ou empêchent-elles, une grossesse ?', 'f:cycle-menstruel f:spermatozoides f:contraception f:fecondation v:hormones b:endometriose b:sopk'],
  ['2-maladies', '2de', 'h', 'Agents pathogènes et vecteurs', 'Comment une maladie se transmet-elle, et comment couper sa route ?', 'b:paludisme b:lyme b:vih b:hepatites f:epidemie f:ist b:tuberculose b:covid'],
  ['2-microbiote', '2de', 'h', 'Le microbiote et la santé', 'Pourquoi des bactéries nous sont-elles indispensables ?', 'f:microbiote f:antibiotiques b:crohn b:obesite v:digerer'],
  ['1-divisions', '1re', 'i', 'Mitose et méiose', 'Comment une cellule transmet-elle ses chromosomes ?', 'f:division f:meiose v:cellule b:trisomie-21'],
  ['1-replication', '1re', 'i', 'La réplication de l’ADN', 'Comment copier l’ADN sans perdre d’information ?', 'f:replication f:division v:cellule'],
  ['1-mutations', '1re', 'i', 'Mutations et variabilité', 'D’où viennent les différences entre les individus ?', 'f:mutation f:replication b:melanome b:cancer-peau b:drepanocytose'],
  ['1-genome-humain', '1re', 'i', 'L’histoire humaine lue dans l’ADN', 'Que racontent nos génomes ?', 'f:replication f:mutation b:paludisme b:drepanocytose'],
  ['1-expression', '1re', 'i', 'Du gène à la protéine', 'Comment un message écrit dans l’ADN devient-il une protéine ?', 'f:proteine f:mutation f:hemoglobine b:drepanocytose v:cellule'],
  ['1-enzymes', '1re', 'i', 'Les enzymes', 'Comment une protéine accélère-t-elle une réaction ?', 'f:enzymes f:digestion-chimique f:sucs-digestifs'],
  ['1-maladies-genetiques', '1re', 'j', 'Mutations et santé', 'Comment un seul gène peut-il rendre malade ?', 'b:mucoviscidose b:drepanocytose b:myopathie-duchenne f:mutation f:meiose'],
  ['1-multifactoriel', '1re', 'j', 'Patrimoine génétique et mode de vie', 'Quelle est la part des gènes et celle du mode de vie ?', 'b:diabete-2 b:infarctus b:atherosclerose b:hypertension b:obesite b:asthme'],
  ['1-cancer', '1re', 'j', 'Du gène au cancer', 'Comment une cellule échappe-t-elle au contrôle ?', 'b:cancer b:tumeur b:metastases b:depistage-cancer b:traitements-cancer b:cancer-poumon b:cancer-colon b:cancer-sein b:cancer-col b:melanome f:division f:mutation'],
  ['1-resistances', '1re', 'j', 'Résister aux antibiotiques', 'Pourquoi des antibiotiques deviennent-ils inefficaces ?', 'f:antibiotiques f:microbes f:mutation b:cystite b:tuberculose'],
  ['1-immunite-innee', '1re', 'k', 'L’immunité innée', 'Comment le corps réagit-il dans les premières heures ?', 'f:immunite v:defenses f:lymphe b:cicatrisation b:entorse-cheville b:appendicite'],
  ['1-immunite-adaptative', '1re', 'k', 'L’immunité adaptative', 'Comment les défenses visent-elles une cible précise ?', 'f:anticorps b:vih b:auto-immunite b:diabete-1 b:allergie b:choc-allergique v:defenses'],
  ['1-immunite-sante', '1re', 'k', 'Utiliser l’immunité', 'Comment la médecine se sert-elle de nos défenses ?', 'f:vaccination f:epidemie f:anticorps b:grippe b:covid b:meningite b:cancer-col b:traitements-cancer'],
  ['1-temperature', '1re', 'l', 'Le bilan thermique du corps', 'Comment le corps reste-t-il à 37 °C ?', 'f:temperature f:effort f:energie-muscle b:coup-chaleur v:peau'],
  ['1-audition', '1re', 'l', 'Entendre la musique', 'Comment une vibration devient-elle un son ?', 'f:son v:oreille b:surdite-bruit b:otite'],
  ['t-genotype', 'tle', 'm', 'L’origine du génotype', 'Pourquoi chaque individu est-il une combinaison unique ?', 'f:meiose f:fecondation f:mutation f:groupes-sanguins b:trisomie-21'],
  ['t-reflexes', 'tle', 'n', 'Les réflexes', 'Que se passe-t-il quand on frappe sous la rotule ?', 'f:reflexe f:influx f:synapse f:contraction b:sciatique b:sla'],
  ['t-mouvement-volontaire', 'tle', 'n', 'Cerveau et mouvement volontaire', 'Comment une intention devient-elle un geste ?', 'f:commande-motrice f:apprentissage v:cerveau b:avc-ischemique b:avc-hemorragique b:lesion-moelle'],
  ['t-cerveau-fragile', 'tle', 'n', 'Un cerveau à préserver', 'Qu’est-ce qui abîme le cerveau, et comment le protéger ?', 'f:recompense f:sommeil b:addictions b:schizophrenie b:parkinson b:alzheimer b:sclerose-en-plaques b:commotion b:epilepsie'],
  ['t-contraction', 'tle', 'o', 'La cellule musculaire', 'Comment un muscle se raccourcit-il ?', 'f:contraction f:muscle f:tension b:myopathie-duchenne b:crampe b:dechirure-musculaire m:squat'],
  ['t-atp', 'tle', 'o', 'L’origine de l’ATP', 'D’où vient l’énergie du mouvement ?', 'f:energie-muscle f:effort f:hypertrophie f:dopage f:enzymes b:courbatures'],
  ['t-glucose', 'tle', 'o', 'Le contrôle du glucose', 'Comment le muscle est-il alimenté sans interruption ?', 'f:glycemie b:diabete-1 b:diabete-2 v:hormones'],
  ['t-stress', 'tle', 'p', 'L’adaptabilité de l’organisme', 'À quoi sert le stress ?', 'f:stress b:anxiete v:hormones v:cerveau'],
  ['t-stress-chronique', 'tle', 'p', 'L’organisme débordé', 'Que se passe-t-il quand le stress dure ?', 'f:stress f:apprentissage f:sommeil b:burn-out b:anxiete b:depression b:insomnie b:trauma b:hypertension'],
]
export const CHAPITRES: ChapitreSvt[] = L.map(([id, niveau, t, titre, question, l]) => ({ id, niveau, theme: T[t], titre, question, liens: l.split(' ') as ChapitreSvt['liens'] }))
export const chapitre = (id?: string) => CHAPITRES.find((c) => c.id === id)
export const themesDe = (n: Niveau) => [...new Set(CHAPITRES.filter((c) => c.niveau === n).map((c) => c.theme))]
/** Chapitres qui utilisent une animation, un cours ou une maladie. */
export const chapitresAvec = (lien: string) => CHAPITRES.filter((c) => c.liens.includes(lien as ChapitreSvt['liens'][number]))
/** Pour la recherche générale : l'image est celle de la première animation ou maladie du chapitre. */
const image = (c: ChapitreSvt) => { const [t, id] = c.liens.find((l) => /^[fb]:/.test(l))!.split(':'); return t === 'f' ? `processus/${id}` : imageMaladie(maladieDe(id)!) }
export const SVT_RECHERCHE = CHAPITRES.map((c) => ({ type: 'chapitre' as const, id: `/svt/${c.id}`, nom: c.titre, categorie: `SVT · ${NIVEAUX.find((n) => n.id === c.niveau)!.nom}`, image: image(c), syn: [c.question, c.theme, `svt ${c.titre}`, `svt ${NIVEAUX.find((n) => n.id === c.niveau)!.nom}`] }))
/** Textes des programmes consultés. */
export const PROGRAMMES_SVT: [string, string][] = [['Programme de SVT du cycle 4', 'https://ent2d.ac-bordeaux.fr/disciplines/3pm/svt/programme-svt-cycle-4/'], ['Programme de SVT de seconde', 'https://www.snes.edu/wp-content/uploads/svt_annexe_2e_bo.pdf'], ['Programme de spécialité SVT de première', 'https://www.snes.edu/wp-content/uploads/svt_spe_annexe_1eg_bo.pdf'], ['Terminale, « Le corps humain et la santé » (Éduscol)', 'https://eduscol.education.gouv.fr/sites/default/files/document/ra20lyceegtsvttheme3comportement-mouvement-sysnerveux1331399pdf-82980.pdf']]
