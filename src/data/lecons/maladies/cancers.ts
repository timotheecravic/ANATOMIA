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
`
