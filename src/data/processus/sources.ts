/** Références de physiologie (chapitres StatPearls, NCBI Bookshelf), relevées sur PubMed le 24 décembre 2026. */
export const REFS: Record<string, { ref: string; pmid: string }> = Object.fromEntries((`cycle|Pollock JD et al. Physiology, Cardiac Cycle|29083687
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
liquides|Brinkman JE et al. Physiology, Body Fluids|29494054`).split('\n').map((l) => { const [k, ref, pmid] = l.split('|'); return [k, { ref: `${ref}. StatPearls`, pmid }] }))
export const lienRef = (k: string) => `https://pubmed.ncbi.nlm.nih.gov/${REFS[k].pmid}/`
