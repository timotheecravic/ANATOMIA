/** Articulations : arthrose, polyarthrite rhumatoïde, goutte. */
import type { V3 } from '@/data/atlas'
import type { Processus } from '@/engine/physiology/atelier'
import { cadre, lis } from '../commun'
import { oui, P } from '../schemas'
import { maladie, pas } from './base'
import { Articulation, degrade, lieu, VAGUE, vueMicro, type EtatArticulation } from './gabarits'
import type { Schema } from '@/engine/physiology/schema'
const VUE = cadre(P(0, 0), 0.98, 0.28, 1.4), art = (f: (u: number, t: number) => EtatArticulation) => (S: Schema) => vueMicro(S, (S) => { const A = new Articulation(S); return { poser: (u, t) => A.poser({ t, ...f(u, t) }), reperes: () => A.reperes() } })
const LEG = [{ col: '#BFE0EE', nom: 'Cartilage' }, { col: '#EADDBC', nom: 'Os' }, { col: '#E59A92', nom: 'Membrane synoviale' }, { col: '#F2D98B', nom: 'Liquide synovial' }]
const MAIN = ['second', 'third', 'fourth', 'fifth'].map((d) => `proximal-phalanx-of-${d}-finger-of-hand-r`)
export const FILMS: Processus[] = [
  maladie({
    id: 'arthrose', duree: 24, sources: ['arthrose', 'gonarthrose'], vue: cadre([-0.075, 0.44, -0.02], 0.32, 0.3, 1.36), large: 1, vueMicro: VUE, nomMicro: 'En coupe',
    resume: 'Le cartilage qui recouvre les os s’amincit et se fissure. Toute l’articulation réagit : l’os dessous durcit, des excroissances apparaissent, la membrane s’irrite.',
    approfondi: 'L’arthrose n’est pas une simple usure mécanique : c’est une maladie de toute l’articulation. Les cellules du cartilage, les chondrocytes, se mettent à fabriquer plus d’enzymes qui le détruisent que de matériaux pour le réparer. Sans vaisseaux, il cicatrise très mal. Des fragments irritent la membrane synoviale, qui gonfle par poussées. L’âge, une blessure ancienne du genou, l’excès de poids, l’hérédité et certains métiers augmentent le risque. L’image et la douleur ne vont pas toujours ensemble. Bouger est le traitement de fond : l’activité physique régulière et le renforcement diminuent la douleur, et perdre du poids aide quand il y en a trop. La prothèse est réservée aux formes avancées.',
    etapes: pas(`0|Articulation saine|Un cartilage lisse et souple recouvre les os. Baigné de liquide, il glisse presque sans frottement.
.14|Le cartilage se fissure|Ses cellules l’entretiennent moins bien. La surface se ramollit et de petites fentes apparaissent.
.34|Il s’amincit|Des fragments se détachent et flottent dans le liquide. La membrane s’irrite et l’articulation peut gonfler.
.54|L’os réagit|Moins protégé, l’os durcit sous la zone usée. Des excroissances, les ostéophytes, poussent sur les bords.
.74|Os contre os|Par endroits, le cartilage a disparu. L’articulation est douloureuse à l’effort, raide au repos.
.88|Bouger pour protéger|Muscles renforcés, activité régulière et poids maîtrisé soulagent l’articulation, même sans refaire le cartilage.`),
    limites: 'Le genou vient du modèle ; les lésions y sont dessinées. La coupe est un schéma : l’épaisseur du cartilage est très agrandie. L’évolution réelle s’étale sur des années et n’atteint pas toujours le dernier stade.',
    options: [oui('noms', 'Noms')], legende: LEG, structures: ['articular-cartilage-of-distal-femur', 'articular-cartilage-of-tibial-plateau', 'medial-meniscus', 'patella'],
    corps: lieu({
      montre: { sys: { squelette: 1 }, ids: [[['medial-meniscus-r', 'lateral-meniscus-r', 'fibular-collateral-ligament-r'], 1], [['patella-r', 'articular-cartilage-of-patella-r'], 0]] }, pieces: { 'articular-cartilage-of-distal-femur-r': { tache: [-0.058, 0.434, -0.028] }, 'articular-cartilage-of-tibial-plateau-r': { tache: [-0.056, 0.43, -0.03] } },
      pose: (_u, t) => ({ 'genou.d': 4 + 40 * VAGUE(t, 0.16) }), noms: (u) => [['Cartilage du fémur', 'articular-cartilage-of-distal-femur-r', [-0.06, 0.44, -0.008]], ['Tibia', 'tibia-r', [-0.07, 0.405, -0.01], true], ['Ménisque médial', 'medial-meniscus-r', undefined, true], ...(u > 0.56 ? [['Zone usée', 'articular-cartilage-of-tibial-plateau-r', [-0.05, 0.43, -0.02]] as [string, string, V3]] : [])],
      vit(p, u) { const m = lis(0.14, 0.8, u); for (const q of Object.values(p)) q.tacher(m > 0.7 ? '#C4634A' : '#D98A5A', 0.95 * m, 0.006 + 0.026 * m).teindre('#E4D9A6', 0.5 * m) }, lueur: (u) => [['tibia-r', [-0.06, 0.432, -0.02], 0.045, 0.42 * lis(0.36, 0.5, u) * (1 - 0.7 * lis(0.88, 0.98, u))]],
      mesures: (u) => [['Cartilage', u < 0.14 ? 'lisse et épais' : u < 0.34 ? 'fissuré' : u < 0.74 ? 'aminci' : 'absent par endroits'], ['Raideur', u < 0.34 ? 'aucune' : 'surtout après le repos']] }),
    micro: art((u, t) => ({ usure: 0.18 * lis(0.14, 0.3, u) + 0.4 * lis(0.34, 0.52, u) + 0.42 * lis(0.6, 0.8, u), fissures: lis(0.14, 0.3, u), debris: lis(0.32, 0.5, u), inflammation: 0.55 * lis(0.36, 0.5, u) * (1 - 0.6 * lis(0.88, 1, u)), liquide: 0.7 * lis(0.38, 0.52, u) * (1 - 0.7 * lis(0.88, 1, u)), dense: lis(0.52, 0.68, u), osteophytes: lis(0.54, 0.78, u), charge: VAGUE(t, 0.4) })),
  }),
  maladie({
    id: 'polyarthrite', duree: 24, sources: ['polyarthrite', 'autoImmunite'], vue: cadre([-0.31, 0.79, 0.035], 0.36, -1.25, 1.35), large: 0.9, vueMicro: VUE, nomMicro: 'En coupe',
    resume: 'Le système immunitaire attaque par erreur la membrane des articulations. Elle s’enflamme, s’épaissit, puis ronge le cartilage et l’os.',
    approfondi: 'La polyarthrite rhumatoïde est une maladie auto-immune. Elle touche surtout les petites articulations des mains et des pieds, des deux côtés, avec une raideur du matin qui dure. La membrane synoviale, normalement très fine, se remplit de cellules de défense et forme un tissu envahissant, le pannus, qui libère des enzymes et active les cellules qui détruisent l’os. L’inflammation peut aussi toucher les poumons, le cœur et les vaisseaux. Le tabac et certains gènes augmentent le risque. Le traitement commencé tôt change tout : le méthotrexate, puis si besoin des biothérapies qui bloquent des messagers comme le TNF, évitent dans la plupart des cas les déformations d’autrefois.',
    etapes: pas(`0|Articulation saine|La membrane synoviale est très fine. Elle fabrique un liquide qui nourrit et lubrifie le cartilage.
.14|Une erreur de cible|Des lymphocytes et des anticorps prennent des éléments du corps pour des ennemis et entrent dans la membrane.
.32|L’inflammation|La membrane rougit, s’épaissit et produit trop de liquide. Les articulations gonflent, raides le matin.
.52|Un tissu envahissant|La membrane devient un tissu épais, le pannus, qui rampe sur le cartilage et l’attaque.
.7|L’os rongé|Sans traitement, des encoches se creusent au bord de l’os et les doigts peuvent se déformer.
.86|Freiner l’attaque|Un traitement de fond, commencé tôt, calme le système immunitaire et protège les articulations.`),
    limites: 'La main vient du modèle ; les gonflements y sont montrés par des lueurs. La coupe est un schéma agrandi. Les érosions déjà faites ne disparaissent pas avec le traitement.',
    options: [oui('noms', 'Noms')], legende: [...LEG, { col: '#E8DDF2', nom: 'Cellules de défense' }], structures: ['second-metacarpal-bone', 'proximal-phalanx-of-second-finger-of-hand'],
    corps: lieu({ montre: { sys: { squelette: 1 } }, garde: (c) => c[0] < -0.2 && c[1] < 1.12, pose: (_u, t) => ({ 'doigts.d': 10 + 26 * VAGUE(t, 0.2), 'epaule.elev.d': 10 }), noms: (u) => [['Articulation des doigts', MAIN[0], undefined], ...(u > 0.34 && u < 0.9 ? [['Gonflement', MAIN[1], undefined, true] as [string, string, undefined, boolean]] : []), ['Poignet', 'capitate-bone-r', undefined, true]],
      teinte: (u) => [[['third-metacarpal-bone-r', 'second-metacarpal-bone-r', ...MAIN], degrade('#E3D5B8', '#E8A48F', 0.55 * lis(0.3, 0.5, u) * (1 - lis(0.88, 0.98, u)))]], lueur: (u) => { const f = 0.55 * lis(0.3, 0.44, u) * (1 - 0.85 * lis(0.88, 0.98, u)); return [['second-metacarpal-bone-r', undefined, 0.001, 0], ...MAIN.map((m) => [m, undefined, 0.02, f] as [string, undefined, number, number]), ['capitate-bone-r', undefined, 0.034, 0.7 * f]] },
      mesures: (u) => [['Inflammation', u < 0.14 ? 'aucune' : u < 0.32 ? 'débute' : u < 0.86 ? 'active' : 'freinée'], ['Os', u < 0.7 ? 'intact' : 'encoches sur les bords']] }),
    micro: art((u) => ({ inflammation: lis(0.2, 0.44, u) * (1 - 0.7 * lis(0.88, 1, u)), liquide: lis(0.32, 0.48, u) * (1 - 0.8 * lis(0.88, 1, u)), defense: lis(0.14, 0.34, u) * (1 - 0.8 * lis(0.9, 1, u)), pannus: lis(0.52, 0.7, u) * (1 - 0.7 * lis(0.9, 1, u)), usure: 0.45 * lis(0.58, 0.8, u), erosion: lis(0.68, 0.84, u) })),
  }),
  maladie({
    id: 'goutte', duree: 22, sources: ['goutte'], vue: cadre([-0.078, 0.028, 0.075], 0.32, 0.35, 1.05), large: 1, vueMicro: VUE, nomMicro: 'En coupe',
    resume: 'Quand le sang contient trop d’acide urique, il forme des cristaux en aiguilles dans une articulation. Le corps les attaque : la crise est brutale et très douloureuse.',
    approfondi: 'L’acide urique est un déchet normal, produit par la dégradation des purines et éliminé surtout par les reins. La plupart des personnes qui en ont trop l’éliminent mal ; l’hérédité compte davantage que l’alimentation, même si l’alcool, surtout la bière, les sodas sucrés et les excès de viande favorisent les crises. Les cristaux se forment de préférence dans les zones fraîches comme le gros orteil. Les globules blancs les avalent sans pouvoir les digérer et déclenchent une inflammation intense, souvent la nuit. La crise passe en une à deux semaines. Un traitement de fond qui abaisse l’acide urique dissout peu à peu les cristaux et évite les récidives.',
    etapes: pas(`0|Articulation saine|L’acide urique, un déchet normal, reste dissous dans le sang. Les reins l’éliminent.
.16|Trop d’acide urique|Les reins n’en évacuent pas assez : le taux monte, sans aucun symptôme pendant des années.
.34|Les cristaux|Au-delà d’un certain taux, il se dépose en fines aiguilles dans l’articulation, souvent à la base du gros orteil.
.5|La crise|Des globules blancs attaquent les cristaux. En quelques heures, l’articulation devient rouge, chaude et très douloureuse.
.72|La crise se calme|L’inflammation s’éteint en une à deux semaines, mais les cristaux sont toujours là.
.86|Dissoudre les cristaux|En faisant baisser durablement l’acide urique, un traitement de fond les fait fondre peu à peu.`),
    limites: 'Le pied vient du modèle ; la coupe est un schéma. Les cristaux réels sont microscopiques, bien plus petits que montrés ici.',
    options: [oui('noms', 'Noms')], legende: [...LEG, { col: '#FFFFFF', nom: 'Cristaux d’urate' }], structures: ['first-metatarsal-bone', 'proximal-phalanx-of-first-finger-of-foot', 'kidney'],
    corps: lieu({ montre: { sys: { squelette: 1 } }, noms: (u) => [['Base du gros orteil', 'first-metatarsal-bone-r', [-0.07, 0.03, 0.082]], ...(u > 0.5 && u < 0.76 ? [['Rouge, chaud, gonflé', 'first-metatarsal-bone-r', [-0.06, 0.02, 0.085]] as [string, string, V3]] : [])],
      teinte: (u) => [[['first-metatarsal-bone-r', 'proximal-phalanx-of-first-finger-of-foot-r'], degrade('#E3D5B8', '#E2654F', 0.8 * lis(0.48, 0.58, u) * (1 - lis(0.7, 0.84, u)))]], lueur: (u) => [['first-metatarsal-bone-r', [-0.073, 0.024, 0.083], 0.045, 0.7 * lis(0.48, 0.56, u) * (1 - lis(0.7, 0.86, u))]],
      mesures: (u) => [['Acide urique', u < 0.16 ? 'normal' : u < 0.9 ? 'trop élevé' : 'baisse'], ['Cristaux', u < 0.34 ? 'aucun' : u < 0.88 ? 'présents' : 'se dissolvent']] }),
    micro: art((u) => ({ cristaux: lis(0.32, 0.48, u) * (1 - 0.92 * lis(0.87, 1, u)), inflammation: lis(0.48, 0.58, u) * (1 - 0.95 * lis(0.7, 0.86, u)), liquide: lis(0.48, 0.6, u) * (1 - 0.9 * lis(0.7, 0.88, u)), defense: lis(0.46, 0.58, u) * (1 - lis(0.7, 0.84, u)) })),
  }),
]
