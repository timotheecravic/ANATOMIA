/** Références de physiologie (chapitres StatPearls, NCBI Bookshelf), relevées sur PubMed le 24 décembre 2026. */
import { BASES, BASES_ARTICLES } from './sources-bases'
import { SANTE, SANTE_ARTICLES } from './sources-sante'
export const REFS: Record<string, { ref: string; pmid: string; url?: string }> = Object.fromEntries((`cycle|Pollock JD et al. Physiology, Cardiac Cycle|29083687
cardio|Chaudhry R et al. Physiology, Cardiovascular|29630249
hemo|Pollock JD et al. Physiology, Cardiovascular Hemodynamics|29261894
debit|King J et al. Physiology, Cardiac Output|29262215
pulmonaire|Boyette LC et al. Physiology, Pulmonary Circulation|30085539
coronaire|Goodwill A et al. Physiology, Coronary Circulation|29494020
vaisseaux|Satish M et al. Physiology, Vascular|31194409
poumon|Haddad M et al. Physiology, Lung|31424761
ventilation|Powers KA et al. Physiology, Pulmonary Ventilation and Perfusion|30969729
alveole|Dua A et al. Physiology, Alveolar Tension|30969647
lymphe|Ozdowski L et al. Physiology, Lymphatic System|32491765
lcs|Margetis K et al. Physiology, Cerebral Spinal Fluid|30085549
lcs2|Margetis K et al. Neuroanatomy, Cerebrospinal Fluid|29262203
bile|Hundt M et al. Physiology, Bile Secretion|29262229
salive|Alhajj M et al. Physiology, Salivation|31194408
estomac|Hsu M et al. Physiology, Stomach|30571046
pancreas|Kamel-ElSayed SA et al. Physiology, Pancreas|29083590
deglutition|Panara K et al. Physiology, Swallowing|31082115
digestion|Patricia JJ et al. Physiology, Digestion|31334962
grele|Fish EM et al. Physiology, Small Bowel|30335296
peristaltisme|Patel KS et al. Physiology, Peristalsis|32310597
colon|Azzouz LL et al. Physiology, Large Intestine|29939634
rein|Ogobuiro I et al. Physiology, Renal|30855923
filtration|Dalal R et al. Physiology, Renal Blood Flow and Filtration|29489242
dfg|Kaufman DP et al. Physiology, Glomerular Filtration Rate|29763208
miction|Flores JL et al. Physiology, Urination|32965852
potentiel|Grider MH et al. Physiology, Action Potential|30844170
synapse|Caire MJ et al. Physiology, Synapse|30252303
jonction|Khalil B et al. Physiology, Neuromuscular Junction|29261907
contraction|Pham S et al. Physiology, Skeletal Muscle Contraction|32644432
moteur|Munakomi S et al. Neuroanatomy, Corticospinal Cord Tract|30571044
sensitif|Al-Chalabi M et al. Neuroanatomy, Posterior Column (Dorsal Column)|29939665
reflexe|Rodriguez-Beato FY et al. Physiology, Deep Tendon Reflexes|32965909
vision|Sánchez López de Nava A et al. Physiology, Vision|30860728
accommodation|Motlagh M et al. Physiology, Accommodation|31194346
oreille|Sánchez López de Nava A et al. Physiology, Ear|31082036
cochlee|Casale J et al. Physiology, Cochlear Function|30285378
vestibule|Casale J et al. Physiology, Vestibular System|30422573
humeur|Sunderland DK et al. Physiology, Aqueous Humor Circulation|31985990
pleure|D'Agostino HP et al. Physiology, Pleural Fluid|30020725
gout|Shaikh FH et al. Physiology, Taste|32491700
gout2|Garg DR et al. Anatomy, Head and Neck, Tongue Taste Buds|30969518
muscle|Dave HD et al. Anatomy, Skeletal Muscle|30725921
peau|Yousef H et al. Anatomy, Skin (Integument), Epidermis|29262154
peau2|Agarwal S et al. Histology, Skin|30726010
temperature|Osilla EV et al. Physiology, Temperature Regulation|29939615
synovial|Seidman AJ et al. Synovial Fluid Analysis|30725799
liquides|Brinkman JE et al. Physiology, Body Fluids|29494054
mitose|Rehman I et al. Genetics, Mitosis|29494056
cycleCellulaire|Mercadante AA et al. Genetics, Cancer Cell Cycle Phases|33085305
meiose|Gottlieb SF et al. Genetics, Meiosis|29494069
transcription|Mercadante AA et al. Biochemistry, Replication and Transcription|30986011
proteine|Hoerter JE et al. Biochemistry, Protein Synthesis|31424745
atp|Dunn J et al. Physiology, Adenosine Triphosphate|31985968
glycolyse|Naifeh N et al. Biochemistry, Aerobic Glycolysis|29262043
krebs|Alabduladhem TO et al. Physiology, Krebs Cycle|32310492
oxydative|Deshpande OA et al. Biochemistry, Oxidative Phosphorylation|31985985
effort|Patel PN et al. Exercise Physiology|29489294
oxygene|Rhodes CE et al. Physiology, Oxygen Transport|30855920
courbeO2|Patel S et al. Physiology, Oxygen Transport And Carbon Dioxide Dissociation Curve|30969637
menstruel|Thiyagarajan DK et al. Physiology, Menstrual Cycle|29763196
ovulation|Holesh JE et al. Physiology, Ovulation|28723025
fsh|Orlowski M et al. Physiology, Follicle Stimulating Hormone|30571063
progesterone|Cable JK et al. Physiology, Progesterone|32644386
fecondation|Oliver R et al. Embryology, Fertilization|31194343
semaine1|Khan YS et al. Embryology, Week 1|32119449
semaine2|Rehman B et al. Embryology, Week 2-3|31536285
masculin|Gurung P et al. Physiology, Male Reproductive System|30860700
glucose|Hantzidiamantis PJ et al. Physiology, Glucose|31424785
glut4|Vargas E et al. Physiology, Glucose Transporter Type 4|30726007
glucagon|Venugopal SK et al. Physiology, Glucagon|30725767
sinusal|Kashou AH et al. Physiology, Sinoatrial Node|29083608
ecg|Hegde S et al. Electrocardiogram: Fundamentals, Interpretation, and Rhythm Analysis|31747210
barorecepteur|Denault D et al. Physiology, Baroreceptors|30844199
autonome|LeBouef T et al. Physiology, Autonomic Nervous System|30860751
immunite|Sabir S et al. Physiology, Immune Response|30969623
anticorps|Aziz M et al. Physiology, Antibody|31536276
hemostase|LaPelusa A et al. Physiology, Hemostasis|31424847
plaquettes|Denault D et al. Physiology, Platelet|29262002
coagulation|Chaudhry R et al. Physiology, Coagulation Pathways|29489185
fracture|Sheen JR et al. Fracture Healing Overview|31869142
remodelage|Rowe P et al. Physiology, Bone Remodeling|29763038
os|Kamel-ElSayed SA et al. Physiology, Bone|28722997
odorat|Branigan B et al. Physiology, Olfactory|31194396
douleur|Chen J et al. Physiology, Pain|30969611
nociception|Armstrong SA et al. Physiology, Nociception|31855389
spinothalamique|Al-Chalabi M et al. Neuroanatomy, Spinothalamic Tract|29939601
stress|Chu B et al. Physiology, Stress Reaction|31082164
cortisol|Kaur J et al. Physiology, Cortisol|30855827
catecholamines|Khalil B et al. Physiology, Catecholamines|29939538
hypothalamus|Shahid Z et al. Physiology, Hypothalamus|30571001
atherosclerose|Riya F et al. Atherosclerosis|29939576
ldl|Venugopal SK et al. Biochemistry, Low Density Lipoprotein|29763186
disque|Waxenbaum JA et al. Anatomy, Back, Intervertebral Discs|29262063
hernie|Al Qaraghli MI et al. Lumbar Disc Herniation|32809713
retrait|Derderian C et al. Physiology, Withdrawal Response|31335012
orthostatisme|Ringer M et al. Orthostatic Hypotension|28846238
` + SANTE + BASES).split('\n').map((l) => { const [k, ref, pmid] = l.split('|'); return [k, { ref: `${ref}. StatPearls`, pmid }] }))
/** Articles de synthèse, hors StatPearls. */
const ARTICLES = { hypertrophie: ['Roberts MD et al. Mechanisms of mechanical overload-induced skeletal muscle hypertrophy. Physiological Reviews, 2023', '37382939'], fluideDisque: ['Schmidt H et al. Review of the fluid flow within intervertebral discs. J Biomech, 2016', '27651134'], resorption: ['Zou T et al. Incidence of Spontaneous Resorption of Lumbar Disc Herniation: A Meta-analysis. Clin Spine Surg, 2024', '37559207'] }
for (const [k, [ref, pmid]] of Object.entries({ ...ARTICLES, ...SANTE_ARTICLES, ...BASES_ARTICLES })) REFS[k] = { ref, pmid }
/** Chapitre de manuel : adresse complète au lieu d’un numéro PubMed. */
REFS.openstaxDebit = { ref: 'Betts JG et al. Anatomy and Physiology 2e, chapitre 20.4, tableau 20.3. OpenStax, 2022', pmid: '', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/20-4-homeostatic-regulation-of-the-vascular-system' }
/** Noms des directions, des plans et des tissus. */
REFS.nomenclature = { ref: 'FIPAT. Terminologia Anatomica, 2e édition. Federative International Programme for Anatomical Terminology, 2019', pmid: '', url: 'https://fipat.library.dal.ca/ta2/' }
export const lienRef = (k: string) => REFS[k].url ?? `https://pubmed.ncbi.nlm.nih.gov/${REFS[k].pmid}/`
