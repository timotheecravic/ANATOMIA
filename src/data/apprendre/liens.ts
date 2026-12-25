/** Ce que chaque étape entraîne, et l'enchaînement à retenir de chaque cours. « nom ou structure visée > conséquence », « R a > b > c ». */
const T = `
@main
Le point de départ > Quand le radius tourne, toute la main tourne avec lui.
trapezium-bone > Le pouce peut venir en face des doigts : c’est ce qui permet de saisir.
Métacarpiens > La paume se creuse, et l’objet ne glisse pas.
Les fléchisseurs > Peu de muscles dans les doigts : ils restent fins et agiles.
Les nerfs > Un nerf coupé ou comprimé, et une partie de la main devient faible ou insensible.
R Le nerf commande > Le muscle de l’avant-bras se raccourcit > Le tendon tire > L’os du doigt tourne > La main se ferme

@tete-os
Os pariétaux > Les os se bloquent entre eux, et la boîte devient très solide.
ethmoid-bone > L’air qui porte une odeur passe tout près de ces nerfs.
mandible > Elle bouge seule : c’est elle qui ouvre la bouche, pas la mâchoire du haut.
Les muscles qui mâchent > Les dents écrasent les aliments, et la digestion peut commencer.
R Huit os forment une boîte > La boîte protège le cerveau > Quatorze os dessinent le visage > Un seul bouge, la mandibule

@colonne
Vertèbres lombaires > Plus une vertèbre porte, plus elle est grosse.
Vertèbres cervicales > La tête tourne dans presque toutes les directions.
Trois courbes qui amortissent > La tête est moins secouée quand on marche.
Les disques > Sans eux, les vertèbres frotteraient os contre os.
La moelle épinière > Une fracture de la colonne peut donc toucher la moelle : on ne déplace pas un blessé.
R Les vertèbres s’empilent > Les disques amortissent > Chaque étage bouge un peu > Le dos entier se plie

@thorax-os
Les vraies côtes > La cage s’élargit quand elles se soulèvent.
Une côte de près > Une côte plie avant de casser.
diaphragm > Plus il descend, plus on respire profondément.
R Le diaphragme descend > Les côtes se soulèvent > La cage s’agrandit > L’air entre

@bras-os
clavicle > En cas de chute sur la main ou l’épaule, c’est elle qui reçoit le choc.
scapula > Le bras peut monter bien plus haut que si elle restait fixe.
radius > La paume se tourne vers le haut ou vers le bas.
R L’épaule oriente le bras > Le coude règle la distance > L’avant-bras tourne la main > La main saisit

@jambe-os
patella > Le quadriceps tend la jambe avec moins d’effort.
fibula > Quand la cheville se tord, c’est souvent elle qui casse.
Le genou plie > Genou tendu et verrouillé, on tient debout presque sans se fatiguer.
R Le bassin porte le tronc > Le fémur transmet le poids > Le tibia le porte au pied > La voûte amortit

@pied
talus > Il répartit la charge, et aucun point du pied ne porte tout.
Les trois cunéiformes > Plus on appuie dessus, plus ils se serrent : la voûte tient.
Un ressort sous le pied > Marcher coûte moins d’énergie.
calcaneal-tendon > S’il se rompt, on ne peut plus se mettre sur la pointe du pied.
R Le talon touche le sol > La voûte s’écrase un peu et amortit > Les orteils se relèvent > La voûte se tend > Le pied pousse

@bassin
pubic-symphysis > À l’accouchement, l’anneau peut s’élargir un peu.
Les ligaments sacro-iliaques > Le poids du tronc passe aux jambes sans que l’anneau s’ouvre.
Le plancher pelvien > S’il s’affaiblit, des fuites d’urine peuvent apparaître. Il se renforce par des exercices.
R Le poids arrive au sacrum > Les os coxaux le partagent en deux > Chaque fémur en reçoit une moitié

@genou
tibia > Sans aide, le fémur glisserait dessus comme une bille sur une table.
Les ménisques > La charge s’étale : chaque point du cartilage appuie moins fort.
Le croisé antérieur > S’il se rompt, le genou se dérobe dans les changements de direction.
Les ligaments collatéraux > Le genou plie, mais ne part pas de côté.
Le quadriceps > Un quadriceps fort rend le genou plus stable.
R Les os s’emboîtent peu > Les ménisques calent et amortissent > Les ligaments retiennent > Les muscles protègent

@hanche
L’acétabulum > La tête du fémur y est bien tenue : la hanche se déboîte rarement.
acetabular-labrum > Il faut une grande force pour séparer les deux os.
Le ligament ilio-fémoral > Debout, il se tend et les muscles se reposent.
Les stabilisateurs > S’ils sont faibles, on boite.
R Une cavité profonde > Un anneau qui fait ventouse > Des ligaments épais > Une articulation très stable

@cheville
La pince de la jambe > Voilà pourquoi la plupart des entorses touchent le côté extérieur.
anterior-talofibular-ligament > La cheville gonfle juste devant la malléole extérieure.
Les fibulaires > Plus ils réagissent vite, moins on se tord la cheville.
R Le pied se pose mal > Il bascule vers l’intérieur > Le ligament extérieur s’étire > S’il cède, c’est l’entorse

@coude
ulna > Le coude plie et se tend, mais ne part pas de côté.
radius > La main se retourne sans que le bras bouge.
annular-ligament-of-radius > On ne soulève donc jamais un petit enfant par un seul bras.
R L’ulna fait la charnière > Le radius fait le pivot > La main va partout devant nous

@epaule
scapula > Le bras est très libre, mais l’épaule se déboîte plus facilement que les autres articulations.
supraspinatus-muscle > Son tendon peut frotter dans ce passage étroit quand on lève souvent le bras.
Le deltoïde > Sans la coiffe, il ferait remonter la tête de l’os au lieu de lever le bras.
R Une cavité peu profonde > Une grande liberté > Peu de stabilité > La coiffe retient l’os à chaque geste

@machoire
mandible > Une gêne d’un côté finit par toucher l’autre.
Fermer > La force est maximale au niveau des molaires, au fond.
R Les muscles tirent > La mandibule pivote > Elle glisse vers l’avant > La bouche s’ouvre en grand

@disque
L’anneau fibreux > Il garde le noyau au centre, même quand on se tourne.
Le noyau > Le poids s’étale sur toute la vertèbre.
Tout près du disque > Un problème dans le dos peut donc faire mal jusque dans la jambe.
La hernie > Le corps en nettoie souvent une partie, et la douleur diminue.
R Le disque est chargé > Il perd un peu d’eau > On s’allonge > Il se regonfle

@biceps-interieur
Un levier > Pour tendre le bras, il faut un autre muscle : le triceps.
Le nerf qui commande > Pas de nerf, pas de mouvement.
Des fibres > Plus une fibre est épaisse, plus elle est forte.
Le signal arrive > Ce signal ouvre les réserves de calcium de la fibre.
Les filaments glissent > Toute la fibre se raccourcit.
Recharger l’ATP > Voilà pourquoi on s’essouffle : le muscle réclame de l’oxygène.
R Le cerveau ordonne > Le nerf transmet > Le calcium se libère > Les filaments glissent > Le muscle se raccourcit > L’os bouge

@quadriceps
rectus-femoris-muscle > Il est le plus étiré quand la hanche est tendue et le genou plié.
Un tendon commun > Quatre muscles, une seule force.
femoral-nerve > Si le nerf est atteint, le genou se dérobe dans les escaliers.
Freiner puis pousser > Descendre un escalier donne souvent plus de courbatures que le monter.
R Le nerf fémoral commande > Les quatre chefs tirent > La rotule glisse > Le tibia avance : la jambe se tend

@ischios
Le point de départ > Assis longtemps, on appuie juste sur leur attache.
Biceps fémoral, chef long > Il freine la jambe au moment où il est très étiré : c’est là qu’il se déchire.
sciatic-nerve > Une douleur derrière la cuisse vient parfois du nerf, et non du muscle.
R Le nerf sciatique commande > Les trois muscles tirent > Le genou plie ou la hanche se tend

@fessiers
gluteus-medius-muscle > On marche alors en se dandinant.
gluteus-maximus-muscle > Il travaille peu en marchant à plat, beaucoup dans une montée.
R Le grand fessier pousse > Le moyen fessier tient le bassin > Le corps avance droit

@mollet
Les gastrocnémiens > Pour bien les étirer, il faut garder le genou tendu.
tibialis-anterior-muscle > Quand il fatigue, on trébuche plus facilement.
Un second cœur > Rester assis des heures ralentit le sang et fait gonfler les chevilles.
R Le mollet se contracte > Le tendon d’Achille tire le talon > La pointe pousse le sol > Le corps avance

@bras-muscles
brachialis-muscle > Il travaille même quand le biceps est mal placé pour tirer.
Biceps brachial > Visser fait donc travailler le biceps.
Triceps brachial > Il pousse : c’est lui qui sert dans les pompes.
R Le biceps tire > Le coude plie > Le triceps tire à son tour > Le coude se tend

@avant-bras
Fléchisseur superficiel > Chaque doigt a deux tendons : l’un plie le milieu, l’autre le bout.
Extenseurs > Des gestes répétés du poignet peuvent irriter leur attache.
Plier le poignet > Sans cette bande, les tendons se soulèveraient comme une corde d’arc.
R Le muscle est dans l’avant-bras > Son tendon passe le poignet > Il tire sur le doigt > Le doigt plie

@dos-muscles
Les multifides > Le dos reste stable sans que l’on y pense.
Érecteurs du rachis > Se pencher sans plier les genoux leur demande un gros effort.
latissimus-dorsi-muscle > Un muscle du dos fait donc bouger le bras.
R Les muscles profonds tiennent > Les grands muscles tirent > Le bras bouge, le dos reste stable

@abdos
transversus-abdominis-muscle > Quand il se contracte, la colonne est mieux tenue.
rectus-abdominis-muscle > La forme des carrés vient des tendons, elle est différente chez chacun.
Tenir > Un muscle peut travailler fort sans bouger.
R Les couches se contractent > Le ventre devient ferme > La colonne est soutenue > On peut porter, pousser, tousser

@poitrine-epaule
serratus-anterior-muscle > S’il est faible, l’omoplate se décolle du dos.
Grand pectoral > Pousser une porte, serrer dans ses bras : c’est lui.
R Le dentelé fixe l’omoplate > Le pectoral tire le bras > Le triceps tend le coude > La main pousse

@visage-muscles
Fermer les yeux > L’œil reste humide et propre.
zygomaticus-major-muscle > Un vrai sourire plisse aussi le coin des yeux.
Le nerf facial > Un visage qui tombe d’un seul coup d’un côté est une urgence : appelez le 15.
R Le cerveau ressent > Le nerf facial transmet > Le muscle tire la peau > L’expression apparaît

@coeur
Les veines caves > Ce sang doit donc passer par les poumons avant de repartir.
right-ventricle > La pression reste faible dans les poumons : leurs parois sont très fines.
Les veines pulmonaires > Le sang est prêt à repartir dans tout le corps.
left-ventricle > Quand il pousse, on sent le pouls au poignet.
Quatre portes > Si une valve ferme mal, une partie du sang recule et le cœur se fatigue.
Les artères coronaires > Le cœur baigne dans le sang, mais il a besoin de ses propres artères.
L’ordre de battre > Le cœur continue de battre même sans ordre du cerveau.
R Le sang revient du corps > Le côté droit l’envoie aux poumons > Il prend de l’oxygène > Le côté gauche l’envoie partout

@respirer
Le nez > L’air arrive propre et tiède dans les poumons.
trachea > La fumée de tabac abîme ces cils : les poussières restent, et l’on tousse.
Les bronches > L’air arrive partout à la fois.
Le poumon droit > Beaucoup de surface, donc beaucoup d’oxygène à chaque souffle.
Inspirer, expirer > L’air n’est pas poussé : il est aspiré.
R Le diaphragme descend > L’air entre > L’oxygène passe dans le sang > Le dioxyde de carbone ressort

@digerer
Les glandes salivaires > Un pain longtemps mâché devient un peu sucré.
stomach > Beaucoup de microbes sont tués par l’acide.
gallbladder > Les graisses se séparent en gouttelettes, plus faciles à digérer.
L’intestin grêle > Un aliment n’est utile qu’une fois passé dans le sang.
Le côlon > Si l’eau n’est pas reprise, c’est la diarrhée.
R La bouche broie > L’estomac brasse > L’intestin grêle absorbe > Le côlon récupère l’eau > Le reste est éliminé

@uriner
Une grande arrivée de sang > Tout le sang du corps y passe plusieurs centaines de fois par jour.
Un néphron au travail > Boire peu rend l’urine plus foncée : le rein garde l’eau.
R Le sang arrive > Le rein filtre > Il reprend l’utile > Le reste devient l’urine > La vessie la garde

@reproduction
Les testicules > Une forte chaleur prolongée peut diminuer la production.
Le conduit déférent > Après une vasectomie, les spermatozoïdes ne sortent plus, mais les hormones continuent.
R Le testicule fabrique > L’épididyme fait mûrir > Le conduit déférent transporte > Les glandes ajoutent le liquide > L’urètre laisse sortir

@hormones
L’hypophyse > Une si petite glande en commande plusieurs autres.
thyroid-gland > Trop d’hormones : le cœur s’emballe et l’on maigrit. Pas assez : on est souvent fatigué et frileux.
Les glandes surrénales > Le cœur bat plus vite avant un examen ou un match.
Régler le sucre du sang > Le taux de sucre reste presque stable toute la journée.
R Une glande libère l’hormone > Le sang la transporte > Seules les cellules qui la reconnaissent répondent > L’effet freine la glande

@vaisseaux
Les carotides > Sans ce sang, on perd connaissance en quelques secondes.
brachial-artery > Le brassard la comprime, puis la relâche.
hepatic-portal-vein > Un médicament avalé passe par le foie avant d’agir.
Garder la tension > Si la réponse tarde, la tête tourne.
Quand l’artère s’encrasse > Un caillot peut alors boucher l’artère : infarctus ou AVC.
R Le cœur pousse > Les artères distribuent > Les capillaires échangent > Les veines ramènent

@peau
Trois couches > La poussière de la maison contient beaucoup de peau morte.
Quand il fait chaud > Il faut boire pour remplacer l’eau perdue.
Quand il fait froid > Les doigts pâlissent : le corps protège d’abord ses organes.
R La peau sent la chaleur > Le cerveau est prévenu > Les vaisseaux s’ouvrent > On transpire > Le corps se refroidit

@cerveau
precentral-gyrus > Plus un geste est précis, plus sa zone est grande.
postcentral-gyrus > Une lésion à gauche se ressent donc à droite.
L’aire de Broca > Si elle est touchée, la personne comprend mais peine à parler.
Hippocampe > Sans lui, on garde ses vieux souvenirs, mais on n’en crée plus.
Tronc cérébral > Il travaille même quand on dort.
R Les sens informent > Le thalamus trie > Le cortex décide > Le cervelet ajuste > Le muscle bouge

@nerfs-bras
Le plexus brachial > Une racine abîmée affaiblit plusieurs muscles à la fois.
radial-nerve > S’appuyer longtemps sur le bras peut l’endormir.
median-nerve > Comprimé au poignet, il fait fourmiller la nuit : c’est le canal carpien.
R La moelle envoie l’ordre > Les racines se mélangent > Cinq nerfs partent > Chacun commande ses muscles

@nerfs-jambe
cauda-equina > On peut donc faire une ponction plus bas sans toucher la moelle.
sciatic-nerve > La douleur est dans la jambe, mais la cause est dans le dos.
common-fibular-nerve > S’il est comprimé, le pied ne se relève plus.
Marcher sur une punaise > Le réflexe fait gagner un temps précieux.
R Le capteur sent > Le nerf prévient la moelle > La moelle répond > Le muscle bouge > Le cerveau l’apprend ensuite

@oeil
cornea > C’est elle qui dévie le plus la lumière.
iris > En plein soleil, la pupille se ferme pour protéger la rétine.
retina > Sans elle, la lumière entre mais on ne voit rien.
optic-nerve-ii > On voit avec le cerveau autant qu’avec les yeux.
R La lumière entre > Le cristallin fait la mise au point > La rétine la change en signal > Le cerveau construit l’image

@oreille
Le tympan > Plus le son est fort, plus il bouge.
cochlea > Un bruit trop fort détruit ses cellules, et elles ne repoussent pas.
Les canaux semi-circulaires > On sait dans quel sens on tourne, même les yeux fermés.
R L’air vibre > Le tympan bouge > Les osselets transmettent > Le liquide ondule > Le nerf prévient le cerveau

@os-interieur
Le cartilage > Une fois usé, il ne revient presque pas : c’est l’arthrose.
Détruire l’os ancien > L’os sert ainsi de réserve de calcium.
Construire l’os neuf > Bouger garde les os solides.
Après une fracture > Il faut donc immobiliser : un cal qui bouge ne tient pas.
R Des cellules creusent l’os usé > D’autres le remplissent > L’os se renforce là où il travaille

@cellule
Préparer deux copies > Chaque nouvelle cellule aura tous les plans.
Partager à égalité > Une coupure se referme grâce à ces divisions.
Copier un gène > L’original reste à l’abri.
Construire une protéine > Sa forme décide de son rôle.
Longtemps, avec oxygène > C’est pour cela que l’on respire.
R L’ADN garde les plans > L’ARN en emporte une copie > Le ribosome fabrique la protéine > La protéine fait le travail

@defenses
Boucher la brèche > Trop peu de plaquettes, et l’on saigne longtemps.
Solidifier > La croûte protège la peau neuve.
L’alerte > Le gonflement est utile : il amène des défenseurs.
Neutraliser et se souvenir > Voilà pourquoi on n’a en général la varicelle qu’une fois.
R Le microbe entre > Les macrophages donnent l’alerte > Les lymphocytes le reconnaissent > Les anticorps le bloquent > La mémoire reste

@feminin
L’ovulation > Les jours les plus fertiles sont juste avant et pendant l’ovulation.
Attendre un embryon > La chute de l’hormone déclenche les règles.
La rencontre > La nouvelle cellule a 46 chromosomes : la moitié vient de chaque parent.
R L’ovaire prépare un ovocyte > L’utérus prépare sa muqueuse > Fécondation : l’embryon s’installe > Sans fécondation : les règles arrivent

@gout-odorat
La langue > Nez bouché, les aliments semblent presque sans goût.
Odeur, émotion, souvenir > Un parfum peut ramener une scène d’enfance.
R La molécule arrive > Elle touche un capteur > Le nerf prévient le cerveau > Le cerveau nomme le goût ou l’odeur`
export interface LiensCours { donc: Record<string, string>; chaine?: string[] }
export const LIENS: Record<string, LiensCours> = Object.fromEntries(T.trim().split(/\n\n/).map((b) => { const [t, ...l] = b.split('\n'), r: LiensCours = { donc: {} }; for (const x of l) { if (x.startsWith('R ')) { r.chaine = x.slice(2).split(' > '); continue } const i = x.indexOf(' > '); r.donc[x.slice(0, i)] = x.slice(i + 3) } return [t.slice(1), r] }))
