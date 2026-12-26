/** Blessures et maladies : liste légère pour les cartes, la recherche et la navigation. Les textes détaillés sont dans dossiers/. */
import type { NiveauFilm } from '../processus/liste'
export const FAMILLES = [['urgences', 'Urgences et gestes qui sauvent'], ['os', 'Os et fractures'], ['articulations', 'Articulations'], ['muscles', 'Muscles et tendons'], ['dos', 'Dos et nerfs coincés'], ['coeur', 'Cœur et vaisseaux'], ['cerveau', 'Cerveau et nerfs'], ['mental', 'Santé mentale'], ['poumons', 'Poumons'], ['digestion', 'Digestion'], ['reins', 'Reins et vessie'], ['hormones', 'Hormones et sucre'], ['infections', 'Infections et immunité'], ['sang', 'Sang'], ['cancers', 'Cancers'], ['sens', 'Yeux et oreilles'], ['peau', 'Peau et dents'], ['femmes', 'Gynécologie'], ['genes', 'Maladies génétiques']] as const
export type Famille = (typeof FAMILLES)[number][0]
export interface Maladie { id: string; nom: string; fam: Famille; court: string; syn: string; /** b : blessure, m : maladie */ genre: 'b' | 'm'; niveau: NiveauFilm; /** animation déjà présente dans la physiologie */ film?: string }
const N = { c: 'college', l: 'lycee', s: 'sup' } as const
/** id | nom | famille | genre et niveau | phrase courte | mots de recherche */
export const MALADIES: Maladie[] = `
arret-cardiaque|Arrêt cardiaque : masser et défibriller|urgences|mc|Le cœur ne pompe plus : appeler, masser, défibriller.|massage cardiaque défibrillateur DAE réanimation secours RCP inconscient mort subite premiers secours
etouffement|Étouffement|urgences|bc|Un morceau bloque l’air : claques dans le dos, puis pressions.|Heimlich fausse route corps étranger avaler de travers gorge premiers secours
hemorragie|Hémorragie : arrêter le sang|urgences|bc|Appuyer fort et tout de suite sur la plaie.|saignement plaie coupure garrot artère pansement compressif premiers secours
choc-allergique|Choc allergique (anaphylaxie)|urgences|mc|Tout le corps réagit : l’adrénaline sauve la vie.|anaphylaxie Quincke stylo adrénaline piqûre guêpe cacahuète arachide allergie grave
malaise|Malaise et perte de connaissance|urgences|mc|Le cerveau manque de sang quelques secondes.|évanouissement syncope malaise vagal tomber dans les pommes PLS position latérale de sécurité premiers secours
coup-chaleur|Coup de chaleur|urgences|mc|Le corps dépasse 40 °C : refroidir sans attendre.|canicule hyperthermie insolation déshydratation effort chaleur
fracture-os|Fracture : comment l’os se répare|os|bc|Caillot, cal mou, cal osseux, puis remodelage.|os cassé plâtre consolidation cal fracture jambe bras|fracture
fracture-fatigue|Fracture de fatigue|os|bl|L’os se fissure à force d’impacts répétés.|stress fracture métatarsien tibia course marathon
osteoporose|Ostéoporose|os|ml|L’os devient poreux et casse pour un rien.|os fragile ménopause tassement vertébral densité calcium vitamine D
col-femur|Fracture du col du fémur|os|bl|Le haut du fémur casse après une simple chute.|hanche cassée prothèse chute personne âgée
poignet-casse|Fracture du poignet|os|bc|Le radius casse quand on se retient en tombant.|Pouteau Colles radius plâtre main chute
clavicule-cassee|Fracture de la clavicule|os|bc|Une chute sur l’épaule casse l’os en son milieu.|clavicule vélo épaule écharpe
scoliose|Scoliose|os|mc|La colonne se courbe et ses vertèbres tournent.|dos courbé adolescent corset Cobb gibbosité
cote-cassee|Côte cassée|os|bc|On ne plâtre pas une côte : elle guérit seule, mais chaque souffle fait mal.|côte fêlée fracture thorax toux pneumothorax respirer
scaphoide|Fracture du scaphoïde|os|bl|Un petit os du poignet, mal irrigué, qui guérit lentement.|poignet chute main tabatière anatomique plâtre pseudarthrose
tassement-vertebral|Tassement d’une vertèbre|os|bl|Une vertèbre s’écrase, parfois pour presque rien si l’os est fragile.|fracture vertèbre ostéoporose dos voûté chute lombaire corset ciment
entorse-cheville|Entorse de la cheville|articulations|bc|Les ligaments du côté externe s’étirent ou se déchirent.|foulure cheville tordue ligament malléole gonflée
ligament-croise|Rupture du ligament croisé antérieur|articulations|bl|Le ligament central du genou cède lors d’un pivot.|LCA croisés genou pivot football ski opération greffe
ligament-lateral-genou|Entorse du ligament interne du genou|articulations|bl|Le genou s’ouvre vers l’intérieur et étire le ligament.|LLI LCM ligament latéral interne collatéral tibial médial valgus
menisque|Lésion du ménisque|articulations|bl|Un coussin du genou se fissure et peut bloquer l’articulation.|ménisques fissure anse de seau blocage genou
luxation-epaule|Luxation de l’épaule|articulations|bc|La tête de l’humérus sort de sa cavité.|épaule déboîtée démise instabilité labrum bankart
arthrose|Arthrose|articulations|mc|Le cartilage s’amincit et toute l’articulation réagit.|usure cartilage gonarthrose coxarthrose genou hanche ostéophyte bec de perroquet
polyarthrite|Polyarthrite rhumatoïde|articulations|ml|Le système immunitaire attaque les articulations.|rhumatisme inflammatoire auto-immune mains raideur matin pannus
goutte|Goutte|articulations|ml|Des cristaux d’acide urique enflamment une articulation.|acide urique crise gros orteil cristaux hyperuricémie
hallux-valgus|Hallux valgus (oignon)|articulations|ml|Le gros orteil dévie et une bosse apparaît.|oignon pied gros orteil chaussures
capsulite|Capsulite de l’épaule (épaule gelée)|articulations|ml|La capsule se rétracte et bloque le bras.|épaule gelée frozen shoulder raideur capsule rétractile
entorse-doigt|Entorse du doigt|articulations|bc|Un doigt retourné par un ballon : bouger tôt pour éviter la raideur.|doigt retourné ballon basket handball volley luxation phalange syndactylie
dechirure-musculaire|Déchirure musculaire (claquage)|muscles|bc|Des fibres cassent, saignent, puis se régénèrent.|élongation claquage ischio-jambiers sprint muscle hématome
courbatures|Courbatures|muscles|bc|De minuscules lésions qui rendent le muscle plus solide.|DOMS douleurs musculaires lendemain sport acide lactique
crampe|Crampe|muscles|bc|Le muscle se contracte seul et refuse de se relâcher.|crampes mollet nuit spasme
adducteurs|Lésion des adducteurs (pubalgie)|muscles|bl|L’attache des adducteurs cède près du pubis.|aine pubalgie football pubis
periostite|Périostite tibiale|muscles|bl|Le bord du tibia s’irrite chez le coureur.|stress tibial médial shin splints course tibia
tendinopathie|Tendinopathie (tendinite)|muscles|bl|Un tendon surchargé se désorganise et fait mal.|tendinite tendinose Achille rotulien tendon course à pied
rupture-achille|Rupture du tendon d’Achille|muscles|bl|Le tendon du mollet lâche d’un coup.|tendon calcanéen achille coup de fouet mollet saut
coiffe|Lésion de la coiffe des rotateurs|muscles|bl|Un tendon de l’épaule s’use puis se perce.|épaule supra-épineux sus-épineux conflit sous-acromial tendon perforé
coude-tennis|Épicondylite (coude du tennis)|muscles|bl|Le tendon des extenseurs du poignet s’abîme au coude.|tennis elbow épicondyle coude golf épitrochléite avant-bras
aponevrosite|Aponévrosite plantaire|muscles|bl|La bande sous le pied fait mal près du talon.|fasciite plantaire épine calcanéenne talon voûte pied
bursite|Bursite du genou|muscles|bl|Un coussin glissant se remplit de liquide.|hygroma bourse séreuse genou coude rotule carreleur
syndrome-rotulien|Syndrome fémoro-patellaire|muscles|bl|La rotule appuie trop sur le fémur.|rotulien rotule douleur avant genou escaliers adolescent
essuie-glace|Syndrome de l’essuie-glace|muscles|bl|Une bande fibreuse irrite le côté du genou.|TFL bandelette ilio-tibiale course à pied tractus genou
contusion|Bleu et contusion (béquille)|muscles|bc|Du sang s’échappe sous la peau, puis le corps le recycle : le bleu change de couleur.|bleu hématome ecchymose béquille choc coup bosse cuisse
coude-golf|Épitrochléite (coude du golfeur)|muscles|bl|Le tendon intérieur du coude s’abîme à force de serrer et de tourner.|coude golf épitrochlée épicondylite médiale tendon escalade lancer bricolage
lombalgie|Mal de dos aigu (lumbago)|dos|mc|Les muscles du bas du dos se bloquent.|lumbago lombalgie tour de rein mal de dos dos bloqué
sciatique|Sciatique et hernie discale|dos|ml|Une hernie irrite un nerf et la douleur descend dans la jambe.|hernie discale L5 S1 nerf sciatique disque jambe
canal-etroit|Canal lombaire étroit|dos|ml|Le canal des nerfs se rétrécit avec l’âge.|sténose lombaire arthrose claudication
torticolis|Torticolis|dos|mc|Les muscles du cou se contractent d’un côté.|cou bloqué cervicales nuque
nevralgie-cervicale|Névralgie du bras (cou)|dos|ml|Un nerf serré dans le cou fait mal jusqu’aux doigts.|névralgie cervico-brachiale NCB hernie cervicale bras
canal-carpien|Syndrome du canal carpien|dos|ml|Un nerf écrasé au poignet endort les doigts.|main engourdie fourmillements nerf médian poignet
coup-du-lapin|Coup du lapin (entorse du cou)|dos|bc|La tête part comme un fouet : bouger vite aide à guérir.|entorse cervicale whiplash accident voiture cou minerve appui-tête cervicales
infarctus|Infarctus du myocarde|coeur|mc|Une artère du cœur se bouche : le muscle manque d’oxygène.|crise cardiaque coronaire stent cœur attaque syndrome coronarien
atherosclerose|Plaques dans les artères (athérosclérose)|coeur|ml|Du cholestérol s’accumule dans la paroi des artères.|athérome cholestérol LDL artère bouchée|atherosclerose
hypertension|Hypertension artérielle|coeur|mc|Le sang appuie trop fort sur les artères.|tension élevée pression sel HTA
insuffisance-cardiaque|Insuffisance cardiaque|coeur|ml|Le cœur s’affaiblit et l’eau s’accumule.|décompensation œdème poumon essoufflement cœur fatigué
fibrillation|Fibrillation auriculaire|coeur|ml|Les oreillettes tremblent, le pouls devient irrégulier.|arythmie FA trouble du rythme palpitations
phlebite|Phlébite (thrombose veineuse)|coeur|ml|Un caillot bouche une veine profonde de la jambe.|thrombose veineuse profonde caillot mollet voyage
varices|Varices|coeur|mc|Les valvules fuient et la veine se dilate.|insuffisance veineuse jambes lourdes saphène valvule
anevrisme|Anévrisme de l’aorte|coeur|ml|La paroi de l’aorte se gonfle comme un ballon.|aorte abdominale rupture prothèse
arterite|Artérite des jambes|coeur|ml|Les muscles des jambes manquent de sang à la marche.|artériopathie claudication tabac pontage
anxiete|Anxiété et crise de panique|mental|mc|Une alarme utile qui sonne trop fort, sans danger.|angoisse panique phobie stress peur palpitations TCC attaque de panique
depression|Dépression|mental|mc|Des réseaux du cerveau fonctionnent au ralenti, et cela se soigne.|santé mentale tristesse 3114 humeur idées noires suicide déprime antidépresseur
burn-out|Burn-out (épuisement au travail)|mental|ml|Quand on dépense plus d’énergie que l’on n’en récupère, pendant des mois.|épuisement professionnel surmenage travail stress fatigue arrêt médecin du travail
troubles-alimentaires|Anorexie, boulimie, hyperphagie|mental|ml|La nourriture devient un refuge, puis un piège.|TCA anorexie boulimie hyperphagie crise vomissement maigreur poids corps
addictions|Addictions : tabac, alcool, drogues, jeux|mental|mc|Le circuit du plaisir est détourné : l’envie devient un besoin.|dépendance tabac alcool cannabis cocaïne drogue jeux d’argent écran sevrage nicotine cigarette
bipolaire|Trouble bipolaire|mental|ml|L’humeur monte trop haut, puis descend trop bas.|bipolarité maniaco-dépression manie hypomanie lithium humeur cyclothymie
schizophrenie|Schizophrénie|mental|ms|Le cerveau prend pour réel ce qu’il fabrique lui-même.|psychose voix hallucination délire antipsychotique dopamine cannabis paranoïa
tdah|TDAH (trouble de l’attention)|mental|mc|L’attention saute, le frein marche mal.|attention hyperactivité impulsivité concentration école méthylphénidate Ritaline enfant adulte
autisme|Autisme|mental|mc|Un cerveau construit autrement, avant même la naissance.|TSA spectre Asperger neurodéveloppement sensoriel communication neuroatypique
trauma|Stress post-traumatique|mental|ml|Après un choc, l’alarme du cerveau reste bloquée.|TSPT PTSD traumatisme attentat agression accident cauchemar flashback EMDR
insomnie|Insomnie|mental|mc|La peur de ne pas dormir entretient les mauvaises nuits.|sommeil dormir somnifère réveil nocturne fatigue sieste mélatonine TCC-I
toc|TOC (trouble obsessionnel compulsif)|mental|ml|Une idée fait peur, un geste la calme, et tout recommence.|obsession compulsion laver vérifier rituel maniaque ordre
avc-ischemique|AVC : artère bouchée|cerveau|mc|Un caillot prive de sang une partie du cerveau.|accident vasculaire cérébral attaque cérébrale infarctus cérébral paralysie AIT
avc-hemorragique|AVC : hémorragie cérébrale|cerveau|ml|Une artère se rompt et le sang comprime le cerveau.|accident vasculaire cérébral hématome saignement hypertension
commotion|Commotion cérébrale|cerveau|bc|Un choc étire les neurones, même sans perte de connaissance.|traumatisme crânien rugby choc tête protocole
epilepsie|Épilepsie|cerveau|mc|Des neurones déchargent tous en même temps.|crise convulsion absence
migraine|Migraine|cerveau|mc|Le nerf trijumeau enflamme les vaisseaux des méninges.|mal de tête céphalée aura CGRP
parkinson|Maladie de Parkinson|cerveau|ml|Le cerveau manque de dopamine, les gestes ralentissent.|dopamine tremblement substance noire Lewy
alzheimer|Maladie d’Alzheimer|cerveau|mc|Des protéines s’accumulent et la mémoire s’efface.|démence mémoire amyloïde tau hippocampe
sclerose-en-plaques|Sclérose en plaques|cerveau|ml|L’immunité détruit la gaine des fibres nerveuses.|SEP myéline auto-immune poussée
lesion-moelle|Lésion de la moelle épinière|cerveau|bl|Les messages sont coupés sous la blessure.|paraplégie tétraplégie paralysie accident colonne
sla|Maladie de Charcot (SLA)|cerveau|ms|Les neurones moteurs meurent et les muscles fondent.|sclérose latérale amyotrophique motoneurone
asthme|Asthme|poumons|mc|Les bronches se resserrent et se remplissent de mucus.|crise sifflement ventoline bronchodilatateur allergie bronches
bpco|BPCO et emphysème|poumons|ml|Le tabac détruit peu à peu les parois des alvéoles.|bronchite chronique emphysème tabac fumeur essoufflement
pneumonie|Pneumonie|poumons|mc|Des alvéoles se remplissent de liquide et de pus.|infection pulmonaire pneumocoque fièvre toux
embolie-pulmonaire|Embolie pulmonaire|poumons|ml|Un caillot venu de la jambe bouche une artère du poumon.|caillot phlébite essoufflement urgence
pneumothorax|Pneumothorax|poumons|ml|De l’air s’échappe autour du poumon, qui se rétracte.|poumon décollé plèvre drain
apnee-sommeil|Apnée du sommeil|poumons|ml|La gorge se ferme pendant la nuit.|ronflement SAOS sommeil PPC fatigue
bronchite|Bronchite et bronchiolite|poumons|mc|La paroi des bronches gonfle et fabrique du mucus.|toux grasse bronches VRS bébé nourrisson bronchiolite expectoration kiné respiratoire
reflux|Reflux gastro-œsophagien|digestion|mc|L’acide de l’estomac remonte et brûle l’œsophage.|RGO brûlures estomac remontées acides hernie hiatale œsophagite
ulcere|Ulcère de l’estomac|digestion|ml|Une plaie se creuse dans la paroi de l’estomac.|Helicobacter pylori anti-inflammatoires duodénum gastrite
gastro-enterite|Gastro-entérite|digestion|mc|Un virus abîme l’intestin et l’eau s’échappe.|gastro diarrhée vomissements norovirus rotavirus déshydratation
appendicite|Appendicite|digestion|mc|L’appendice se bouche et s’infecte.|péritonite ventre douleur opération
calculs-biliaires|Calculs biliaires|digestion|ml|Des cailloux se forment dans la vésicule.|vésicule colique hépatique lithiase bile
cirrhose|Foie gras et cirrhose|digestion|ml|Le foie s’engraisse, s’enflamme puis se couvre de cicatrices.|stéatose NASH alcool hépatite fibrose foie
crohn|Maladie de Crohn|digestion|ml|Les défenses creusent des plaies dans l’intestin.|MICI rectocolite hémorragique inflammation intestin
coeliaque|Maladie cœliaque|digestion|ml|Le gluten déclenche une attaque de l’intestin.|gluten intolérance villosités blé
intestin-irritable|Syndrome de l’intestin irritable|digestion|ml|Un intestin trop sensible, sans lésion.|colopathie côlon irritable ballonnements SII
hemorroides|Hémorroïdes|digestion|mc|Des coussinets de veines gonflent autour de l’anus.|hémorroïde saignement anus veines constipation boule fissure
hernie-inguinale|Hernie de l’aine|digestion|mc|Un morceau d’intestin sort par un point faible du ventre.|hernie inguinale boule aine filet étranglement paroi abdominale ombilicale
constipation|Constipation|digestion|mc|Les selles traînent, sèchent et deviennent dures.|transit selles dures fibres laxatif ballonnement ventre
calcul-renal|Calcul rénal|reins|mc|Un petit caillou bloque l’uretère : colique néphrétique.|colique néphrétique caillou rein lithiase oxalate
insuffisance-renale|Insuffisance rénale chronique|reins|ml|Les filtres des reins disparaissent en silence.|dialyse greffe créatinine néphropathie rein
cystite|Cystite|reins|mc|Une bactérie s’accroche à la vessie.|infection urinaire Escherichia coli brûlures uriner pyélonéphrite
prostate|Grosse prostate|reins|ml|La prostate serre le canal de l’urine.|hypertrophie bénigne adénome jet faible PSA
diabete-1|Diabète de type 1|hormones|mc|Les défenses détruisent les cellules à insuline.|insuline glycémie pancréas auto-immun acidocétose
diabete-2|Diabète de type 2|hormones|mc|Les cellules répondent mal à l’insuline.|résistance insuline glycémie sucre metformine
thyroide|Thyroïde trop lente ou trop rapide|hormones|ml|La glande règle mal la vitesse du corps.|hypothyroïdie hyperthyroïdie Hashimoto Basedow goitre TSH
obesite|Obésité|hormones|ml|Le tissu gras s’enflamme et dérègle le corps.|surpoids poids IMC graisse leptine métabolique
grippe|Grippe|infections|mc|Un virus transforme nos cellules en usines à virus.|influenza virus fièvre courbatures vaccin
covid|Covid-19|infections|mc|Le coronavirus entre avec sa protéine Spike.|coronavirus SARS-CoV-2 ACE2 Covid long
vih|VIH et sida|infections|mc|Le virus se cache dans l’ADN des lymphocytes T4.|sida IST séropositif trithérapie PrEP lymphocytes
paludisme|Paludisme|infections|ml|Un parasite du moustique fait éclater les globules rouges.|malaria plasmodium anophèle moustique maladie vectorielle
tuberculose|Tuberculose|infections|ml|Les défenses emmurent une bactérie dans le poumon.|bacille de Koch granulome BCG caverne
allergie|Allergie|infections|mc|Les défenses réagissent à une substance banale.|rhume des foins pollen histamine anaphylaxie IgE asthme acariens arachide
auto-immunite|Maladies auto-immunes|infections|ml|Les défenses attaquent le corps lui-même.|lupus auto-immun polyarthrite Hashimoto immunité
rhume|Rhume et sinusite|infections|mc|Un virus s’installe dans le nez, qui gonfle et coule.|nez bouché nez qui coule rhinovirus sinus rhinopharyngite éternuement coup de froid
angine|Angine|infections|mc|Les amygdales gonflent : virus le plus souvent, streptocoque parfois.|mal de gorge amygdales streptocoque test rapide TROD pharyngite antibiotique points blancs
hepatites|Hépatites virales|infections|ml|Un virus enflamme le foie : A, B ou C.|jaunisse ictère foie hépatite A B C vaccin virus transaminases
meningite|Méningite|infections|mc|Les enveloppes du cerveau s’infectent : vite, le 15.|méningocoque purpura nuque raide fièvre vaccin ponction lombaire urgence
zona|Zona et varicelle|infections|mc|Un virus endormi dans un nerf se réveille des années plus tard.|varicelle herpès zoster boutons nerf douleur vaccin éruption cloques
lyme|Maladie de Lyme|infections|ml|Une tique, une tache rouge qui s’étend, un antibiotique.|tique borréliose érythème migrant borrelia forêt piqûre morsure
anemie|Anémie par manque de fer|sang|mc|Le sang transporte moins d’oxygène.|fer ferritine hémoglobine fatigue pâleur
drepanocytose|Drépanocytose|sang|ml|Une lettre changée dans un gène déforme les globules rouges.|globules en faucille hémoglobine S mutation génétique
cancer|Comment naît un cancer|cancers|mc|Une cellule n’obéit plus et se multiplie.|tumeur mutation métastase cancérisation oncogène
cancer-colon|Cancer du côlon|cancers|ml|Un polype se transforme lentement.|colorectal polype coloscopie dépistage
cancer-poumon|Cancer du poumon|cancers|mc|La fumée abîme l’ADN des bronches.|tabac cigarette bronches tumeur
cancer-sein|Cancer du sein|cancers|ml|Il naît dans un canal du lait.|mammographie BRCA in situ dépistage
melanome|Mélanome|cancers|ml|Un cancer de la peau, à repérer tôt.|grain de beauté cancer peau soleil UV
leucemie|Leucémie|cancers|ml|Des cellules immatures envahissent la moelle des os.|cancer du sang blastes moelle osseuse greffe
tumeur|Tumeur : bénigne ou cancer ?|cancers|mc|Une boule de cellules en trop n’est pas toujours un cancer.|tumeur bénigne maligne lipome kyste biopsie boule carcinome sarcome définition
metastases|Métastases et stades|cancers|ml|Des cellules voyagent et s’installent dans un autre organe.|métastase stade TNM ganglion généralisé propagation dissémination secondaire
depistage-cancer|Dépister et confirmer un cancer|cancers|mc|Le chercher avant les signes, puis prouver que c’en est un.|dépistage mammographie test immunologique frottis HPV biopsie scanner PSA diagnostic examen
traitements-cancer|Les traitements du cancer|cancers|ml|Opérer, viser, bloquer, réveiller les défenses.|chimiothérapie radiothérapie immunothérapie thérapie ciblée hormonothérapie chirurgie effets secondaires cheveux rayons
cancer-prostate|Cancer de la prostate|cancers|ml|Très fréquent, souvent lent, parfois simplement surveillé.|prostate PSA toucher rectal biopsie IRM hormonothérapie urine homme
cancer-col|Cancer du col de l’utérus|cancers|mc|Un virus courant en est la cause : on peut l’éviter.|papillomavirus HPV frottis vaccin col utérus lésion précancéreuse conisation femme
cancer-endometre|Cancer de l’endomètre|cancers|ml|Un saignement après la ménopause doit alerter.|utérus muqueuse saignement ménopause œstrogène surpoids corps de l’utérus femme
cancer-ovaire|Cancer de l’ovaire|cancers|ms|Il grandit en silence et ses signes sont vagues.|ovaire trompe ventre gonflé ascite BRCA péritoine femme
cancer-pancreas|Cancer du pancréas|cancers|ms|Profond et discret. La jaunisse sans douleur doit alerter.|pancréas jaunisse ictère bile diabète stent amaigrissement
cancer-vessie|Cancer de la vessie|cancers|ml|Du sang dans les urines, même une fois : il faut regarder.|hématurie sang urine tabac vessie cystoscopie BCG polype
cancer-rein|Cancer du rein|cancers|bl|Souvent découvert par hasard, sur une échographie.|rein tumeur rénale hématurie néphrectomie échographie
cancer-foie|Cancer du foie|cancers|ml|Il pousse presque toujours sur un foie déjà abîmé.|hépatocarcinome CHC cirrhose alcool hépatite foie gras greffe
cancer-estomac|Cancer de l’estomac|cancers|ml|Une bactérie irrite la paroi pendant des années.|estomac Helicobacter pylori gastrique gastroscopie ulcère digestion
cancer-gorge|Cancer de la bouche et de la gorge|cancers|mc|Un signe d’un seul côté pendant trois semaines : montrez-le.|ORL larynx langue amygdale voix enrouée tabac alcool HPV VADS bouche
cancer-thyroide|Nodule et cancer de la thyroïde|cancers|ml|Une boule très fréquente, presque toujours bénigne.|thyroïde nodule goitre cou iode cytoponction hormone papillaire
cancer-peau|Carcinomes de la peau|cancers|mc|Les cancers les plus fréquents, et les plus faciles à soigner tôt.|basocellulaire épidermoïde spinocellulaire peau soleil UV kératose bouton croûte
tumeur-cerveau|Tumeurs du cerveau|cancers|ms|Dans une boîte fermée, même une tumeur bénigne peut gêner.|méningiome gliome glioblastome cerveau épilepsie IRM maux de tête neurochirurgie
lymphome|Lymphomes|cancers|ml|Un cancer des cellules de défense, dans les ganglions.|Hodgkin lymphome ganglion lymphocyte sueurs nocturnes CAR-T rituximab
myelome|Myélome|cancers|ms|Un cancer de la moelle qui creuse les os.|plasmocyte moelle osseuse os troué anémie anticorps gammapathie Kahler dos
cancer-testicule|Cancer du testicule|cancers|mc|Une boule dure chez un homme jeune : à montrer vite.|testicule séminome boule autopalpation jeune homme cryptorchidie bourse
myopie|Myopie, hypermétropie, presbytie|sens|mc|L’image ne se forme pas sur la rétine.|lunettes vue floue astigmatisme lentille cristallin
cataracte|Cataracte|sens|mc|Le cristallin devient trouble et voile la vue.|cristallin opaque implant opération œil
glaucome|Glaucome|sens|ml|La pression abîme le nerf optique en silence.|pression œil nerf optique champ visuel
dmla|DMLA|sens|ml|Le centre de la rétine s’abîme avec l’âge.|dégénérescence maculaire macula drusen rétine
surdite-bruit|Bruit et perte d’audition|sens|mc|Un son trop fort casse les cils de l’oreille.|surdité acouphènes décibels concert casque cochlée
otite|Otite moyenne|sens|mc|Du liquide s’infecte derrière le tympan.|oreille tympan enfant trompe d’Eustache
vertige-positionnel|Vertige des positions (VPPB)|sens|ml|Des cristaux égarés trompent l’équilibre.|vertige paroxystique bénin cristaux oreille interne manœuvre Epley
conjonctivite|Conjonctivite|sens|mc|Le blanc de l’œil rougit, gratte et coule.|œil rouge yeux collés larmes allergie virus bactérie paupière
brulure|Brûlure|peau|bc|De la rougeur à la destruction de toute la peau.|coup de soleil cloque ampoule degré greffe
cicatrisation|Plaie et cicatrisation|peau|bc|Comment la peau se referme, jour après jour.|coupure croûte cicatrice caillot écorchure
acne|Acné|peau|mc|Un pore se bouche, s’infecte et s’enflamme.|bouton point noir comédon sébum puberté
eczema|Eczéma|peau|mc|La barrière de la peau laisse passer les irritants.|dermatite atopique démangeaison peau sèche allergie
psoriasis|Psoriasis|peau|ml|La peau se renouvelle beaucoup trop vite.|plaques squames coude auto-immune
escarre|Escarre|peau|bs|La peau meurt sous la pression.|alitement plaie de pression sacrum talon
carie|Carie et gencives|peau|mc|L’acide creuse la dent jusqu’au nerf.|dent gingivite parodontite plaque dentaire abcès
urticaire|Urticaire|peau|mc|Des plaques qui grattent, apparaissent et disparaissent en moins d’un jour.|plaques boutons démangeaison histamine allergie ortie antihistaminique
mycose|Mycoses de la peau|peau|mc|Un champignon microscopique vit de la couche morte de la peau.|champignon pied d’athlète candida muguet ongle dermatophyte démangeaison orteils
herpes|Herpès|peau|mc|Un virus dort dans un nerf et revient en petites cloques.|bouton de fièvre herpès labial génital IST HSV cloques lèvre
endometriose|Endométriose|femmes|mc|Un tissu mal placé s’enflamme à chaque cycle.|règles douloureuses utérus ovaire kyste adhérences
sopk|SOPK (ovaires polykystiques)|femmes|ml|Les follicules s’arrêtent, l’ovulation devient rare.|syndrome ovaires polykystiques follicules androgènes règles irrégulières syndrome ovarien métabolique polyendocrinien
fibrome|Fibrome de l’utérus|femmes|ml|Une boule de muscle bénigne dans la paroi.|myome utérus règles abondantes hémorragique
mucoviscidose|Mucoviscidose|genes|ml|Un canal manque, le mucus s’épaissit et colle.|CFTR poumons pancréas mucus chlorure sueur gène
trisomie-21|Trisomie 21|genes|mc|Trois chromosomes 21 au lieu de deux.|syndrome de Down caryotype chromosome méiose
myopathie-duchenne|Myopathie de Duchenne|genes|ms|Sans dystrophine, les fibres musculaires se déchirent.|dystrophie musculaire dystrophine chromosome X
`.trim().split('\n').filter(Boolean).map((l) => { const [id, nom, fam, g, court, syn, film] = l.split('|'); return { id, nom, fam: fam as Famille, genre: g[0] as 'b' | 'm', niveau: N[g[1] as 'c'], court, syn, ...(film && { film }) } })
export const maladieDe = (id: string) => MALADIES.find((m) => m.id === id)
export const familleDe = (f: Famille) => FAMILLES.find((x) => x[0] === f)![1]
export const filmDe = (m: Maladie) => m.film ?? m.id
export const imageMaladie = (m: Maladie) => (m.film ? `processus/${m.film}` : `maladies/${m.id}`)
/** Mot tapé seul : le sujet le plus fréquent passe devant les autres. */
const SEUL: Record<string, string[]> = {
  'entorse-cheville': ['Entorse'], 'fracture-os': ['Fracture'], cancer: ['Cancer'], tumeur: ['Tumeur'], 'cancer-peau': ['Cancer de la peau'], 'diabete-2': ['Diabète'], lombalgie: ['Mal de dos'], contusion: ['Hématome'],
  addictions: ['Alcool', 'Tabac', 'Drogue', 'Addiction'], 'arret-cardiaque': ['Urgence', 'Premiers secours', 'Secourisme'], 'apnee-sommeil': ['Somnolence'],
}
export const MALADIES_RECHERCHE = MALADIES.map((m) => ({ type: 'maladie' as const, id: `/maladies/${m.id}`, nom: m.nom, categorie: `Blessures et maladies · ${familleDe(m.fam)}`, cles: m.syn, syn: SEUL[m.id] }))
