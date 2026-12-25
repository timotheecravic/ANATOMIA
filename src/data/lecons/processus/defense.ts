/** Leçons guidées de physiologie : défenses et microbes. Format décrit dans lire.ts. */
export default `
@immunite
I Une écharde entre dans le doigt. En quelques minutes, tout un système de défense se met en marche.
# D’abord, le mur
0 .16 | La peau est percée | En temps normal, la peau bloque les microbes. Une simple écharde ouvre un passage.
= Bactérie : être vivant fait d’une seule cellule. Certaines rendent malade.
# L’alerte
.16 .36 | Une sentinelle sonne l’alarme | Une cellule qui patrouille sous la peau reconnaît les bactéries. Elle libère des messages.
= Macrophage : grosse cellule de défense qui avale les microbes.
.36 .54 | On ouvre les routes | Les vaisseaux voisins s’élargissent et laissent sortir du liquide.
> Rouge, chaud, gonflé, douloureux : c’est l’inflammation. Elle est utile.
= Inflammation : réaction du corps qui fait venir les défenses.
# Le combat
.54 .72 | Les renforts arrivent | Des globules blancs traversent la paroi du vaisseau et suivent les messages, comme une piste.
.72 .88 | Ils mangent l’ennemi | Ils entourent les bactéries, les avalent et les digèrent.
> Le pus, ce sont ces cellules mortes au combat.
.88 1 | On nettoie | Les débris sont ramassés, la peau se referme.
+ C’est l’immunité innée : rapide, mais la même contre tous les microbes. Avaler un microbe s’appelle la phagocytose.
R La peau est percée > Une sentinelle donne l’alerte > Les vaisseaux s’ouvrent : c’est l’inflammation > Des globules blancs arrivent > Ils avalent les bactéries > La peau se referme
Q Pourquoi une plaie devient-elle rouge et chaude ? | Plus de sang et de défenses y arrivent | Le microbe chauffe | Elle est morte | C’est le signe que les défenses travaillent.
Q Qu’est-ce que le pus ? | Surtout des globules blancs morts | De l’eau sale | Un médicament | Ils ont avalé les bactéries.
@anticorps
I Le corps peut fabriquer une arme sur mesure contre un microbe précis. Et il s’en souvient des années.
# D’abord, trouver la bonne arme
0 .18 | On montre un morceau | Une cellule avale le virus et en garde un fragment. Elle l’apporte dans un ganglion, comme une photo de suspect.
= Antigène : morceau de microbe que les défenses reconnaissent.
= Ganglion : petit filtre où se retrouvent les cellules de défense.
.18 .36 | On cherche qui le reconnaît | Des millions de lymphocytes ont chacun une serrure différente. Un seul, ou presque, correspond.
= Lymphocyte B : globule blanc qui fabrique des anticorps.
# Passer en production
.36 .54 | Il se copie | Ce lymphocyte se multiplie : il devient une armée de jumeaux.
> Cela prend plusieurs jours. Pendant ce temps, on est malade.
.54 .72 | Ils fabriquent | Beaucoup deviennent des usines et libèrent des anticorps par milliers.
= Anticorps : petite protéine qui se colle à un microbe précis pour le neutraliser.
.72 .88 | Le virus est bloqué | Couvert d’anticorps, il ne peut plus entrer dans nos cellules. D’autres cellules viennent l’avaler.
# S’en souvenir
.88 1 | La mémoire | Quelques lymphocytes restent, parfois toute la vie. Si le virus revient, la réponse est immédiate.
> C’est ce qu’utilise un vaccin.
+ Des lymphocytes T aident au choix, d’autres détruisent les cellules déjà infectées.
R On présente un morceau du virus > Un lymphocyte le reconnaît > Il se multiplie > Il fabrique des anticorps > Le virus est bloqué > Des cellules mémoire restent
Q Pourquoi met-on plusieurs jours à guérir ? | Il faut le temps de multiplier le bon lymphocyte | Le virus est lent | On dort mal | L’arme est fabriquée sur mesure.
Q Pourquoi n’attrape-t-on certaines maladies qu’une fois ? | Des cellules mémoire réagissent aussitôt | Le virus disparaît du monde | La peau devient plus épaisse | La seconde réponse est bien plus rapide.
@microbes
I Bactéries et virus rendent malade, mais ils n’ont presque rien en commun. C’est pour cela qu’on ne les soigne pas pareil.
# D’abord, les tailles
0 .18 | De très petits voisins | Une bactérie est environ dix fois plus petite qu’une de nos cellules. Un virus est encore dix à cent fois plus petit.
# La bactérie
.18 .42 | Elle vit et se coupe en deux | C’est un être vivant complet. Elle mange, grandit et se divise, parfois toutes les vingt minutes.
> Une seule peut en donner des millions en une nuit. La plupart sont inoffensives ou utiles.
= Bactérie : être vivant fait d’une seule cellule, sans noyau.
# Le virus
.42 .6 | Il ne peut rien faire seul | C’est un message dans une boîte. Il doit entrer dans une cellule.
= Virus : microbe minuscule, qui ne peut se multiplier que dans une cellule.
.6 .78 | Il pirate la cellule | Elle lit son message et fabrique des centaines de virus.
.78 1 | Ils sortent | Les nouveaux virus quittent la cellule et vont infecter les voisines.
# Pourquoi c’est important
.18 .42 | L’antibiotique | Il bloque des pièces que seules les bactéries possèdent.
> Sur un virus, il n’a aucun effet. Contre un rhume ou une grippe, il ne sert à rien.
+ Contamination : entrée du microbe. Infection : sa multiplication dans le corps.
R La bactérie est vivante et se divise seule > Le virus a besoin d’une cellule > Il la pirate > Elle fabrique des virus > L’antibiotique agit sur les bactéries, jamais sur les virus
Q Pourquoi un virus a-t-il besoin de nos cellules ? | Il ne sait pas se copier tout seul | Il a froid | Il se nourrit de sucre | Il utilise leurs outils.
Q Faut-il un antibiotique contre la grippe ? | Non, c’est un virus | Oui | Oui, à petite dose | Il n’a pas de pièce sur laquelle agir.
@antibiotiques
I Un antibiotique tue les bactéries. Mais plus on s’en sert, moins il marche. Voici pourquoi.
# D’abord, une infection
0 .18 | Des bactéries presque toutes pareilles | Elles se multiplient. Presque toutes seraient tuées par l’antibiotique.
= Antibiotique : médicament qui tue les bactéries ou les empêche de se multiplier.
# Le hasard
.18 .34 | Une bactérie différente | Une erreur de copie lui donne une protection. Pour l’instant, cela ne lui sert à rien.
= Résistance : capacité d’une bactérie à survivre à un antibiotique.
# Le tri
.34 .54 | L’antibiotique arrive | Il tue toutes les autres. Le malade va mieux. Mais elle a survécu.
> L’antibiotique n’a pas créé la résistance : il l’a sélectionnée.
.54 .8 | Elle a toute la place | Sans concurrence, elle se multiplie. Elle peut même donner sa protection à d’autres bactéries.
> La prochaine fois, le médicament ne marchera plus.
+ Les gènes de résistance voyagent sur de petits anneaux d’ADN, les plasmides. C’est un exemple de sélection naturelle, visible en quelques jours.
# Que faire ?
.8 1 | Les garder efficaces | Seulement sur ordonnance, à la bonne dose, pendant la durée prescrite. Ni restes, ni partage. Jamais contre un virus.
R Une bactérie devient résistante par hasard > L’antibiotique tue les autres > Elle survit > Elle se multiplie > Elle transmet sa protection > Le médicament ne marche plus
Q L’antibiotique crée-t-il la résistance ? | Non, il laisse survivre celles qui résistaient déjà | Oui | Oui, s’il est fort | La mutation est due au hasard, l’antibiotique fait le tri.
Q Que faire des comprimés restants ? | Les rapporter à la pharmacie | Les garder pour la prochaine fois | Les donner à un ami | Un mauvais usage favorise les bactéries résistantes.
@vaccination
I Un vaccin, c’est un entraînement. Il montre l’ennemi à nos défenses, sans donner la maladie.
# D’abord, l’entraînement
0 .18 c | Un morceau inoffensif | Le vaccin contient un microbe tué, affaibli, ou seulement un morceau. Il ne peut pas donner la maladie à une personne en bonne santé.
.0 .18 m | Des sentinelles le ramassent | Elles l’apportent au ganglion le plus proche.
= Ganglion : petit filtre où se retrouvent les cellules de défense.
.18 .32 m | On trouve le bon défenseur | Parmi des millions de lymphocytes, celui qui le reconnaît se multiplie.
= Lymphocyte : globule blanc capable de reconnaître une cible précise.
.32 .46 m | Première réponse, lente | En une à deux semaines, des anticorps apparaissent, en quantité modérée.
= Anticorps : petite protéine qui se colle à un microbe précis pour le neutraliser.
.46 .62 m | La mémoire reste | Les anticorps baissent, mais des cellules mémoire patrouillent pendant des années.
> Le rappel renforce cette mémoire.
# Le jour où le vrai microbe arrive
.62 .84 m | Réponse immédiate | Les cellules mémoire le reconnaissent aussitôt. Beaucoup d’anticorps, très vite.
.84 1 c | On n’est pas malade | Ou beaucoup moins. Et on contamine souvent moins les autres.
> Se vacciner protège aussi ceux qui ne peuvent pas l’être.
+ Un bras douloureux ou un peu de fièvre pendant un jour ou deux sont fréquents. Les effets graves sont très rares et surveillés. La variole a disparu en 1980 grâce à la vaccination.
R Le vaccin montre un morceau du microbe > Un lymphocyte le reconnaît > Il se multiplie > Des cellules mémoire restent > Le vrai microbe arrive > La réponse est immédiate
Q Pourquoi un rappel ? | Il renforce la mémoire des défenses | Le premier vaccin était mauvais | Pour avoir plus de virus | Chaque rencontre rend la réponse plus forte.
Q Que se passe-t-il si le vrai microbe arrive ? | La défense est rapide et forte | On tombe malade deux fois | Le vaccin sort du corps | Les cellules mémoire le reconnaissent aussitôt.
@epidemie
I Un seul malade peut en contaminer deux, qui en contaminent quatre… Une épidémie, c’est une question de nombre.
# D’abord, un malade
0 .12 | Combien en contamine-t-il ? | Tout dépend de ce nombre. Au-dessus de 1, les malades se multiplient. En dessous, la maladie s’éteint.
= R0 : nombre de personnes contaminées par un malade, quand personne n’est protégé.
# La vague
.12 .34 | Ça démarre | Deux, quatre, huit, seize : au début, on ne remarque rien.
> Puis tout va très vite.
.34 .62 | Le pic | Beaucoup de gens sont malades en même temps. Les hôpitaux peuvent être débordés.
.62 .84 | Ça retombe | Il reste moins de personnes à contaminer. La maladie ne trouve plus de chemin.
# Casser la chaîne
.84 1 | Des pare-feu | Une personne protégée arrête la chaîne. S’il y en a assez, même les autres sont à l’abri.
> C’est la protection de groupe.
+ R0 : environ 1,3 pour la grippe, 12 à 18 pour la rougeole. Il faut donc près de 95 % de personnes protégées contre la rougeole.
.12 .34 | À notre portée | Se vacciner, se laver les mains, aérer, porter un masque quand on est malade : tout cela fait baisser ce nombre.
R Un malade en contamine plusieurs > Chacun en contamine d’autres > C’est le pic > Il reste moins de personnes à toucher > La vague retombe > Les personnes protégées cassent la chaîne
Q Que se passe-t-il si chaque malade contamine moins d’une personne ? | L’épidémie s’éteint | Elle accélère | Rien ne change | Il y a de moins en moins de malades.
Q Pourquoi se vacciner protège-t-il les autres ? | La chaîne de contamination est cassée | Le vaccin passe dans l’air | Les autres n’attrapent rien | C’est vital pour ceux qui ne peuvent pas être vaccinés.
@coagulation
I Une coupure saigne, puis s’arrête. En quelques minutes, le sang a fabriqué son propre pansement.
# D’abord, la fuite
0 .16 | Le vaisseau est ouvert | Le sang s’échappe. Il faut fermer vite, mais seulement ici : un caillot ailleurs serait dangereux.
# Boucher
.16 .3 | 1. Serrer | Le vaisseau coupé se resserre tout seul. Le trou est plus petit, la fuite diminue.
> Le sang ralentit : le bouchon peut se former.
.3 .52 | 2. Un bouchon | De petits morceaux de cellules se collent à la plaie, puis entre eux.
> Il arrête le sang, mais il est encore fragile.
= Plaquette : petit fragment du sang qui aide à arrêter les saignements.
.52 .76 | 3. Un filet | Des fils se tissent autour du bouchon et le solidifient. Ils attrapent des globules rouges au passage.
> Le bouchon tient, même quand on bouge.
= Fibrine : filaments qui forment la trame d’un caillot.
+ Une cascade de protéines transforme le fibrinogène en fibrine. Le foie en fabrique la plupart, dont certaines grâce à la vitamine K.
# Réparer
.76 1 | 4. On répare, puis on démonte | La paroi se reconstruit dessous. Quand elle est solide, le caillot est dissous.
# Trop, ou pas assez
phlebite .32 .5 m | Un équilibre fragile | Trop de coagulation : un caillot bouche une veine, c’est la phlébite. Pas assez : on saigne pour un rien, comme dans l’hémophilie.
R Le vaisseau est coupé > Il se resserre > Les plaquettes font un bouchon > Un filet le solidifie > La paroi se répare > Le caillot disparaît
Q Que forme la fibrine ? | Un filet qui solidifie le bouchon | Un nouveau vaisseau | Des globules rouges | Sans elle, le bouchon serait fragile.
Q Un caillot est-il toujours utile ? | Non, au mauvais endroit il bouche un vaisseau | Oui | Oui, partout | C’est ce qui se passe dans une phlébite ou un infarctus.
`
