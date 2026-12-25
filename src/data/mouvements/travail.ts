/** Travail des muscles moteurs, relu phase par phase. Le modèle le calcule sur des lignes d'action simplifiées ; ces valeurs relues à la main le remplacent là où il se trompe ou ne peut pas trancher.
 *  Une lettre par phase : r se raccourcit, a s'allonge, s garde sa longueur, - ne rien affirmer. Une majuscule donne la longueur sans dire que le muscle tire ou freine : un autre s'en charge. */
const T = `
developpe-militaire|triceps:rsa
developpe-halteres|deltMoy:rsa
elevations-frontales|deltAnt:rsa pecClav:rsa
tractions|biceps:---
presse-cuisses|grandFessier:asr
fentes|vastes:-ar- grandFessier:-ar-
fente-arriere|vastes:-ar- grandFessier:-ar-
fente-laterale|vastes:-ar- grandFessier:-ar- adducteurs:-ar-
souleve-de-terre|erecteurs:ssss
leg-curl|bicepsFemoralCourt:rsa
nordic|ischios:asR bicepsFemoralCourt:asR
extension-mollets|gastro:rsa soleaire:rsa
mollets-assis|soleaire:rsa
excentrique-mollet|gastro:rsa- soleaire:rsa-
excentrique-poignet|extPoignet:Ra-
releve-buste|iliopsoas:srsa
rotation-russe|obliqueExt:-- obliqueInt:--
grimpeur|iliopsoas:-- droitFemoral:--
bird-dog|grandFessier:--
chat-vache|droitAbdo:rA erecteurs:Ar
coquillage|moyenFessier:rsa
equilibre-une-jambe|fibulaires:-- tibialPost:-- tibialAnt:-- soleaire:--
glisse-mur|trapInf:rsa
rentre-menton|longsCou:rsA
cobra|triceps:rsa
etirement-mollet|gastro:asr soleaire:asr flechOrteils:asr tibialPost:asr
etirement-psoas|droitFemoral:asr
etirement-piriforme|grandFessier:asr
etirement-epaule-post|deltPost:asr infraEp:asr petitRond:asr
etirement-trapeze|scalenes:asr scm:asr
epaule-flexion|deltAnt:rsa pecClav:rsa
epaule-extension|grandDorsal:rsa
pronation|carrePron:rsa rondPron:rsa
supination|supinateur:rsa
rachis-rotation|obliqueExt:rsa
hanche-flexion|droitFemoral:rsa
genou-flexion|ischios:rsa bicepsFemoralCourt:rsa
cheville-plantaire|gastro:rsa soleaire:rsa
pied-inversion|tibialAnt:rsa`
export type Etat = 'raccourcit' | 'allonge' | 'stable'
export const TRAVAIL: Record<string, Record<string, string>> = Object.fromEntries(T.trim().split('\n').map((l) => { const [id, x] = l.split('|'); return [id, Object.fromEntries(x.split(' ').map((y) => y.split(':')))] }))
const ETAT: Record<string, Etat | null> = { r: 'raccourcit', a: 'allonge', s: 'stable', '-': null }
/** Valeur relue : état et droit de conclure, « null » pour ne rien affirmer, « undefined » si le calcul du modèle convient. */
export function relu(id: string, k: string, phase: number): { etat: Etat; actif: boolean } | null | undefined { const x = TRAVAIL[id]?.[k]?.[phase]; if (!x) return undefined; const e = ETAT[x.toLowerCase()]; return e ? { etat: e, actif: x === x.toLowerCase() } : null }
