/** Leçons guidées, famille « cancers ». Format décrit dans lire.ts. */
export default `
@cancer
I Un cancer commence par une seule cellule qui n’obéit plus. Elle se divise sans arrêt et finit par former une masse.
# D’abord, un tissu en bonne santé
0 .12 | Chacun son tour | Nos cellules se divisent quand il le faut, puis meurent et sont remplacées. Tout est réglé par l’ADN.
= ADN : longue molécule qui contient le mode d’emploi de la cellule.
# Une cellule se dérègle
.12 .26 | Des fautes de copie | À chaque division, l’ADN est recopié. Il y a quelques fautes, presque toutes corrigées. Tabac, alcool, soleil, virus et âge en ajoutent.
> Une faute ne suffit pas. Il en faut plusieurs, accumulées sur des années.
= Mutation : changement dans le texte de l’ADN.
.26 .42 | Elle n’obéit plus | Les freins sont cassés, l’accélérateur est bloqué. Elle se divise sans arrêt.
> Le plus souvent, les défenses la repèrent et la détruisent.
# La tumeur grandit
.42 .56 | Un amas se forme | Celle qui échappe aux défenses donne des milliers de copies, de plus en plus anormales.
= Tumeur : amas de cellules qui se sont trop multipliées. Elle peut être bénigne ou cancéreuse.
.56 .7 | Elle réclame du sang | Pour grossir, elle envoie des messages. De nouveaux vaisseaux poussent vers elle et la nourrissent.
.7 .86 | Elle voyage | Des cellules se détachent, passent dans le sang ou la lymphe, et s’installent ailleurs.
= Métastase : tumeur née de cellules parties d’un premier cancer.
# Soigner
.86 1 | Attaquer de plusieurs façons | Opérer, brûler par des rayons, bloquer la division, réveiller les défenses. Souvent, on combine.
> Trouvé tôt, un cancer se soigne beaucoup mieux.
+ Environ quatre cancers sur dix pourraient être évités : tabac, alcool, soleil, sédentarité, vaccins contre HPV et l’hépatite B.
S .42 .7 | Une petite tumeur ne se sent pas. Voilà pourquoi le dépistage existe : il cherche avant les signes.
R Des fautes s’accumulent dans l’ADN > La cellule n’obéit plus > Elle échappe aux défenses > Une tumeur se forme > Elle attire des vaisseaux > Elle peut s’étendre ailleurs
Q Une seule mutation suffit-elle ? | Non, il en faut en général plusieurs | Oui | Oui, si l’on est jeune | Elles s’accumulent pendant des années.
Q Qu’est-ce qu’une métastase ? | Un cancer installé loin de son point de départ | Une tumeur bénigne | Une cicatrice | Des cellules ont voyagé par le sang ou la lymphe.
@cancer-colon
I Ce cancer naît presque toujours d’une petite excroissance, le polype. Il met une dizaine d’années à se former : on a le temps de l’éviter.
# D’abord, un côlon en bonne santé
0 .09 c | La fin du tube digestif | Le côlon, ou gros intestin, récupère l’eau des aliments digérés.
.09 .18 m | Une paroi toujours neuve | Ses cellules sont remplacées tous les quelques jours. Cela fait beaucoup de divisions, donc quelques erreurs.
# La lente transformation
.18 .38 m | Un polype | Une petite boule pousse sur la paroi. Elle est bénigne et ne se sent pas. Elle peut saigner un peu, sans que cela se voie.
= Polype : petite excroissance, le plus souvent bénigne.
.38 .56 m | Il change | En cinq à dix ans, de nouvelles erreurs s’ajoutent. Une petite partie des polypes devient un cancer.
.56 .76 m | Il s’enfonce | Il traverse la paroi et atteint des vaisseaux. Des cellules peuvent partir vers les ganglions ou le foie.
> Plus on le trouve tôt, moins il a eu le temps de voyager.
# Le trouver avant
.76 1 c | Un test, à la maison | Tous les deux ans, de 50 à 74 ans, il cherche du sang invisible dans les selles. S’il est positif, une caméra repère les polypes et les retire.
> Un polype enlevé ne deviendra jamais un cancer.
+ Détecté tôt, il guérit dans neuf cas sur dix.
S .56 .76 c | Il ne donne pas de signe au début. Plus tard : du sang, un transit qui change durablement, une fatigue due à une perte de sang lente.
R Les cellules se renouvellent vite > Une erreur crée un polype > D’autres erreurs s’ajoutent > Il devient un cancer > Il s’enfonce et peut s’étendre > Retirer le polype arrête tout
Q Quand faut-il faire le test ? | Quand tout va bien, dès 50 ans | Seulement si l’on a mal | Jamais | Son but est de trouver un polype avant les signes.
Q Que se passe-t-il si l’on retire un polype ? | Il ne pourra plus devenir un cancer | Il se propage | Il repousse aussitôt | C’est ainsi que l’on évite la maladie.
@cancer-poumon
I La fumée du tabac abîme les cellules des bronches, année après année. L’une d’elles finit par devenir cancéreuse.
# D’abord, des bronches en bonne santé
0 .08 c | L’air descend | Il passe par des bronches de plus en plus fines jusqu’au fond des poumons.
.08 .16 m | De petits balais | Des cils microscopiques remontent sans arrêt les poussières vers la gorge.
> Les bronches se nettoient toutes seules.
= Cil : minuscule filament mobile, à la surface d’une cellule.
# La fumée
.16 .36 m | Les balais s’arrêtent | La fumée paralyse les cils. Ses substances toxiques restent collées et abîment l’ADN.
= ADN : longue molécule qui contient le mode d’emploi de la cellule.
.36 .54 m | Des cellules anormales | Pendant des années, les fautes s’additionnent dans l’ADN. Un jour, une cellule n’obéit plus.
> À ce stade, une partie des lésions peut encore disparaître si l’on arrête de fumer.
.54 .7 m | La tumeur | Une cellule échappe au contrôle et forme une masse. Le poumon ne fait pas mal : on ne sent rien.
.7 .86 c | Elle s’étend | Elle gagne les ganglions, puis parfois le cerveau, les os ou le foie.
# Agir à tout âge
.86 1 c | Arrêter, repérer, soigner | Dix ans après l’arrêt, le risque a baissé d’environ moitié. Trouvée petite, une tumeur peut être opérée.
> Pour être aidé : Tabac info service, 3989.
+ Amiante, radon, pollution et tabagisme passif en causent aussi, même sans avoir jamais fumé.
S .54 .86 c | Le poumon n’a presque pas de nerfs de la douleur. Une toux qui change ou du sang dans un crachat doivent être montrés tout de suite.
R La fumée paralyse les cils > Des toxiques abîment l’ADN > Les fautes s’accumulent > Une cellule échappe au contrôle > Une tumeur grandit sans signe > Arrêter de fumer réduit le risque
Q Pourquoi est-il souvent découvert tard ? | Il grandit longtemps sans donner de signe | Il est très rapide à sentir | On ne sait pas le voir | Le poumon ne fait pas mal.
Q Après trente ans de tabac, arrêter sert-il encore ? | Oui, le risque baisse à tout âge | Non | Oui, mais seulement un an | En dix ans, il diminue d’environ moitié.
@cancer-sein
I Le plus souvent, il naît dans un des petits canaux qui transportent le lait. Trouvé tôt, il guérit neuf fois sur dix.
# D’abord, un sein en bonne santé
0 .18 | De petits canaux | Le sein est fait de glandes et de canaux, entourés de graisse. Deux couches de cellules tapissent chaque canal.
= Canal : petit tube qui conduit le lait jusqu’au mamelon.
# Des cellules en trop
.18 .36 | Elles se multiplient | Certaines cellules se divisent un peu trop. C’est fréquent, et le plus souvent sans gravité.
.36 .56 | Le canal se remplit | Des cellules anormales l’occupent, mais elles restent à l’intérieur.
> À ce stade, on en guérit presque toujours.
= In situ : qui est resté à sa place, sans traverser la paroi.
.56 .74 | La paroi est percée | Elles gagnent le tissu voisin, puis parfois les ganglions sous le bras.
> Par ces ganglions, elles peuvent voyager : d’où l’intérêt de le trouver avant.
= Ganglion : petit filtre sur le trajet de la lymphe.
# Le trouver tôt
.74 .84 | Regarder, palper, dépister | Une mammographie tous les deux ans, de 50 à 74 ans. Et montrer toute boule ou tout changement, à tout âge.
.84 1 | Un traitement sur mesure | Chirurgie, rayons, médicaments : le choix dépend du type de tumeur.
+ Récepteurs aux hormones et protéine HER2 orientent le traitement. Environ un cas sur cent touche un homme.
S .56 .74 | Une boule dure, un creux dans la peau ou un mamelon qui rentre : la tumeur tire sur les tissus autour d’elle. La douleur est rare au début.
R Des cellules tapissent un canal > Certaines se multiplient trop > Elles remplissent le canal > Elles percent la paroi > Elles peuvent gagner les ganglions > Trouvé tôt, il guérit très souvent
Q À quel stade guérit-on presque toujours ? | Quand les cellules sont restées dans le canal | Quand les ganglions sont touchés | Jamais | Elles n’ont pas encore traversé la paroi.
Q Faut-il une histoire dans la famille pour être touchée ? | Non, dans la plupart des cas il n’y en a pas | Oui | Oui, des deux côtés | Les formes héréditaires sont une minorité.
@leucemie
I La leucémie est un cancer du sang. Des cellules immatures envahissent l’usine qui fabrique les cellules du sang.
# D’abord, une usine en bonne santé
0 .1 c | Le sang naît dans les os | Au cœur du bassin, des vertèbres et des côtes, la moelle fabrique le sang.
= Moelle osseuse : tissu mou au centre des os, où naissent les cellules du sang. À ne pas confondre avec la moelle épinière.
.1 .2 m | Des milliards chaque jour | Des cellules jeunes mûrissent, puis partent : globules rouges, globules blancs, plaquettes.
= Plaquette : petit fragment du sang qui aide à arrêter les saignements.
# Une cellule se dérègle
.2 .38 m | Elle ne mûrit plus | Des erreurs dans son ADN l’empêchent de grandir. Et elle se divise sans fin.
.38 .56 m | L’usine est envahie | Ces cellules inutiles prennent toute la place, puis passent dans le sang.
.56 .76 c | Tout vient à manquer | Moins de globules rouges : fatigue. Moins de plaquettes : bleus et saignements. Moins de défenses : infections.
> Une seule cause, trois sortes de signes.
+ Les formes aiguës évoluent en quelques semaines, les formes chroniques en années.
# Le traitement
.76 1 m | Vider, puis redémarrer | Chimiothérapie, médicaments ciblés ou greffe éliminent ces cellules. L’usine repart.
> Chez l’enfant, près de neuf leucémies aiguës lymphoïdes sur dix guérissent.
S .56 .76 c | On ne sent pas la maladie dans les os, mais ce qui manque dans le sang. Bleus sans choc, fièvre qui traîne, grande pâleur : il faut une prise de sang.
R La moelle fabrique le sang > Une cellule ne mûrit plus > Elle se multiplie sans fin > Elle envahit la moelle > Le sang manque de tout > Le traitement relance l’usine
Q Pourquoi a-t-on des bleus sans s’être cogné ? | Les plaquettes manquent | La peau est trop fine | On manque de fer | Sans plaquettes, le moindre petit vaisseau continue de saigner.
Q Où est fabriqué le sang ? | Dans la moelle des os | Dans le cœur | Dans le foie | Le cœur le pompe, la moelle osseuse le fabrique.
@melanome
I Le mélanome est un cancer de la peau. Repéré très tôt, il guérit presque toujours : il faut donc apprendre à regarder sa peau.
# D’abord, une peau en bonne santé
0 .16 m | Un parasol naturel | Au fond de l’épiderme, des cellules fabriquent un pigment brun. Il protège des rayons du soleil.
> C’est lui qui fait bronzer.
= Mélanocyte : cellule de la peau qui fabrique le pigment.
= Mélanine : pigment brun qui protège du soleil.
# Trop de soleil
.16 .34 m | L’ADN est abîmé | Chaque coup de soleil y laisse des fautes. Beaucoup sont réparées, mais certaines restent et s’additionnent.
= ADN : longue molécule qui contient le mode d’emploi de la cellule.
.34 .56 m | Elle s’étale en surface | Une cellule à pigment se multiplie sans contrôle. Une tache apparaît et s’élargit.
> C’est le meilleur moment pour agir.
.56 .78 m | Elle descend | La tumeur s’enfonce dans le derme et s’approche des vaisseaux.
> Des cellules peuvent alors partir ailleurs.
+ L’épaisseur, mesurée en millimètres, décide de la suite.
# Regarder, montrer, retirer
.78 1 m | Une tache qui change se montre | Asymétrique, bords irréguliers, plusieurs couleurs, plus de 6 millimètres, qui évolue : c’est la règle ABCDE.
> Fine, on l’enlève et c’est fini, presque toujours.
S .34 .56 c | Elle ne fait pas mal. Le signe le plus parlant : une tache différente de toutes les autres, ou qui change.
R Le soleil abîme l’ADN > Une cellule à pigment se dérègle > La tache s’étale > Elle s’enfonce > Elle peut atteindre les vaisseaux > Retirée tôt, elle guérit presque toujours
Q Quel est le signe le plus important ? | Une tache qui change ou qui ne ressemble pas aux autres | Une tache qui gratte un peu | Une tache présente depuis toujours | L’évolution est le meilleur signal d’alarme.
Q Est-il dangereux d’enlever un grain de beauté suspect ? | Non, c’est le laisser qui l’est | Oui | Oui, l’été | L’analyse permet de savoir, et souvent de guérir.
@tumeur
I Le mot « tumeur » fait peur. Pourtant, il veut seulement dire : une boule de cellules en trop. La plupart sont sans danger. Voici ce qui fait la différence.
# D’abord, un tissu bien rangé
0 .15 | Chacun à sa place | Dans un tissu, les cellules se tiennent côte à côte. Elles se divisent juste assez pour remplacer celles qui meurent.
= Tissu : groupe de cellules semblables qui font le même travail.
.15 .34 | Deux amas apparaissent | À deux endroits, des cellules se divisent trop. Au début, rien ne permet de les distinguer.
= Tumeur : amas de cellules en trop. Le mot ne dit pas si c’est grave.
# À gauche : la tumeur bénigne
.34 .5 | Elle pousse, sans traverser | Elle grossit en boule, souvent dans une coque. Ses cellules ressemblent aux cellules normales.
> Elle repousse ses voisines. Elle reste chez elle : on peut la surveiller ou la retirer en entier.
= Bénin : sans danger de se propager.
+ Exemples : un grain de beauté, un lipome, un fibrome de l’utérus. Bénin ne veut pas toujours dire sans gêne : dans le crâne, même une tumeur bénigne peut appuyer sur le cerveau.
# À droite : le cancer
.5 .68 | Elle passe entre les autres | Ses cellules sont toutes différentes. Elles se glissent entre les voisines et les détruisent.
> Elle n’a pas de bord net : il est plus difficile de tout enlever.
= Malin : se dit d’une tumeur qui envahit. C’est un cancer.
.68 .84 | Elle peut voyager | Des cellules entrent dans un vaisseau et partent dans le corps. La tumeur bénigne ne fait jamais cela.
> C’est ce qui rend un cancer dangereux.
# Comment savoir ?
.84 1 | La biopsie | Ni le toucher ni une image ne suffisent. On prélève un petit morceau et on le regarde au microscope.
= Biopsie : prélèvement d’un petit morceau de tissu pour l’analyser.
S .5 .84 | Au début, une tumeur ne se sent pas. Les signes viennent plus tard, quand elle appuie sur un organe, saigne ou bouche un passage.
R Des cellules se divisent trop > Un amas se forme > Bénin : il reste dans sa coque > Malin : il envahit et peut voyager > La biopsie permet de savoir
Q Quelle est la différence entre une tumeur bénigne et un cancer ? | Le cancer envahit et peut voyager | La taille | La douleur | Une tumeur bénigne peut être grosse et un cancer tout petit. Ce qui compte, c’est le comportement des cellules.
Q Comment être sûr qu’une boule n’est pas un cancer ? | En analysant un petit morceau au microscope | En appuyant dessus | En attendant un an | La biopsie est le seul examen qui montre les cellules elles-mêmes.
@metastases
I Un cancer devient surtout dangereux quand il voyage. Suivez une cellule, de son départ jusqu’à un autre organe. Vous comprendrez ce que veut dire « stade ».
# Le départ
0 .16 c | Une tumeur, une adresse | Ici, une tumeur du côlon. Pour l’instant, elle est restée sur place.
.16 .34 m | Elle perce un vaisseau | Une cellule se détache, traverse la paroi d’un vaisseau et tombe dans le sang.
> D’autres prennent un second chemin : la lymphe, qui mène aux ganglions.
= Lymphe : liquide clair qui circule entre les cellules et revient au sang.
# Un voyage dangereux
.34 .5 m | Presque toutes meurent | Le courant les brise, les globules blancs les tuent. Très peu survivent.
.5 .66 m | Une survivante s’installe | Elle ressort du vaisseau, s’accroche dans un autre organe et se divise de nouveau.
= Métastase : nouvelle tumeur née de cellules venues d’ailleurs.
> Elle garde sa nature : une cellule du côlon installée dans le foie reste une cellule du côlon.
# Les stades
.66 .715 c | Stade local | La tumeur est dans son organe. Un traitement sur place peut suffire.
= Stade : jusqu’où le cancer est allé.
.7 .775 c | Les ganglions voisins | Des cellules se sont arrêtées dans les filtres les plus proches.
= Ganglion : petit filtre sur le trajet de la lymphe.
.77 .86 c | À distance | Le foie reçoit le sang de l’intestin : c’est souvent la première étape du cancer du côlon. Puis le poumon.
> Chaque cancer a ses lieux préférés : la prostate et le sein vont surtout vers les os.
+ Les médecins notent T pour la tumeur, N pour les ganglions, M pour les métastases. T2 N1 M0 veut dire : tumeur moyenne, ganglions touchés, pas de métastase.
# Soigner
.86 1 c | Traiter tout le corps | Un traitement qui passe par le sang atteint les foyers partout, même ceux qu’on ne voit pas.
> Les tumeurs rétrécissent. Certaines disparaissent, d’autres restent sous contrôle pendant des années.
S .74 .86 c | Les signes dépendent de l’endroit atteint : essoufflement dans le poumon, douleur dans l’os, jaunisse dans le foie. Souvent, il n’y en a aucun au début.
R Une cellule quitte la tumeur > Elle passe dans le sang ou la lymphe > La plupart meurent > Une survivante s’installe ailleurs > Une métastase grandit > On traite tout le corps
Q Un cancer du sein a donné une métastase dans un os. De quel cancer s’agit-il ? | D’un cancer du sein | D’un cancer des os | De deux cancers différents | Les cellules viennent du sein : on choisit un traitement du cancer du sein.
Q Que décrit le stade d’un cancer ? | Jusqu’où il s’est étendu | Son âge | La douleur qu’il donne | Limité à l’organe, aux ganglions, ou à distance : le stade guide le traitement.
@depistage-cancer
I Une tumeur peut grandir des années sans rien dire. Le dépistage la cherche pendant ce silence. Et la biopsie apporte la preuve.
# La course contre le temps
0 .18 c | Elle grandit en silence | Regardez la courbe. Pendant longtemps, la tumeur est trop petite pour être vue ou sentie.
.18 .36 c | La bonne fenêtre | Un jour, un examen peut la voir. Les signes, eux, n’arrivent que plus tard.
> Entre les deux, il y a une fenêtre : c’est là qu’il faut chercher.
= Dépistage : examen fait chez une personne qui va bien, pour trouver une maladie avant les signes.
.36 .54 c | Trois dépistages en France | Le sein et le côlon, de 50 à 74 ans. Le col de l’utérus, de 25 à 65 ans.
> Pour ces trois cancers, chercher tôt sauve des vies. Pour d’autres, on n’en a pas la preuve : on ne dépiste donc pas tout.
# Un test anormal
.54 .66 m | Ce n’est pas un diagnostic | L’examen a vu quelque chose. Il faut vérifier. Très souvent, ce n’est pas un cancer.
> Un test anormal inquiète, c’est normal. Il veut seulement dire : regardons de plus près.
.66 .84 m | La biopsie | Une aiguille fine prélève quelques cellules. On les regarde au microscope.
= Biopsie : prélèvement d’un petit morceau de tissu. C’est elle qui donne la réponse.
+ Le laboratoire dit aussi quel est le type exact du cancer et cherche des pièces particulières à sa surface. Le traitement en dépend.
# Pourquoi cela compte
.84 1 c | Deux histoires possibles | Trouvée tôt, la tumeur disparaît plus facilement, avec un traitement plus léger. Trouvée tard, elle a eu le temps de s’étendre.
S .18 .36 c | Un dépistage ne se fait pas parce qu’on a mal. Il se fait quand tout va bien. Un signe qui dure, lui, demande une consultation à tout âge.
R La tumeur grandit en silence > Un examen peut la voir > On vérifie par une biopsie > On la soigne tôt > Le traitement est plus simple et plus efficace
Q Quand faut-il faire un dépistage ? | Quand on se sent bien, à l’âge prévu | Quand on a mal | Quand un proche tombe malade | Son but est de trouver une tumeur avant les signes.
Q Ma mammographie est anormale. Cela veut dire que… | Il faut d’autres examens | J’ai un cancer | L’appareil est en panne | Le plus souvent, la vérification montre que ce n’est pas un cancer.
@traitements-cancer
I On entend « chimio », « rayons », « immunothérapie ». Que font-ils vraiment ? Certains visent un endroit, d’autres voyagent dans tout le corps.
# Agir à un endroit
0 .14 c | Une tumeur à traiter | Celle-ci est dans le poumon. Une équipe regarde sa taille, son type et son étendue, puis propose un plan.
.14 .3 c | Retirer | Le chirurgien enlève la tumeur avec un peu de tissu sain autour.
> Cette marge évite de laisser des cellules au bord.
= Marge : bande de tissu sain retirée autour de la tumeur.
.3 .46 c | Les rayons | Plusieurs faisceaux faibles arrivent de tous les côtés et se croisent sur la tumeur.
> Seul le point de croisement reçoit la dose complète. L’ADN des cellules visées est cassé : elles ne peuvent plus se diviser.
= Radiothérapie : traitement par des rayons très précis. On ne sent rien pendant la séance.
# Agir dans tout le corps
.46 .64 m | La chimiothérapie | Le médicament passe par le sang et va partout. Il bloque les cellules qui se divisent vite.
> Les cellules des cheveux, de la bouche et du sang se divisent vite aussi : d’où la chute des cheveux et la fatigue. Elles repoussent ensuite.
= Chimiothérapie : médicaments qui bloquent la division des cellules.
.64 .82 m | Le traitement ciblé | Certaines tumeurs ont une pièce bien à elles. Le médicament se fixe dessus, comme une clé dans une serrure.
> Il épargne mieux le reste, mais ne marche que si la pièce est là. Un test le vérifie avant.
.82 1 m | L’immunothérapie | Pour se protéger, la tumeur met un frein aux globules blancs. Le traitement retire ce frein.
> Les défenses la voient à nouveau et l’attaquent.
= Immunothérapie : traitement qui aide nos défenses à attaquer le cancer.
+ Une cinquième famille existe, l’hormonothérapie. Certains cancers du sein et de la prostate ont besoin d’hormones pour grandir : on les en prive.
S .46 .62 m | La fatigue et la perte de cheveux ne viennent pas du cancer, mais des cellules saines touchées par la chimiothérapie. C’est aussi pour cela que les défenses baissent et qu’une fièvre est une urgence.
R Une équipe étudie la tumeur > Chirurgie et rayons agissent sur place > Chimiothérapie et ciblé passent par le sang > L’immunothérapie réveille les défenses > On combine selon la personne
Q Pourquoi certaines chimiothérapies font-elles tomber les cheveux ? | Les cellules des cheveux se divisent vite | Les cheveux sont malades | Le stress | Le médicament bloque toutes les divisions rapides. Les cheveux repoussent après le traitement.
Q Que faire avec 38,5 °C de fièvre pendant une chimiothérapie ? | Appeler tout de suite le service ou le 15 | Attendre deux jours | Prendre un bain froid | Les défenses sont basses : une infection peut s’aggraver en quelques heures.
@cancer-prostate
I C’est le cancer le plus fréquent chez l’homme, mais aussi l’un des plus lents. Tout l’enjeu : distinguer celui qu’on surveille de celui qu’il faut soigner.
# D’abord, à quoi sert la prostate
0 .16 c | Sous la vessie | La prostate a la taille d’une châtaigne. Elle fabrique une partie du liquide du sperme. Le canal de l’urine passe au milieu.
= Prostate : petite glande de l’homme, située sous la vessie.
0 .16 m | Des glandes bien rondes | Elle est faite de dizaines de petites glandes. Une couche régulière de cellules les tapisse.
# Des cellules se dérèglent
.16 .5 m | Le désordre s’installe | Avec l’âge, des fautes s’accumulent dans l’ADN. Des cellules remplissent les glandes, qui perdent leur forme.
> C’est ce désordre que l’on mesure au microscope : plus il est grand, plus le cancer est agressif.
.32 .5 c | Loin du canal de l’urine | La tumeur pousse le plus souvent à l’arrière de la prostate. Elle n’appuie pas sur le canal.
> On ne sent rien. Mal uriner vient bien plus souvent d’un grossissement bénin, appelé adénome.
= Adénome : grossissement bénin d’une glande.
.5 .68 c | Les formes agressives | Une minorité sort de la prostate. Ses cellules gagnent les ganglions et surtout les os.
# Vérifier avant d’agir
.68 .85 c | PSA, IRM, biopsie | Le PSA est une substance de la prostate mesurée dans le sang. S’il monte, une IRM regarde, puis une biopsie confirme.
> Le PSA monte aussi avec une infection ou un adénome. Il alerte, il ne prouve rien.
= PSA : protéine fabriquée par la prostate, dosée dans le sang.
+ Il n’y a pas de dépistage organisé, car on trouverait beaucoup de tumeurs qui n’auraient jamais gêné. Les traiter pour rien peut causer des fuites d’urine ou des troubles de l’érection. On en discute donc avec un médecin.
# Surveiller ou soigner
.85 1 c | Deux chemins | Petite et lente : des contrôles réguliers suffisent. Agressive : on opère, on utilise des rayons, ou l’on supprime les hormones qui la nourrissent.
S .34 .5 c | Pas de signe au début, car la tumeur est loin du canal de l’urine. Les douleurs dans les os n’apparaissent que si le cancer s’est étendu.
R L’âge accumule des fautes > Des glandes perdent leur forme > Une tumeur grandit loin du canal > On mesure son agressivité > On la surveille ou on la soigne
Q Pourquoi ce cancer ne gêne-t-il pas pour uriner au début ? | Il pousse à l’arrière, loin du canal | Il est trop mou | La vessie s’adapte | Le canal de l’urine passe au centre. La tumeur naît presque toujours en périphérie.
Q Une petite tumeur peu agressive a été trouvée. Que peut-on proposer ? | Une surveillance régulière | Une opération immédiate dans tous les cas | Rien, sans contrôle | La surveillance active évite les effets d’un traitement inutile, sans perdre de chance si la tumeur change.
@cancer-col
I C’est l’un des rares cancers dont on connaît la cause : un virus. On a donc deux moyens de l’éviter, un vaccin et un dépistage.
# D’abord, le col en bonne santé
0 .16 c | La porte de l’utérus | Le col est la partie basse de l’utérus, au fond du vagin.
= Col de l’utérus : entrée étroite de l’utérus.
0 .16 m | Des couches de cellules | Elles naissent en bas, montent, s’aplatissent, puis tombent. Une fine membrane les sépare du reste.
= Membrane : frontière très mince sur laquelle reposent les cellules.
# Le virus
.16 .3 m | Il arrive par contact | Le papillomavirus se transmet lors des rapports sexuels. Il entre par une petite faille et atteint les cellules du bas.
> Presque tout le monde le rencontre un jour. Ce n’est ni rare, ni honteux.
= Papillomavirus (HPV) : famille de virus de la peau et des muqueuses.
.3 .44 m | Le plus souvent, il part | Les défenses l’éliminent en un à deux ans, neuf fois sur dix.
# Quand il reste
.44 .6 m | Les cellules changent | Le virus casse les freins de la division. Les cellules anormales montent, couche après couche.
> Ce n’est pas encore un cancer : elles n’ont pas franchi la membrane. À ce stade, tout se soigne.
.6 .74 m | La membrane cède | Dix à quinze ans plus tard, des cellules la traversent. Elles peuvent alors atteindre un vaisseau.
+ Le HPV fabrique deux protéines, E6 et E7. Elles neutralisent p53 et Rb, deux gardiens qui arrêtent normalement une cellule abîmée.
# L’éviter
.74 .88 c | Vaccin et dépistage | Le vaccin, dès 11 ans, bloque le virus avant l’entrée. Le dépistage, de 25 à 65 ans, trouve les cellules anormales à temps.
> Les deux se complètent : même vaccinée, on fait le dépistage.
.88 1 m | Retirer la lésion | Une petite zone du col est enlevée. La surface se répare en quelques semaines.
S .46 .74 c | Des cellules anormales ne se sentent pas. Le saignement, surtout après un rapport, vient d’une tumeur fragile à la surface du col.
R Un HPV entre dans le col > Les défenses l’éliminent, sauf parfois > Les cellules deviennent anormales > Des années plus tard, elles percent la membrane > Vaccin et dépistage coupent ce chemin
Q Quelle est la cause de presque tous les cancers du col ? | Un virus, le papillomavirus | Un choc | La pilule | Un HPV à haut risque qui reste des années dérègle les cellules du col.
Q Je suis vaccinée. Dois-je faire le dépistage ? | Oui, de 25 à 65 ans | Non, jamais | Seulement si j’ai mal | Le vaccin protège contre les HPV les plus dangereux, mais pas contre tous.
@cancer-endometre
I Il touche l’intérieur de l’utérus, surtout après la ménopause. Il a un avantage : il prévient tôt. Encore faut-il écouter le signal.
# D’abord, une muqueuse qui se renouvelle
0 .16 c | Chaque mois | L’intérieur de l’utérus s’épaissit pour accueillir un bébé. Sans grossesse, il s’élimine : ce sont les règles.
= Endomètre : muqueuse qui tapisse l’intérieur de l’utérus.
0 .16 m | De petites glandes | Cette muqueuse contient des glandes rondes, bien alignées.
# Le déséquilibre
.16 .32 c | Trop d’œstrogène | L’œstrogène fait pousser la muqueuse. La progestérone la calme. Si l’œstrogène agit seul, elle s’épaissit sans arrêt.
> La graisse du corps fabrique de l’œstrogène : voilà pourquoi le surpoids augmente le risque.
= Œstrogène : hormone qui fait grandir la muqueuse de l’utérus.
.32 .5 m | Des glandes en désordre | À force de se diviser, des cellules accumulent des fautes. Les glandes se déforment et se remplissent.
.5 .68 c | Elle s’enfonce | La tumeur entre dans le muscle de l’utérus. Plus tard, elle peut gagner les ganglions.
# Le signal
.68 .85 c | Un saignement | La tumeur est fragile et saigne. Après la ménopause, il n’y a plus de règles : ce sang n’est donc jamais normal.
> Une échographie et un petit prélèvement donnent la réponse. Souvent, la cause est bénigne, mais il faut vérifier.
= Ménopause : arrêt définitif des règles, vers 50 ans.
+ Environ un cancer de l’endomètre sur trente est lié au syndrome de Lynch, qui expose aussi au cancer du côlon. Un test sur la tumeur permet de le repérer et de protéger la famille.
# Soigner
.85 1 c | Retirer l’utérus | L’opération suffit souvent quand la tumeur est limitée. Des rayons sont ajoutés si le risque de retour est plus grand.
S .66 .85 c | Le sang vient de la surface fragile de la tumeur. La douleur n’arrive que tard : ne l’attendez pas pour consulter.
R L’œstrogène agit seul > La muqueuse pousse trop > Des cellules se dérèglent > La tumeur saigne > On la trouve tôt et on opère
Q Un saignement survient trois ans après la ménopause. Que faire ? | Consulter, même s’il est léger | Attendre le suivant | Penser au retour des règles | Après la ménopause, un saignement doit toujours être exploré.
Q Pourquoi le surpoids augmente-t-il le risque ? | La graisse fabrique de l’œstrogène | Il appuie sur l’utérus | Il abîme les os | Cet œstrogène fait pousser la muqueuse de l’utérus sans frein.
@cancer-ovaire
I On l’appelle parfois « silencieux ». Il ne l’est pas tout à fait : il donne des signes, mais si banals qu’on les laisse passer.
# D’abord, deux petits ovaires
0 .16 c | De la taille d’une amande | Les ovaires libèrent un ovocyte par mois et fabriquent des hormones. Les trompes les relient à l’utérus.
= Ovaire : organe qui contient les ovocytes, les cellules reproductrices de la femme.
# Le départ
.16 .32 m | Une cellule dérape | Le plus souvent, tout commence au bout de la trompe. Les cellules se posent ensuite sur l’ovaire.
.32 .5 c | De la place pour grandir | Le ventre est souple. La tumeur peut grossir sans appuyer sur rien.
> On ne sent rien, ou presque : voilà pourquoi il est souvent trouvé tard.
.5 .68 c | Des graines dans le ventre | Des cellules se détachent et se posent sur la fine peau qui tapisse le ventre. Elles font couler du liquide.
> Le ventre gonfle et ne dégonfle plus.
= Péritoine : fine peau qui tapisse l’intérieur du ventre.
# Écouter les signes
.68 .85 c | Banals, mais qui durent | Ventre gonflé, faim vite coupée, envie d’uriner. Si cela revient presque chaque jour depuis trois semaines, demandez une échographie.
> Le plus souvent, la cause est bénigne. C’est la durée qui compte.
+ Une femme sur sept environ, parmi celles qui ont ce cancer, porte une mutation BRCA. Ses proches peuvent être testés et protégés.
# Soigner
.85 1 c | Opérer, puis traiter | Une équipe spécialisée retire tout ce qui est visible. La chimiothérapie agit sur ce qui reste.
S .5 .68 c | Le ventre gonfle à cause du liquide. L’envie d’uriner vient de la pression sur la vessie. La faim vite coupée vient de la pression sur l’estomac.
R Une cellule se dérègle au bout de la trompe > La tumeur grandit sans gêner > Des cellules se posent dans le ventre > Du liquide s’accumule, le ventre gonfle > Chirurgie et chimiothérapie
Q Pourquoi est-il souvent découvert tard ? | Il a de la place pour grandir sans gêner | Il est invisible à l’échographie | Il ne touche que les jeunes | Les signes n’apparaissent que lorsque la tumeur ou le liquide prend beaucoup de place.
Q Quel signe doit faire consulter ? | Un ventre gonflé presque chaque jour depuis trois semaines | Un ventre gonflé après un gros repas | Un hoquet | Un signe banal devient important quand il dure et se répète.
@cancer-pancreas
I Le pancréas est caché tout au fond du ventre. Une tumeur peut y grandir sans bruit. Un signe, pourtant, se voit dans le miroir : la peau jaune.
# D’abord, une glande cachée
0 .16 c | Derrière l’estomac | Le pancréas fabrique des sucs qui digèrent, et l’insuline qui règle le sucre. Le canal de la bile passe tout près.
= Pancréas : glande allongée, au fond du ventre, derrière l’estomac.
0 .16 m | Le canal de la bile | La bile, jaune-vert, descend du foie vers l’intestin. Elle emporte des déchets.
= Bile : liquide fabriqué par le foie, qui aide à digérer les graisses.
# La tumeur
.16 .32 c | Des fautes pendant des années | Dans les petits canaux du pancréas, des cellules se dérèglent peu à peu.
.32 .5 c | Trop profonde pour être sentie | Elle grandit derrière l’estomac. Au toucher, on ne trouve rien.
> C’est la raison d’une découverte souvent tardive.
# Le signe visible
.5 .68 m | Le canal est serré | La tumeur entoure le canal de la bile et l’écrase. La bile ne passe plus.
> Elle repasse dans le sang : peau et yeux jaunes, urines foncées, selles pâles.
.68 .84 c | Trois signes à ne pas attendre | Une jaunisse sans douleur. Un amaigrissement inexpliqué. Une douleur du ventre qui va dans le dos.
> Un scanner est alors nécessaire dans les jours qui viennent.
+ Un diabète qui apparaît après 50 ans chez une personne qui maigrit peut être le premier signe : la tumeur gêne la fabrication de l’insuline.
# Rouvrir et traiter
.84 1 m | Un petit tube | Posé par l’intérieur, il rouvre le canal. La jaunisse disparaît en quelques jours.
> On peut ensuite opérer, si la tumeur ne touche pas les gros vaisseaux, ou donner une chimiothérapie.
S .52 .68 c | La couleur jaune et les démangeaisons viennent de la bile passée dans le sang. Les selles sont pâles, car la bile ne les colore plus. La douleur dans le dos vient des nerfs, tout proches du pancréas.
R Des cellules se dérèglent dans le pancréas > La tumeur grandit en profondeur > Elle serre le canal de la bile > La bile passe dans le sang, la peau jaunit > Un tube rouvre le canal, puis on traite
Q Pourquoi la peau peut-elle devenir jaune ? | Le canal de la bile est écrasé | Le foie est infecté | Le sang manque de fer | La bile ne peut plus descendre dans l’intestin et passe dans le sang.
Q Pourquoi ce cancer est-il souvent trouvé tard ? | Le pancréas est profond et la tumeur ne se sent pas | Il est très rare | Les médecins ne le cherchent jamais | Derrière l’estomac, il peut grandir longtemps sans signe.
@cancer-vessie
I La vessie garde l’urine pendant des heures. Tout ce que nous fumons ou respirons de toxique finit par y passer. Elle prévient par un signe visible.
# D’abord, une vessie en bonne santé
0 .16 c | Un réservoir souple | L’urine descend des reins par deux tuyaux, puis attend dans la vessie.
= Vessie : poche musclée qui garde l’urine.
0 .16 m | Un revêtement étanche | Quelques couches de cellules protègent la paroi. En dessous : du tissu de soutien, puis le muscle.
# Des toxiques dans l’urine
.16 .32 m | Ils restent des heures | Les toxiques du tabac passent des poumons au sang, puis des reins à l’urine. Ils baignent la paroi.
> L’ADN des cellules de surface s’abîme peu à peu.
.32 .5 m | Une petite touffe | Une tumeur pousse vers l’intérieur, comme une minuscule algue. Ses vaisseaux sont fragiles.
> Ils cassent : du sang colore l’urine, sans douleur.
.5 .68 m | Le muscle est atteint | Sans traitement, elle peut s’enfoncer. Une fois dans le muscle, elle peut voyager.
> C’est la frontière qui change tout : en surface, on garde la vessie. Dans le muscle, le traitement est lourd.
# Regarder et retirer
.68 .84 c | Une caméra très fine | Elle passe par le canal de l’urine. Le médecin voit la tumeur et prépare son retrait.
= Cystoscopie : examen de l’intérieur de la vessie avec une petite caméra.
.84 1 m | Retirer et surveiller | On la retire par le même chemin, sans ouvrir le ventre. Comme elle revient souvent, on contrôle régulièrement.
+ Le BCG, vaccin contre la tuberculose, peut être versé dans la vessie. Il attire les globules blancs, qui détruisent les cellules cancéreuses restantes.
S .34 .5 c | Le sang vient des vaisseaux fragiles de la tumeur. Il apparaît par moments, puis s’arrête : cela ne veut pas dire que tout va bien.
R Des toxiques passent dans l’urine > Ils abîment la surface de la vessie > Une petite tumeur pousse et saigne > Elle peut gagner le muscle > On la retire et on surveille
Q J’ai vu du sang dans mes urines une seule fois. Que faire ? | Consulter | Attendre que cela revienne | Boire plus et oublier | Une tumeur saigne par moments. Un seul épisode suffit pour vérifier.
Q Pourquoi le tabac touche-t-il la vessie ? | Ses toxiques sont éliminés dans l’urine | La fumée descend dans le ventre | Il fait uriner moins | Filtrés par les reins, ils restent des heures au contact de la paroi.
@cancer-rein
I Il ne fait presque pas parler de lui. Souvent, on cherche un calcul ou un problème de foie, et l’échographie montre une boule dans un rein.
# D’abord, deux filtres dans le dos
0 .16 c | Le grand nettoyage | Les reins filtrent tout le sang plusieurs dizaines de fois par jour. Ils gardent l’utile et envoient les déchets dans l’urine.
= Rein : organe qui filtre le sang et fabrique l’urine.
# La tumeur
.16 .32 m | Une cellule dérape | Dans un petit tube du rein, une cellule accumule des fautes et se divise sans arrêt.
.32 .5 m | Elle appelle des vaisseaux | Elle envoie un message : « j’ai besoin d’oxygène ». Des dizaines de vaisseaux poussent vers elle.
> C’est son point fort pour grandir, et son point faible : au scanner, elle s’allume. Et des médicaments coupent ces vaisseaux.
+ Un gène nommé VHL sert normalement à arrêter ce message. Dans la plupart de ces tumeurs, il est cassé : la cellule croit toujours manquer d’oxygène.
.5 .68 c | Elle peut s’étendre | Elle entre dans la grosse veine du rein. De là, elle peut gagner les poumons ou les os.
# Trouvé par hasard
.68 .85 c | Une boule sur l’image | Plus d’une fois sur deux, on la découvre en cherchant autre chose. Un scanner dit si elle est suspecte.
> Beaucoup de boules du rein sont de simples poches d’eau, sans danger : des kystes.
= Kyste : poche remplie de liquide, le plus souvent bénigne.
# Garder le rein
.85 1 c | Retirer juste ce qu’il faut | Quand elle est petite, on enlève seulement la tumeur. Le reste du rein continue à filtrer.
S .5 .68 c | Le rein est profond et entouré de graisse : une petite tumeur n’appuie sur rien. Le sang dans les urines apparaît quand elle atteint les conduits de l’urine.
R Une cellule du rein se dérègle > Elle réclame de l’oxygène > Des vaisseaux poussent et la nourrissent > Une image la montre, souvent par hasard > On la retire en gardant le rein
Q Comment découvre-t-on le plus souvent ce cancer ? | Par hasard, sur une image | Par une forte fièvre | Avec un test d’urine obligatoire | Il ne donne pas de signe au début. Les échographies faites pour autre chose le révèlent.
Q Pourquoi la tumeur se voit-elle bien au scanner ? | Elle est pleine de vaisseaux | Elle est très dure | Elle contient de l’air | Le produit de contraste passe dans le sang et la fait ressortir.
@cancer-foie
I Le foie sait se réparer. Mais si on l’abîme sans arrêt, il finit par faire des cicatrices, puis des erreurs. C’est là que naît ce cancer.
# D’abord, un foie qui se répare
0 .16 c | Un organe solide | Il nettoie le sang et fabrique la bile. Quand on le blesse, il remplace ses cellules.
= Foie : gros organe situé sous les côtes, à droite.
# Une agression qui dure
.16 .34 m | Des cicatrices | L’alcool, un virus ou trop de graisse enflamment le foie pendant des années. À chaque réparation, il reste une petite cicatrice.
> Les cicatrices finissent par découper tout le foie : c’est la cirrhose.
= Cirrhose : foie rempli de cicatrices, qui travaille mal.
.34 .52 m | Une cellule dérape | Pour réparer, les cellules se divisent sans cesse. Chaque division peut ajouter une faute.
> Un jour, l’une d’elles échappe au contrôle.
.52 .68 c | La tumeur grandit | Elle attire des artères et peut entrer dans les veines du foie. Le foie ne fait pas mal : on ne sent rien.
# La chercher
.68 .84 c | Tous les six mois | Avec une cirrhose, on ne guette pas les signes. On fait une échographie deux fois par an.
> Trouvée petite, la tumeur peut guérir.
# Traiter la tumeur et le foie
.84 1 c | Plusieurs solutions | La retirer, la brûler avec une aiguille, ou remplacer le foie par une greffe. Et arrêter ce qui l’abîme.
> La greffe soigne deux maladies d’un coup : le cancer et la cirrhose.
+ On peut donner une partie de son foie : ce qui reste regrandit en quelques semaines. Mais un foie cicatriciel a perdu cette capacité.
S .54 .68 c | Au début, il n’y a pas de signe. Plus tard, la jaunisse et le ventre gonflé viennent surtout de la cirrhose : le foie ne travaille plus assez.
R Le foie est agressé pendant des années > Il se répare et fait des cicatrices > Une cellule accumule des fautes > La tumeur grandit sans signe > Une échographie régulière la trouve à temps
Q Pourquoi un foie cirrhotique est-il à risque ? | Ses cellules se divisent sans cesse pour réparer | Il est trop petit | Il manque d’eau | Plus de divisions, plus de fautes dans l’ADN.
Q Quel examen fait-on tous les six mois en cas de cirrhose ? | Une échographie du foie | Une radio des poumons | Une opération | Elle cherche une tumeur quand elle est encore petite et soignable.
@cancer-estomac
I Longtemps, on a accusé le stress ou les plats épicés. Le vrai responsable est minuscule : une bactérie qui vit dans l’estomac.
# D’abord, un estomac qui se protège
0 .16 c | Une poche pleine d’acide | L’estomac reçoit le repas et le mélange à un acide puissant.
0 .16 m | Un mucus épais | Cet acide pourrait digérer l’estomac lui-même. Une couche collante protège la paroi.
= Mucus : liquide épais et collant qui protège une surface.
# La bactérie
.16 .34 m | Elle vit dans le mucus | Helicobacter pylori se cache dans cette couche, à l’abri de l’acide. Elle irrite la paroi.
> Les défenses arrivent, sans réussir à l’éliminer. L’inflammation peut durer toute la vie, le plus souvent sans signe.
= Helicobacter pylori : bactérie en spirale, capable de vivre dans l’estomac.
.34 .52 m | La paroi change | Après des dizaines d’années, elle s’amincit. Des cellules se transforment et deviennent anormales.
> Cela n’arrive qu’à une petite partie des personnes infectées.
# La tumeur
.52 .68 m | Elle s’enfonce | Elle traverse la paroi couche après couche. Elle saigne un peu, chaque jour.
> Le fer se perd avec le sang : on devient fatigué et pâle.
.52 .68 c | Vers les ganglions et le foie | Des cellules peuvent partir par la lymphe et par le sang.
# Trouver et soigner
.68 .85 c | Une caméra par la bouche | Le médecin voit la paroi et prélève de petits morceaux. Il cherche aussi la bactérie.
= Gastroscopie : examen de l’estomac avec une petite caméra.
+ Quand une personne est atteinte, on propose à ses parents, frères, sœurs et enfants de chercher la bactérie. La supprimer tôt diminue leur risque.
.85 1 c | Opérer | On retire une partie de l’estomac, parfois tout. On peut vivre sans : on mange moins à la fois, plus souvent.
S .54 .68 c | La fatigue vient du sang perdu goutte à goutte. L’estomac vite plein vient de la paroi, devenue raide. Ces signes sont vagues : c’est leur durée qui doit alerter.
R Une bactérie s’installe dans le mucus > Elle irrite la paroi pendant des années > Des cellules changent > Une tumeur s’enfonce et saigne > Éliminer la bactérie coupe le chemin
Q Quelle est la cause principale de ce cancer ? | Une bactérie | Le stress | Les plats épicés | Helicobacter pylori entretient une inflammation pendant des dizaines d’années.
Q J’ai cette bactérie. Vais-je avoir un cancer ? | Très probablement non, mais on la soigne | Oui | Seulement si j’ai mal | Moins de trois personnes infectées sur cent seront touchées, et le traitement diminue ce risque.
@cancer-gorge
I La gorge est un carrefour : l’air, les aliments et la voix y passent. Le tabac et l’alcool aussi. Retenez une règle simple : un signe, un côté, trois semaines.
# D’abord, un carrefour
0 .16 c | Trois rôles à la fois | Respirer, avaler, parler. Le larynx, en bas, contient les cordes vocales.
= Larynx : organe de la voix, à l’entrée de la trachée.
0 .16 m | Une surface en couches | Des couches de cellules protègent la gorge. Elles s’usent et se remplacent sans arrêt.
# Ce qui l’abîme
.16 .34 m | Tabac, alcool, virus | L’alcool ouvre la porte aux toxiques du tabac. Ensemble, ils sont bien plus dangereux que séparés.
> Un papillomavirus peut aussi s’installer dans l’amygdale, même chez une personne qui n’a jamais fumé.
.34 .52 m | Des couches anormales | Les cellules du bas se multiplient et montent. En surface : une tache blanche ou rouge, une petite plaie.
> Cela ne fait souvent pas mal. On n’y prête donc pas attention.
# La tumeur
.52 .68 m | Elle s’enfonce | Elle passe la membrane et atteint des vaisseaux.
.52 .68 c | Une boule dans le cou | Ses cellules s’arrêtent dans un ganglion, qui gonfle. C’est parfois le premier signe.
= Ganglion : petit filtre où passent les liquides du corps, rempli de cellules de défense.
# La règle des trois semaines
.68 .85 c | Un signe, un côté | Voix enrouée, plaie, douleur en avalant, boule, oreille douloureuse. Si cela dure trois semaines, montrez-le.
> Un mal de gorge banal touche les deux côtés et passe en une semaine.
+ L’oreille fait mal alors qu’elle va bien : le même nerf dessert la gorge et l’oreille. Le cerveau se trompe d’adresse.
# Soigner
.85 1 c | Traiter, puis réapprendre | Chirurgie, rayons, chimiothérapie. Des orthophonistes aident ensuite à parler et à avaler.
S .54 .68 c | La voix change si la tumeur gêne les cordes vocales. Avaler fait mal si elle est plus haut. La boule du cou est un ganglion atteint.
R Tabac, alcool ou virus abîment les cellules > Une plaie apparaît sans douleur > La tumeur s’enfonce > Un ganglion du cou gonfle > Consulter à trois semaines change tout
Q Quelle est la règle à retenir ? | Un signe d’un seul côté qui dure trois semaines | Une forte fièvre | Une toux d’une journée | Un rhume ou une angine passent bien plus vite et touchent les deux côtés.
Q Pourquoi tabac et alcool ensemble sont-ils si dangereux ? | L’alcool aide les toxiques à entrer dans les cellules | Ils font tousser | Ils donnent soif | Leurs effets se multiplient au lieu de s’ajouter.
@cancer-thyroide
I On vous a trouvé un « nodule » dans le cou ? Près d’un adulte sur deux en a un. Dix-neuf fois sur vingt, c’est bénin.
# D’abord, à quoi sert la thyroïde
0 .16 c | Un petit papillon | Elle est posée devant la trachée, à la base du cou. Elle règle la vitesse du corps : chaleur, cœur, énergie.
= Thyroïde : glande du cou qui fabrique des hormones à partir de l’iode.
0 .16 m | Des petites poches | Elle est faite de poches rondes. Leurs cellules y gardent l’hormone en réserve.
= Hormone : messager qui voyage dans le sang.
# Une boule apparaît
.16 .34 c | Un nodule | C’est un petit amas. Avec l’âge, il devient très courant, surtout chez les femmes.
> Environ un sur vingt est un cancer. Les autres sont sans danger.
= Nodule : petite boule dans un organe.
.34 .52 m | Quand c’est un cancer | Les poches se déforment, les cellules se multiplient. Cela prend le plus souvent des années.
.52 .68 c | Les ganglions du cou | Quelques cellules peuvent s’y arrêter. Même alors, on guérit le plus souvent.
# Savoir
.68 .84 c | Échographie, puis aiguille | L’image classe le nodule. S’il paraît suspect, une aiguille très fine prélève des cellules, en quelques minutes.
> La plupart des nodules n’ont besoin de rien d’autre qu’un contrôle.
# Soigner
.84 1 c | Retirer, puis remplacer | On enlève la moitié ou toute la glande. Sans thyroïde, un comprimé chaque matin remplace l’hormone.
+ Seules les cellules de la thyroïde absorbent l’iode. On peut donc donner un iode radioactif : il va droit sur les cellules restantes, partout dans le corps, et les détruit.
S .36 .68 c | Un nodule ne se sent presque jamais. S’il est gros, on voit une boule qui monte quand on avale. Une voix qui change signifie que le nerf voisin est gêné : il faut le montrer vite.
R Un nodule apparaît, souvent bénin > Une échographie le classe > S’il est suspect, on prélève des cellules > Si c’est un cancer, on retire la glande > Un comprimé remplace l’hormone
Q J’ai un nodule de la thyroïde. Est-ce un cancer ? | Le plus souvent, non | Oui | Oui, s’il fait plus d’un millimètre | Environ dix-neuf nodules sur vingt sont bénins.
Q Comment vit-on sans thyroïde ? | Avec un comprimé d’hormone par jour | On ne peut pas | Avec une piqûre par mois | Le comprimé remplace exactement l’hormone qui manque.
@cancer-peau
I Un petit bouton sur le nez qui ne part pas, une croûte qui revient. Ce sont les cancers les plus fréquents, et parmi les plus faciles à soigner.
# D’abord, une peau qui se renouvelle
0 .16 m | De bas en haut | Les cellules naissent au fond, montent, puis tombent. Tout est remplacé en un mois environ.
= Épiderme : couche du dessus de la peau.
0 .16 c | Les zones au soleil | Visage, oreilles, crâne, mains : ce sont elles qui reçoivent le plus de lumière dans une vie.
# Le soleil s’accumule
.16 .33 m | Des fautes dans l’ADN | Les ultraviolets cassent l’ADN des cellules du bas. Presque tout est réparé, mais pas tout.
> La peau garde le compte de chaque coup de soleil. Les cancers viennent trente ou quarante ans après.
= Ultraviolets : rayons invisibles du soleil, qui bronzent et brûlent.
.33 .52 c | Deux aspects | À gauche de l’écran, une croûte rugueuse qui saigne et revient. Au nez, une petite perle rosée et brillante.
= Carcinome : cancer né dans un tissu qui recouvre, comme la peau.
# Elle creuse
.52 .7 m | Sous la surface | La tumeur traverse la membrane et s’enfonce. La perle, dite basocellulaire, reste sur place. La croûte, dite épidermoïde, peut voyager.
> Même sans voyager, elle abîme : au bord de l’œil ou du nez, mieux vaut agir tôt.
# Repérer et retirer
.7 .85 c | La règle d’un mois | Un bouton ou une égratignure guérit en deux semaines. Ce qui dure plus d’un mois se montre.
.85 1 m | Un petit geste | Sous anesthésie locale, le médecin retire la lésion et un peu de peau autour. Elle est analysée.
> C’est presque toujours suffisant.
+ Le mélanome naît d’autres cellules, celles qui fabriquent le pigment. Il est plus rare et plus dangereux : il a sa propre leçon.
S .4 .7 c | La croûte revient car la tumeur, fragile, saigne au moindre frottement. Cela ne fait pas mal : c’est la durée qui doit alerter.
R Les ultraviolets abîment l’ADN > Les fautes s’accumulent pendant des dizaines d’années > Une perle ou une croûte apparaît > Elle s’enfonce lentement > On la retire en un petit geste
Q Une petite plaie du nez n’a pas guéri après cinq semaines. Que faire ? | La montrer à un médecin | Mettre un pansement et attendre | Gratter la croûte | Au-delà d’un mois, une plaie de la peau doit être examinée.
Q Pourquoi ces cancers touchent-ils surtout le visage ? | Il reçoit le plus de soleil | La peau y est sale | On le touche souvent | Les ultraviolets s’additionnent toute la vie sur les zones découvertes.
@tumeur-cerveau
I Le crâne ne peut pas s’agrandir. Quand quelque chose pousse dedans, le cerveau se retrouve à l’étroit. Tout vient de là.
# D’abord, une boîte fermée
0 .16 c | Presque pas de place en plus | Le cerveau remplit le crâne. Trois enveloppes et un liquide l’entourent.
= Méninges : enveloppes du cerveau.
# Deux familles à connaître
.16 .34 c | À la surface : le méningiome | Il naît des enveloppes. Il est presque toujours bénin et très lent.
> Il pousse le cerveau, sans y entrer. On peut souvent le retirer en entier.
= Méningiome : tumeur née des enveloppes du cerveau.
.34 .52 c | À l’intérieur : le gliome | Il naît des cellules de soutien, celles qui nourrissent et protègent les neurones.
= Gliome : tumeur née des cellules de soutien du cerveau.
.34 .52 m | Il se glisse partout | Ses cellules avancent entre les cellules saines. Il n’y a pas de bord net.
> Impossible de tout retirer sans toucher des zones utiles : c’est ce qui le rend difficile à soigner.
# La pression monte
.52 .7 c | Des signes selon l’endroit | Autour, le cerveau gonfle. La pression donne des maux de tête au réveil et des vomissements.
> Et chaque zone a son métier : si celle du mouvement est touchée, un bras faiblit. Si c’est celle de la parole, on cherche ses mots.
# Voir et soigner
.7 .84 c | L’IRM | Elle montre la tumeur et les zones à épargner.
.84 1 c | Surveiller, opérer, irradier | Un petit méningiome se surveille. Un gliome s’opère, puis reçoit des rayons et une chimiothérapie.
+ On opère parfois une personne éveillée. Le cerveau ne sent pas la douleur. Elle parle ou bouge la main pendant que le chirurgien travaille : il sait ainsi ce qu’il peut toucher.
S .54 .7 c | Allongé toute la nuit, le sang quitte moins bien la tête : la pression est plus forte au réveil. L’épilepsie vient de neurones irrités par la tumeur.
R Une tumeur pousse dans une boîte fermée > La pression monte, ou une zone est touchée > Des signes apparaissent > L’IRM montre où elle est > On surveille, on opère ou on irradie
Q Pourquoi une tumeur bénigne peut-elle être gênante dans le crâne ? | Il n’y a pas de place : elle appuie sur le cerveau | Elle envoie des métastases | Elle est plus dure | Le crâne ne s’agrandit pas. Tout ce qui pousse comprime le cerveau.
Q J’ai souvent mal à la tête depuis des années. Est-ce une tumeur ? | Très probablement non | Oui | Oui, si je suis jeune | Un mal de tête ancien et stable vient presque toujours d’une migraine ou d’une tension. C’est la nouveauté et l’aggravation qui alertent.
@lymphome
I Tout le monde a déjà eu un ganglion gonflé pendant une angine. C’est normal. Mais une boule qui ne fait pas mal et qui reste mérite un examen.
# D’abord, des postes de garde
0 .16 c | Des centaines de ganglions | Cou, aisselles, aines, ventre : ils filtrent la lymphe, un liquide clair qui passe entre les cellules.
= Ganglion : petit filtre plein de cellules de défense.
0 .16 m | Remplis de lymphocytes | Ces globules blancs apprennent à reconnaître les microbes, se multiplient, puis meurent une fois le travail fini.
= Lymphocyte : globule blanc qui reconnaît un microbe précis.
# L’un d’eux n’obéit plus
.16 .34 m | Il refuse de mourir | À force de couper et de recoller leur ADN pour créer des défenses, les lymphocytes font parfois une faute. L’un d’eux se multiplie sans arrêt.
.34 .5 c | Une boule qui ne fait pas mal | Le ganglion se remplit et grossit.
> Lors d’une infection, il gonfle vite et fait mal. Ici, il gonfle lentement, sans douleur, et reste.
.5 .68 c | Plusieurs endroits | Un lymphocyte voyage, c’est son métier. Le cancer peut donc toucher plusieurs ganglions, la rate ou la moelle des os.
> Ce n’est pas comme une métastase : même étendu, un lymphome peut guérir.
# Savoir et soigner
.68 .84 c | Analyser un ganglion | On en retire un en entier. Le microscope dit de quel lymphome il s’agit, parmi plus de cinquante.
.84 1 m | Des anticorps ciblés | La chimiothérapie bloque les divisions. Des anticorps se collent sur les cellules malades et les désignent aux défenses.
> Beaucoup de personnes guérissent.
= Anticorps : protéine qui s’accroche à une cible précise.
+ Dans les formes qui reviennent, on prélève des lymphocytes de la personne, on les reprogramme en laboratoire, puis on les lui rend. Ces cellules CAR-T reconnaissent alors le lymphome.
S .4 .68 c | La boule vient du ganglion rempli de cellules. Les sueurs, la fièvre et l’amaigrissement viennent des messagers qu’elles libèrent, comme lors d’une infection.
R Un lymphocyte fait une faute dans son ADN > Il se multiplie au lieu de mourir > Le ganglion grossit sans douleur > D’autres ganglions sont touchés > Chimiothérapie et anticorps le font reculer
Q Quel ganglion doit être montré ? | Celui qui dure plus d’un mois sans faire mal | Celui qui gonfle pendant une angine | Celui que l’on sent un jour | Un ganglion d’infection est sensible et dégonfle en deux ou trois semaines.
Q Un lymphome touche plusieurs ganglions. Peut-il guérir ? | Oui, souvent | Non, jamais | Seulement par une opération | Les traitements passent par le sang et atteignent tous les ganglions à la fois.
@myelome
I Il ne naît pas dans l’os, mais dans ce qui se cache à l’intérieur : la moelle. Pourtant, ce sont les os qui font mal. Voici pourquoi.
# D’abord, ce que cachent les os
0 .16 c | Une usine au cœur des os | La moelle fabrique les cellules du sang : globules rouges, globules blancs, plaquettes.
= Moelle osseuse : tissu mou au centre des os, à ne pas confondre avec la moelle épinière.
0 .16 m | Des usines à anticorps | On y trouve aussi les plasmocytes. Chacun fabrique un anticorps contre un microbe.
= Plasmocyte : globule blanc qui fabrique des anticorps.
# L’un d’eux s’emballe
.16 .34 m | Un seul modèle, en masse | Un plasmocyte se copie sans arrêt. Tous fabriquent le même anticorps, qui ne sert à rien.
> Il y a beaucoup d’anticorps, mais pas les bons : les infections se répètent.
.34 .5 m | L’os se creuse | En temps normal, des cellules démolissent l’os et d’autres le reconstruisent. Le myélome excite les premières et endort les secondes.
> L’os se troue, comme du gruyère.
# Les conséquences
.5 .68 c | Os, sang et reins | Les os font mal et se cassent facilement. La moelle envahie fabrique moins de globules rouges : on est fatigué. Les anticorps en trop encrassent les reins.
+ L’os détruit libère son calcium dans le sang. Trop de calcium donne soif, constipe et peut rendre confus : c’est une urgence.
# Trouver et contrôler
.68 .84 c | Une simple prise de sang | Elle montre l’anticorps en trop. Un scanner cherche les trous dans les os.
> Un mal de dos banal s’améliore en quelques semaines et se calme au repos. Celui-ci dure et réveille la nuit.
.84 1 m | Plusieurs médicaments ensemble | Ils font reculer les plasmocytes. D’autres protègent les os.
> On n’efface pas toujours tout, mais les périodes calmes durent souvent des années.
= Rémission : période où la maladie n’est plus visible ou ne progresse plus.
S .52 .68 c | La douleur vient des os troués. La fatigue vient du manque de globules rouges. Les infections viennent du manque de bons anticorps.
R Un plasmocyte se multiplie > Il fabrique un anticorps inutile > Les os se creusent > Le sang et les reins souffrent > Des médicaments associés le font reculer
Q Pourquoi les os se cassent-ils facilement ? | Ils sont creusés de l’intérieur | Ils manquent de lait | Ils sont trop lourds | Le myélome excite les cellules qui démolissent l’os et freine celles qui le reconstruisent.
Q Pourquoi a-t-on plus d’infections, avec autant d’anticorps ? | Ils sont tous identiques et inutiles | Ils sont trop vieux | Il y en a trop peu | Un seul plasmocyte copié à l’infini ne fabrique qu’un modèle.
@cancer-testicule
I C’est un cancer d’homme jeune, entre 15 et 35 ans surtout. On en parle peu, par gêne. Pourtant, il guérit presque toujours.
# D’abord, à quoi sert un testicule
0 .16 c | Deux petites usines | Les testicules fabriquent les spermatozoïdes et une hormone, la testostérone.
= Testostérone : hormone qui développe les muscles, la voix et les poils.
0 .16 m | Des tubes très fins | À l’intérieur, des tubes enroulés. Leurs cellules se divisent toute la vie pour donner des spermatozoïdes.
# Une cellule dérape
.16 .34 m | Elle ne donne plus de spermatozoïdes | Une cellule accumule des fautes et se divise sans arrêt. Elle remplit le tube, puis en sort.
.34 .52 c | Une boule dure | Elle grossit en quelques semaines ou quelques mois. Le plus souvent, elle ne fait pas mal.
> Comme elle ne fait pas mal, on attend. C’est l’erreur la plus fréquente.
.52 .68 c | Vers le ventre | Les testicules se forment près des reins, avant la naissance, puis descendent. Leurs vaisseaux remontent donc jusque-là.
> C’est là que les cellules peuvent s’arrêter, et non à l’aine.
= Ganglion : petit filtre sur le trajet de la lymphe.
# Repérer
.68 .85 c | Une minute par mois | Après la douche, faites rouler chaque testicule entre vos doigts. Il est lisse et souple. Le cordon mou, derrière, est normal.
> Une zone dure ou un changement se montre dans la semaine. L’échographie ne fait pas mal.
# Soigner
.85 1 c | Retirer et guérir | On enlève le testicule atteint. L’autre suffit pour les hormones et le plus souvent pour avoir des enfants.
+ Ces cellules se divisent très vite. C’est ce qui les rend fragiles : la chimiothérapie, qui vise la division, marche très bien, même en cas de métastases.
S .36 .52 c | La boule est dure car les cellules y sont très serrées. L’absence de douleur ne rassure pas. Une douleur brutale, elle, fait penser à autre chose : une torsion, qui est une urgence.
R Une cellule du testicule accumule des fautes > Elle forme une boule dure, sans douleur > Des cellules peuvent gagner le ventre > On retire le testicule > On guérit presque toujours
Q Je sens une boule dure qui ne fait pas mal. Que faire ? | Consulter dans la semaine | Attendre d’avoir mal | Ne rien dire | Ce cancer ne fait presque jamais mal au début. Trouvé tôt, il se soigne très bien.
Q Une douleur brutale d’un testicule fait penser à… | Une torsion, à opérer dans les heures qui suivent | Un cancer | Un muscle froissé | Le testicule tourne sur lui-même et manque de sang : c’est une urgence.
`
