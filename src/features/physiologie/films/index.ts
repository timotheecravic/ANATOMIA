/** Animations chargées par paquets : ouvrir un sujet ne télécharge que sa famille. */
import type { Processus } from '@/engine/physiology/atelier'
import { CATS, PROCESSUS } from '@/data/processus/liste'
type Paquet = () => Promise<{ FILMS: Processus[] }>
const PAQUETS: [string, Paquet][] = [
  ['arret-cardiaque etouffement hemorragie choc-allergique malaise coup-chaleur', () => import('./maladies/urgences')],
  ['rhume angine bronchite hepatites meningite zona lyme', () => import('./maladies/courantes')],
  ['conjonctivite urticaire mycose herpes hemorroides hernie-inguinale constipation', () => import('./maladies/courantes2')],
  ['tumeur metastases depistage-cancer traitements-cancer', () => import('./maladies/cancers')],
  ['cancer-prostate cancer-col cancer-endometre cancer-ovaire cancer-pancreas cancer-vessie cancer-rein cancer-foie', () => import('./maladies/cancers2')],
  ['cancer-estomac cancer-gorge cancer-thyroide cancer-peau tumeur-cerveau lymphome myelome cancer-testicule', () => import('./maladies/cancers3')],
  ['anxiete burn-out troubles-alimentaires addictions bipolaire schizophrenie tdah autisme trauma insomnie toc', () => import('./maladies/mental')],
  ['cote-cassee entorse-doigt contusion scaphoide coup-du-lapin tassement-vertebral coude-golf', () => import('./maladies/blessures')],
  ['entorse-cheville ligament-croise ligament-lateral-genou menisque luxation-epaule', () => import('./maladies/ligaments')],
  ['tendinopathie rupture-achille coiffe coude-tennis aponevrosite capsulite bursite syndrome-rotulien essuie-glace', () => import('./maladies/tendons')],
  ['dechirure-musculaire courbatures crampe adducteurs periostite', () => import('./maladies/muscles')],
  ['fracture-fatigue osteoporose col-femur poignet-casse clavicule-cassee scoliose hallux-valgus', () => import('./maladies/os')],
  ['arthrose polyarthrite goutte', () => import('./maladies/articulations')],
  ['infarctus insuffisance-cardiaque fibrillation hypertension phlebite varices anevrisme arterite', () => import('./maladies/coeur')],
  ['asthme bpco pneumonie pneumothorax apnee-sommeil embolie-pulmonaire', () => import('./maladies/poumons')],
  ['lombalgie sciatique canal-etroit torticolis nevralgie-cervicale canal-carpien', () => import('./maladies/dos')],
  ['avc-ischemique avc-hemorragique commotion epilepsie parkinson alzheimer sclerose-en-plaques migraine lesion-moelle sla depression', () => import('./maladies/cerveau')],
  ['reflux ulcere gastro-enterite appendicite calculs-biliaires cirrhose crohn coeliaque intestin-irritable', () => import('./maladies/digestion')],
  ['calcul-renal insuffisance-renale cystite prostate diabete-1 diabete-2 thyroide obesite', () => import('./maladies/reins')],
  ['grippe covid vih paludisme tuberculose allergie auto-immunite', () => import('./maladies/infections')],
  ['anemie drepanocytose leucemie cancer cancer-colon cancer-poumon cancer-sein', () => import('./maladies/sang')],
  ['myopie cataracte glaucome dmla surdite-bruit otite vertige-positionnel', () => import('./maladies/sens')],
  ['brulure cicatrisation acne eczema psoriasis melanome escarre carie', () => import('./maladies/peau')],
  ['endometriose sopk fibrome', () => import('./maladies/femmes')],
  ['replication mutation enzymes digestion-chimique', () => import('./svt/adn')],
  ['puberte contraception ist grossesse placenta accouchement', () => import('./svt/naitre')],
  ['microbes microbiote antibiotiques vaccination epidemie', () => import('./svt/microbes')],
  ['recompense sommeil apprentissage temperature dopage', () => import('./svt/cerveau')],
  ['meiose sexe-chromosomes groupes-sanguins', () => import('./svt/chromo')],
  ['mucoviscidose trisomie-21 myopathie-duchenne', () => import('./maladies/genes')],
  ['epithelium glandes', () => import('./bases/epithelium')],
  ['trois-muscles', () => import('./bases/muscles')],
  ['conjonctif conjonctifs', () => import('./bases/conjonctif')],
  ['neurone formes-neurones glie myeline', () => import('./bases/nerveux')],
  ['cerveau-coupe', () => import('./bases/cerveau')],
  ['os-long osteon', () => import('./bases/os')],
  ['paroi-oesophage paroi-estomac paroi-intestin paroi-vessie paroi-trachee paroi-coeur vaisseaux-coupe nerf-coupe foie-lobule ganglion', () => import('./bases/organes')],
  ['directions plans', () => import('./bases/corps')],
  ['homeostasie milieu-interieur acide-base', () => import('./bases/equilibre')],
  ['oeil-coupe retine oreille-coupe cochlee-coupe langue-coupe', () => import('./bases/sens')],
]
const memo = new Map<string, Processus>()
/** Animation d'un identifiant, avec son nom et sa catégorie. */
export async function charger(id: string): Promise<Processus | undefined> {
  if (!memo.has(id)) { const q = PAQUETS.find(([l]) => l.split(' ').includes(id))?.[1] ?? (() => import('./tous')); for (const p of (await q()).FILMS) { const f = PROCESSUS.find((x) => x.id === p.id); if (f) { p.nom = f.nom; p.cat = CATS.find((c) => c[0] === f.cat)![1] } memo.set(p.id, p) } }
  return memo.get(id)
}
export const IDS_PAQUETS = PAQUETS.flatMap(([l]) => l.split(' '))
