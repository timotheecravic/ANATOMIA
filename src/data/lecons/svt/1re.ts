/** Cours guidés de SVT, première. Format décrit dans ../lire.ts. Les questions viennent du chapitre. */
export default `
@1-divisions
I Une cellule peut se diviser de deux façons. L’une fait des copies. L’autre fait des cellules reproductrices, toutes différentes.
# D’abord, le matériel de départ
division 0 .14 | On copie l’ADN | Avant de se diviser, la cellule recopie tout. Chaque chromosome a maintenant deux bras jumeaux, attachés ensemble.
= Chromatide : chacun des deux exemplaires identiques d’un chromosome copié.
+ Cycle cellulaire : G1, S, G2, puis la mitose. La quantité d’ADN double pendant la phase S.
# La mitose : faire deux copies
.14 .48 | Ranger, aligner | L’ADN s’enroule en chromosomes, puis tous s’alignent au milieu.
= Mitose : division qui donne deux cellules au même caryotype.
> Prophase, puis métaphase.
.48 .66 | Séparer les jumelles | Les deux chromatides de chaque chromosome partent chacune d’un côté.
> C’est l’anaphase : chaque côté reçoit exactement la même chose.
.66 1 | Deux cellules identiques | 46 chromosomes au départ, 46 dans chacune des deux cellules.
= Caryotype : ensemble des chromosomes d’une cellule.
# La méiose : diviser par deux
meiose 0 .38 | Les paires se rejoignent | Le chromosome du père et celui de la mère se collent, et échangent des morceaux.
= Méiose : deux divisions qui donnent quatre cellules à un seul lot de chromosomes.
= Homologues : les deux chromosomes d’une même paire.
.38 .62 | Première division : on sépare les paires | Chaque cellule reçoit un chromosome entier de chaque paire.
> De 46, on passe à 23.
.62 .86 | Seconde division : on sépare les jumelles | Cette fois, ce sont les chromatides, comme dans une mitose. Mais il n’y a pas eu de nouvelle copie.
.86 1 | Quatre cellules haploïdes | Elles ont chacune la moitié des chromosomes, et sont toutes différentes. Elles deviendront des gamètes.
= Haploïde : qui possède un seul exemplaire de chaque chromosome.
= Gamète : cellule reproductrice, ovule ou spermatozoïde.
# Quand la séparation rate
trisomie-21 .34 .84 m | Une paire reste collée | Un gamète reçoit deux chromosomes 21. Après la fécondation, il y en a trois.
R L’ADN est copié une fois > Mitose : on sépare les chromatides, deux cellules identiques > Méiose 1 : on sépare les paires > Méiose 2 : on sépare les chromatides > Quatre cellules haploïdes différentes
@1-replication
I Copier trois milliards de lettres, deux fois, en quelques heures, presque sans faute : comment la cellule fait-elle ?
# D’abord, une molécule faite pour être copiée
replication 0 .12 | Deux brins complémentaires | Face à un A, toujours un T. Face à un C, toujours un G.
> Un seul brin suffit donc à retrouver l’autre.
= Nucléotide : élément de base de l’ADN. Il en existe quatre : A, T, C et G.
# Étape par étape
.12 .3 | 1. Ouvrir | Une enzyme écarte les deux brins, comme une fermeture éclair.
.3 .62 | 2. Compléter | Chaque brin ancien sert de modèle. Une autre enzyme pose en face les nucléotides qui conviennent.
= ADN polymérase : enzyme qui assemble un nouveau brin d’ADN.
= Matrice : brin qui sert de modèle.
.62 .86 | 3. Vérifier | Elle se relit et corrige la plupart de ses erreurs.
> Il en reste environ une pour un milliard.
.86 1 | 4. Deux molécules | Chacune contient un brin ancien et un brin neuf.
= Semi-conservative : qui garde la moitié de l’ancienne molécule.
# Comment le sait-on ?
.62 1 | L’expérience de 1958 | Meselson et Stahl nourrissent des bactéries avec un azote lourd, puis avec un azote léger. Après une copie, tout l’ADN est de poids intermédiaire.
> Ni tout ancien, ni tout neuf : chaque molécule est bien un mélange.
# Et ensuite ?
division 0 .66 | Au moment du partage | Les deux copies restent attachées, puis se séparent. Chaque cellule fille a tout le message.
# Au laboratoire
replication .12 .62 | La PCR | On chauffe pour ouvrir l’ADN, on refroidit, une enzyme complète. On recommence trente fois : un fragment devient un milliard de copies.
= PCR : technique qui multiplie un fragment d’ADN. Elle sert aux tests et aux enquêtes.
R Les deux brins sont complémentaires > On les sépare > Chacun sert de modèle > La polymérase complète > Chaque molécule garde un brin ancien > La cellule peut se diviser
@1-mutations
I Toutes nos différences viennent, au départ, de petites erreurs dans l’ADN. Suivons-en une.
# D’abord, le message
mutation 0 .14 | Une suite de lettres | L’ADN est un texte écrit avec A, T, C et G. Changer une lettre peut changer le message.
= Séquence : ordre des lettres de l’ADN.
# L’erreur
replication .3 .86 | Une faute de copie | En recopiant des milliards de lettres, la cellule se trompe parfois. C’est spontané et c’est rare.
melanome .16 .34 m | Ou une agression | Les ultraviolets du soleil, le tabac et certains rayons abîment l’ADN.
= Agent mutagène : ce qui augmente la fréquence des mutations.
> C’est pour cela que l’on se protège du soleil.
mutation .14 .36 | Trois types | Une lettre remplacée, une lettre ajoutée, une lettre perdue.
= Substitution, insertion, délétion : les trois sortes de mutations ponctuelles.
# La réparation
.36 .56 | Des enzymes veillent | Elles repèrent le défaut et le corrigent, des milliers de fois par jour.
.56 .74 | Si elles le manquent | À la division suivante, l’erreur est copiée. Elle est maintenant définitive.
> Une lésion n’est pas encore une mutation. Elle le devient quand elle est copiée.
# Qui la reçoit ?
melanome .34 .56 m | Dans une cellule du corps | Seules ses descendantes la portent. Elles forment un clone, parfois une tumeur.
= Clone : ensemble de cellules issues d’une même cellule.
fecondation .2 .46 | Dans un ovule ou un spermatozoïde | Elle peut passer à l’enfant, qui la portera dans toutes ses cellules.
# À quoi ça mène ?
mutation .74 1 | Un nouvel allèle | Le plus souvent, la mutation n’a aucun effet. Parfois, elle cause une maladie. Parfois, elle donne un avantage.
> Tous les allèles de notre espèce sont nés ainsi : c’est la source de la diversité.
+ Une mutation n’arrive pas « pour s’adapter ». Elle se produit au hasard, puis le milieu trie.
R Une lettre change, par hasard ou à cause d’un agent mutagène > Des enzymes réparent presque toujours > Sinon, l’erreur est copiée > Elle crée un nouvel allèle > Dans un gamète, elle se transmet > La diversité augmente
@1-genome-humain
I Votre ADN raconte une histoire : celle de vos parents, de leurs parents, et de toute notre espèce.
# D’abord, on sait le lire
replication 0 .62 | Trois milliards de lettres | En utilisant les enzymes qui copient l’ADN, des machines en lisent la suite complète.
= Génome : ensemble de l’ADN d’un être vivant.
= Séquençage : lecture de l’ordre des lettres de l’ADN.
# Tous presque pareils
mutation 0 .14 | Plus de 99 % en commun | Prenez deux personnes au hasard dans le monde : leurs textes sont presque identiques.
> Les différences sont surtout à l’intérieur des populations, pas entre elles. Il n’existe pas de races humaines génétiques.
# Lire le passé
.14 .74 | Des fautes que l’on transmet | De temps en temps, une mutation apparaît et passe aux descendants. Deux personnes qui partagent la même ont un ancêtre commun.
> En comparant les mutations, on reconstruit des parentés et des voyages.
fecondation .34 .46 | Des rencontres anciennes | Notre espèce est née en Afrique. En sortant, elle a croisé Néandertal et a eu des enfants avec lui.
> Les populations non africaines gardent environ 1 à 2 % de cet ADN.
# Pourquoi certains allèles sont fréquents
drepanocytose .16 .5 m | Un allèle qui rend malade… | Une seule lettre change dans l’hémoglobine. Reçu de ses deux parents, cet allèle déforme les globules rouges.
= Allèle : version d’un gène.
paludisme .34 .52 m | …mais qui protège aussi | Reçu d’un seul parent, il gêne le parasite du paludisme. Là où cette maladie est fréquente, il est donc un avantage.
= Sélection naturelle : tri par le milieu. Ce qui aide à survivre et à se reproduire devient plus fréquent.
> Même histoire pour la digestion du lait à l’âge adulte.
# Un texte à protéger
replication .86 1 | Une donnée très personnelle | Un génome peut identifier quelqu’un, ou révéler un risque de maladie. La loi encadre son usage.
R On lit le génome > Nous sommes identiques à plus de 99 % > Les mutations se transmettent > Les comparer révèle parentés et migrations > La sélection rend certains allèles fréquents
@1-expression
I Votre ADN reste enfermé dans le noyau. Alors comment peut-il fabriquer un muscle ou de l’insuline ? Grâce à une copie.
# D’abord, l’idée
proteine 0 .12 | Un gène est une recette | Il est écrit avec quatre lettres. Le plat final est une protéine.
= Protéine : longue chaîne d’acides aminés, qui fait le travail dans la cellule.
# Recopier
.12 .4 | 1. La transcription | Une enzyme ouvre l’ADN et recopie un brin. Cette copie est un ARN.
= Transcription : copie d’un gène en ARN, dans le noyau.
= ARN polymérase : enzyme qui fabrique cette copie.
.4 .48 | 2. La mise en forme | On coupe les passages inutiles et on recolle les autres.
= Épissage : tri des morceaux de l’ARN. On garde les exons, on retire les introns.
> En gardant des morceaux différents, un seul gène peut donner plusieurs protéines.
.48 .54 | 3. La sortie | L’ARN messager passe par un pore du noyau.
# Traduire
.54 .88 | 4. La traduction | Un ribosome lit trois lettres à la fois. À chaque groupe, il ajoute un acide aminé.
= Codon : groupe de trois lettres de l’ARN. Il désigne un acide aminé, ou la fin.
= Code génétique : correspondance entre codons et acides aminés. Il est le même chez presque tous les êtres vivants.
+ 61 codons pour 20 acides aminés, et 3 codons stop : le code est redondant.
.88 1 | 5. Le repliement | La chaîne se plie. Sa forme lui donne son travail.
# Si une lettre change
drepanocytose .16 .5 m | Du gène à la personne | Une lettre change, donc un acide aminé change, donc l’hémoglobine s’accroche à elle-même. Le globule rouge se déforme.
> Gène, protéine, cellule, organe, personne : tout s’enchaîne.
= Phénotype : ensemble des caractères observables, de la molécule à la personne.
= Hémoglobine : protéine des globules rouges, qui transporte le dioxygène.
hypertrophie .18 .76 | L’environnement compte aussi | Porter des charges fait lire davantage certains gènes : le muscle grossit.
R Le gène est transcrit en ARN > L’ARN est épissé > Il sort du noyau > Le ribosome le traduit par codons > La chaîne se plie en protéine > La protéine donne le phénotype
@1-enzymes
I Une réaction qui prendrait des années se fait en une fraction de seconde. Le secret : une protéine avec un creux.
# D’abord, à quoi ça sert
digestion-chimique 0 .24 m | Un exemple dans la bouche | La salive coupe l’amidon du pain en petits sucres. Sans elle, à 37 °C, il ne se passerait presque rien.
= Enzyme : protéine qui accélère une réaction chimique sans être consommée.
= Catalyseur : ce qui accélère une réaction et se retrouve intact à la fin.
# Comment elle fait
enzymes 0 .34 | Une clé, une serrure | L’enzyme a un creux. Une seule molécule a la bonne forme pour y entrer.
= Site actif : creux de l’enzyme où se fixe la molécule.
= Substrat : molécule sur laquelle agit l’enzyme.
.34 .66 | Elle agit, puis recommence | La molécule est transformée et s’en va. L’enzyme est prête pour la suivante.
> C’est pourquoi une toute petite quantité suffit.
# Deux fois précise
.0 .5 | Un substrat, une action | Elle ne reconnaît qu’une molécule, et ne lui fait qu’une chose : la couper à un endroit précis, par exemple.
= Double spécificité : de substrat et d’action.
# Ce qui change sa vitesse
.5 .66 | Beaucoup de substrat | Plus il y en a, plus ça va vite. Puis la vitesse plafonne.
> Toutes les enzymes sont occupées : comme des caisses de supermarché.
.66 .76 | Le froid | Les molécules bougent moins et se rencontrent moins. Tout ralentit, mais l’enzyme n’est pas abîmée.
.76 1 | La chaleur | Trop forte, elle déforme l’enzyme. Le creux n’a plus la bonne forme.
= Dénaturation : perte de la forme d’une protéine.
sucs-digestifs 0 .55 | L’acidité | L’enzyme de l’estomac aime l’acide. Celles du pancréas, non : il neutralise donc l’acide avant.
= pH : mesure de l’acidité. Plus il est bas, plus c’est acide.
# Et les gènes ?
proteine .54 1 | Une carte d’identité | Une enzyme est une protéine, donc elle vient d’un gène. Chaque cellule a son propre jeu d’enzymes, qui révèle son métier.
R Le substrat entre dans le site actif > L’enzyme le transforme > Elle ressort intacte > Elle recommence > Température et pH changent sa vitesse > Chaque cellule a ses enzymes, selon ses gènes
@1-maladies-genetiques
I Une seule erreur dans un seul gène peut rendre malade. En suivant les conséquences pas à pas, on comprend chaque symptôme.
# D’abord, la méthode
proteine 0 1 ~ | Du gène à la personne | Un gène abîmé donne une protéine abîmée, ou aucune. Une cellule travaille mal, puis un organe, et la personne est malade.
= Maladie monogénique : maladie due à la mutation d’un seul gène.
# Exemple 1 : la mucoviscidose
mucoviscidose .1 .36 m | Une porte manque | Dans les bronches, une protéine laisse passer du sel. Le gène est muté, la porte manque.
.36 .76 m | Le mucus colle | Sans sel, pas d’eau. Le mucus s’épaissit, les microbes s’y installent.
> D’où la toux et les infections : tout s’explique.
# Pourquoi deux parents sains ?
groupes-sanguins .26 .44 | Une version cachée | L’enfant n’est malade que s’il reçoit deux versions abîmées. Chaque parent en a une seule, sans aucun signe.
= Récessif : qui ne se voit que si les deux exemplaires sont touchés.
> À chaque grossesse, le risque est de 1 sur 4. Le hasard n’a pas de mémoire.
# Exemple 2 : la myopathie de Duchenne
myopathie-duchenne .09 .78 m | Un amortisseur manque | Sans une protéine, la fibre musculaire se déchire à chaque effort. Le muscle s’épuise.
sexe-chromosomes 0 .44 | Pourquoi surtout les garçons ? | Le gène est sur le chromosome X. Les filles en ont deux : l’un compense l’autre. Les garçons n’en ont qu’un.
= Lié au chromosome X : se dit d’un gène porté par ce chromosome.
# Soigner
mucoviscidose .76 1 m | Réparer la porte | Des médicaments aident la protéine à reprendre sa place.
drepanocytose .84 1 c | Corriger le gène | Dans la drépanocytose, on peut greffer de la moelle osseuse ou modifier les cellules du patient.
> On ne soigne plus seulement les signes : on s’attaque à la cause.
R Un gène est muté > La protéine manque ou fonctionne mal > La cellule travaille mal > L’organe est touché > Les signes apparaissent > Les traitements agissent à chaque étage
@1-multifactoriel
I « C’est de famille, je n’y peux rien. » Presque toujours faux. Voyons comment gènes et mode de vie se combinent.
# D’abord, une maladie, plusieurs causes
diabete-2 0 .2 m | Prenons le diabète de type 2 | En temps normal, l’insuline ouvre la porte des cellules au sucre.
= Insuline : hormone qui fait entrer le sucre dans les cellules.
.2 .4 m | La porte répond mal | Plusieurs gènes rendent la porte un peu paresseuse. Pris un par un, chacun compte très peu.
= Multifactoriel : qui dépend de plusieurs gènes et de l’environnement.
obesite .2 .58 m | Le mode de vie s’ajoute | Trop de graisse et peu de mouvement rendent la porte encore plus paresseuse.
diabete-2 .4 .78 c | La limite est dépassée | Le pancréas force, puis s’épuise. Le sucre reste dans le sang.
> Ni les gènes seuls, ni le mode de vie seul : c’est l’addition.
# Même logique pour le cœur
atherosclerose .14 .76 | Des artères qui s’encrassent | Tabac, tension, cholestérol, sédentarité, âge et hérédité : chacun ajoute sa part.
infarctus .3 .6 c | L’accident | Une plaque se déchire, une artère du cœur se bouche.
= Facteur de risque : ce qui augmente la probabilité d’une maladie, sans la rendre certaine.
# Comment le sait-on ?
epidemie 0 .62 | On compare de grands groupes | Des milliers de fumeurs et de non-fumeurs, suivis pendant des années : on compte les malades de chaque côté.
= Épidémiologie : étude des maladies dans les populations.
> Une association ne prouve pas encore une cause. Il faut plusieurs études.
# Ce que l’on peut changer
diabete-2 .78 1 m | Beaucoup | On ne change pas ses gènes. Mais bouger, ne pas fumer et mieux manger réduisent fortement le risque, même avec des cas dans la famille.
R Plusieurs gènes fragilisent un peu > Le mode de vie s’ajoute > Le corps compense longtemps > La limite est dépassée > La maladie apparaît > Agir sur le mode de vie réduit le risque
@1-cancer
I Un cancer commence par une seule cellule qui cesse d’obéir. Il lui faut souvent des années, et plusieurs erreurs.
# D’abord, une division surveillée
cancer 0 .12 | Chacun son tour | Une cellule se divise seulement si on le lui demande. Certains gènes servent d’accélérateur, d’autres de frein.
= Cycle cellulaire : suite d’étapes entre deux divisions.
# Les erreurs s’ajoutent
.12 .26 | Une première mutation | Tabac, ultraviolets, alcool, certains virus, ou simple hasard. Une seule ne suffit pas.
.26 .42 | Le frein lâche | Après plusieurs mutations, l’accélérateur est bloqué, le frein ne marche plus.
> Il faut du temps pour les accumuler : voilà pourquoi le risque augmente avec l’âge.
+ TP53 est un gène frein : il est muté dans environ la moitié des cancers.
.42 .56 | Un clone | Toutes les cellules de l’amas descendent de la première, et portent ses mutations.
= Tumeur : amas de cellules qui se divisent trop. Bénigne ou maligne.
.56 .7 | Elle se nourrit | La tumeur fait pousser des vaisseaux jusqu’à elle.
> Ces vaisseaux lui apportent de quoi grandir, et une porte de sortie.
.7 .86 | Elle voyage | Des cellules partent dans le sang ou la lymphe et s’installent ailleurs.
= Métastase : tumeur née de cellules parties d’une autre tumeur.
# Agir avant
cancer-poumon .16 .54 m | Prévenir | Sans tabac, la plupart des cancers du poumon n’existeraient pas.
ist .86 1 | Vacciner | Des papillomavirus peuvent causer un cancer du col de l’utérus. Un vaccin protège filles et garçons.
cancer-colon .76 1 c | Dépister | On retire un polype avant qu’il ne devienne dangereux.
# Soigner
cancer .86 1 | Plusieurs armes | Chirurgie, rayons, médicaments, et aujourd’hui l’aide de nos propres défenses.
R Une mutation touche un gène du contrôle > D’autres s’ajoutent > La cellule se divise sans frein > Une tumeur se forme > Elle attire des vaisseaux > Des cellules partent ailleurs
@1-resistances
I On a cru avoir gagné contre les bactéries. Mais elles évoluent. Et nous les y aidons, sans le vouloir.
# D’abord, comment agit un antibiotique
microbes .18 .42 | Une cible chez la bactérie | Il bloque une pièce que nos cellules n’ont pas, comme sa paroi. Elle ne peut plus se diviser.
= Antibiotique : médicament qui tue les bactéries ou les empêche de se multiplier.
# Le hasard
antibiotiques 0 .34 | Une bactérie pas comme les autres | Elles sont des milliards. À force de copies, une mutation protège l’une d’elles.
> L’antibiotique n’y est pour rien : elle existait avant lui.
# La sélection
.34 .54 | Le tri | Il tue toutes les autres. La résistante a survécu, et toute la place est libre.
.54 .7 | Elle se multiplie | Quelques heures plus tard, presque toutes sont résistantes.
= Sélection naturelle : les individus avantagés par le milieu laissent plus de descendants.
> C’est l’évolution, sous nos yeux.
.7 .8 | Elle partage | Elle donne même son gène à ses voisines, sur un petit anneau d’ADN.
= Plasmide : petit anneau d’ADN que les bactéries s’échangent.
# Une conséquence
tuberculose .14 .7 m | Des maladies que l’on savait soigner | Certaines tuberculoses résistent à plusieurs antibiotiques. Le traitement devient long et difficile.
# Que faire ?
cystite .74 1 m | Choisir le bon | Au laboratoire, on teste plusieurs antibiotiques sur la bactérie du patient.
= Antibiogramme : test qui montre quels antibiotiques agissent encore.
antibiotiques .8 1 | Moins, mais mieux | Uniquement contre les bactéries, à la bonne dose. Vacciner et se laver les mains évitent d’en avoir besoin.
> Ce ne sont pas nos corps qui résistent : ce sont les bactéries.
R Une mutation protège une bactérie, par hasard > L’antibiotique tue les autres > Elle se multiplie > Elle transmet son gène > La population devient résistante > En utiliser moins ralentit le phénomène
@1-immunite-innee
I Vous vous piquez avec une écharde. Une heure plus tard, c’est rouge, chaud et gonflé. Ce n’est pas le microbe : c’est vous.
# D’abord, la barrière
immunite 0 .16 | La peau est percée | Tant qu’elle est intacte, peu de microbes passent. Ici, des bactéries entrent.
= Immunité innée : défense présente dès la naissance, rapide, et la même contre tous les microbes.
# Reconnaître
.16 .26 | Des sentinelles | Sous la peau, des cellules patrouillent. Elles reconnaissent des motifs que beaucoup de microbes partagent.
> Pas besoin de les avoir déjà rencontrés.
= Cellule sentinelle : cellule de garde dans les tissus, comme le macrophage ou la cellule dendritique.
# Alerter
.26 .36 | Des messages chimiques | Les cellules sentinelles les libèrent autour d’elles. C’est leur façon d’appeler à l’aide.
= Médiateur chimique : molécule qui transmet l’alerte. Exemple : les cytokines.
.36 .54 | L’inflammation | Le vaisseau s’élargit et laisse sortir du liquide.
> Plus de sang : rouge et chaud. Du liquide : gonflé. Des nerfs stimulés : douloureux.
entorse-cheville .4 .58 c | Même sans microbe | Après une entorse, le corps fait pareil : il nettoie et prépare la réparation.
# Éliminer
immunite .54 .88 | Avaler | D’autres globules blancs traversent la paroi du vaisseau, entourent les bactéries et les digèrent.
= Phagocytose : absorption et digestion d’un microbe par une cellule.
# Prévenir la suite
lymphe 0 .5 | Direction le ganglion | Une cellule dendritique emporte un morceau du microbe jusqu’à un ganglion.
> Là, elle va réveiller les spécialistes : c’est l’immunité adaptative.
# Et les anti-inflammatoires ?
immunite .36 .54 | Ils baissent le volume | Ils bloquent des messages chimiques : moins de douleur, moins de gonflement. Mais ils ne tuent pas le microbe.
appendicite .36 .74 m | Quand cela déborde | Dans un espace fermé, comme l’appendice, l’inflammation peut devenir dangereuse.
R La barrière est percée > Des sentinelles reconnaissent le microbe > Elles libèrent des médiateurs > L’inflammation amène des renforts > Les phagocytes avalent > Une cellule dendritique prévient les ganglions
@1-immunite-adaptative
I Comment fabriquer une arme contre un microbe que l’on n’a jamais vu ? Réponse surprenante : on l’a déjà.
# D’abord, un immense trousseau de clés
auto-immunite 0 .2 m | Des millions de modèles | Avant toute rencontre, le corps fabrique au hasard des lymphocytes. Chacun a un récepteur différent.
= Lymphocyte : globule blanc capable de reconnaître une cible précise.
> Ceux qui viseraient notre propre corps sont presque tous éliminés.
= Récepteur : molécule qui reconnaît une forme précise, comme une serrure reconnaît sa clé.
# La rencontre
anticorps 0 .18 | On montre le suspect | Une cellule dendritique apporte un morceau du microbe dans le ganglion.
= Antigène : morceau que les lymphocytes reconnaissent.
.18 .36 | On trouve la bonne clé | Parmi des millions, quelques-uns correspondent. Eux seuls sont activés.
= Sélection clonale : seuls les lymphocytes qui reconnaissent l’antigène se multiplient.
# La production
.36 .54 | On fait des copies | Un chef d’orchestre, le lymphocyte T CD4, donne le signal. Le lymphocyte choisi se multiplie.
> Cela demande plusieurs jours.
.54 .88 | Les B font des anticorps | Ils se collent au microbe, le bloquent et le signalent aux phagocytes.
= Plasmocyte : lymphocyte B devenu usine à anticorps.
grippe .48 1 m | Les T CD8 tuent | Un anticorps ne peut rien contre un virus déjà caché dans une cellule. Les T CD8 détruisent cette cellule.
# La mémoire
anticorps .88 1 | Des années après | Des cellules mémoire restent. La fois suivante, la réponse est plus rapide et plus forte.
# Quand elle se trompe
vih .28 .62 m | Sans chef d’orchestre | Le VIH détruit les T CD4. Toute la défense se désorganise.
diabete-1 .18 .44 m | Contre soi | Un mauvais tri, et les lymphocytes attaquent le corps. Ici, les cellules qui font l’insuline.
= Maladie auto-immune : maladie où les défenses attaquent le corps.
allergie .16 .6 m | Contre l’inoffensif | Dans l’allergie, elles visent un grain de pollen.
R Des millions de lymphocytes existent déjà > L’antigène sélectionne les bons > Les T CD4 donnent le signal > Ils se multiplient > Anticorps et T CD8 éliminent > Des cellules mémoire restent
@1-immunite-sante
I Puisque nos défenses ont une mémoire, on peut leur montrer l’ennemi à l’avance. C’est toute l’idée du vaccin.
# D’abord, la première fois
vaccination 0 .18 c | Un ennemi sans danger | On injecte un microbe tué, affaibli, un morceau, ou la recette de ce morceau.
= Vaccin : préparation qui entraîne les défenses sans donner la maladie.
.18 .46 m | La réponse est lente | Les bons lymphocytes sont trouvés, puis multipliés. Des anticorps apparaissent, en quantité modérée.
= Adjuvant : produit ajouté au vaccin pour réveiller l’immunité innée.
> Sans cette première alerte, les lymphocytes réagiraient peu.
.46 .62 m | La mémoire s’installe | Les anticorps baissent, les cellules mémoire restent. Un rappel en augmente le nombre et la durée.
# Le jour venu
.62 1 m | La réponse est immédiate | Le vrai microbe est éliminé avant de rendre malade, ou la maladie est bien plus légère.
# Se protéger les uns les autres
epidemie 0 .84 | Une chaîne qui se casse | Un malade entouré de personnes protégées ne contamine presque personne.
= Immunité de groupe : protection de tous quand assez de personnes sont immunisées.
> Pour la rougeole, très contagieuse, il en faut environ 95 sur 100.
grippe .14 .48 m | Pourquoi tous les ans ? | Le virus de la grippe change souvent d’apparence. Il faut mettre à jour la photo.
# Se servir des anticorps
anticorps .72 .88 | Des anticorps sur commande | Au laboratoire, on en fabrique tous identiques, contre une cible choisie : une tumeur, une inflammation.
= Anticorps monoclonal : anticorps produit en grande quantité, tous identiques.
cancer .86 1 | Lever le frein | Certaines tumeurs endorment les lymphocytes. Une immunothérapie les réveille.
R On montre un antigène sans danger > Les lymphocytes se multiplient > Une mémoire reste > Le vrai microbe arrive > La réponse est immédiate > Si beaucoup sont vaccinés, tous sont protégés
@1-temperature
I Un corps humain chauffe comme une vieille ampoule de 100 watts. Alors pourquoi reste-t-il à 37 °C ?
# D’abord, d’où vient la chaleur
energie-muscle .4 1 | De nos cellules | Elles brûlent des nutriments pour vivre. Une grande partie de l’énergie part en chaleur.
= Puissance thermique : chaleur libérée chaque seconde. Au repos, environ 100 watts.
> Sans perte, le corps chaufferait sans fin.
# Où elle va
temperature .18 .34 m | Elle s’échappe par la peau | Le sang amène la chaleur en surface. Elle part vers l’air, plus frais.
= Rayonnement, convection, conduction : trois façons de céder de la chaleur sans perdre d’eau.
.34 .52 m | La sueur | En s’évaporant, l’eau emporte beaucoup de chaleur. C’est le seul moyen quand l’air est plus chaud que nous.
= Évaporation : passage de l’eau liquide à la vapeur. Elle absorbe de la chaleur.
# L’équilibre
0 .18 c | Autant produite, autant perdue | Le corps fabrique de la chaleur et en perd sans arrêt. Si les deux sont égales, la température ne bouge pas.
= Bilan thermique : comparaison entre la chaleur produite et la chaleur perdue.
> C’est un compte : si l’un des deux change, il faut corriger l’autre.
# Qui règle ?
effort .4 .88 | On court | Les muscles produisent jusqu’à dix fois plus de chaleur. Le corps ouvre les vaisseaux de la peau et transpire.
temperature .52 .68 m | Il fait froid | Les vaisseaux de la peau se serrent : on perd moins.
.68 .84 c | Cela ne suffit pas | On frissonne. Les muscles se contractent sans bouger le corps, et produisent de la chaleur.
> Un manteau, lui, ne chauffe pas. Il ralentit seulement les pertes.
# Quand le réglage change
.84 1 c | La fièvre | Le thermostat du cerveau monte exprès. Le corps se réchauffe pour gêner les microbes.
= Hypothalamus : zone du cerveau qui sert de thermostat.
R Les cellules produisent de la chaleur > Le corps en perd par la peau et la sueur > Si les deux sont égales, il reste à 37 °C > Trop chaud : il perd plus > Trop froid : il perd moins et produit plus
@1-audition
I Une corde de guitare vibre. Une fraction de seconde plus tard, vous entendez une note. Que s’est-il passé ?
# D’abord, une vibration
son 0 .2 | L’air tremble | La corde pousse l’air, qui pousse l’air voisin. L’onde entre dans votre oreille et arrive sur une membrane.
= Tympan : fine membrane qui vibre avec le son.
= Fréquence : nombre de vibrations par seconde, en hertz. Plus elle est grande, plus le son est aigu.
# L’oreille moyenne amplifie
.2 .48 | Trois petits os | Ils transmettent la vibration et augmentent la pression.
> C’est indispensable : derrière, il y a du liquide, plus difficile à faire bouger que l’air.
= Osselets : les trois petits os de l’oreille, marteau, enclume et étrier.
# L’oreille interne trie
.48 .78 | Un clavier enroulé | Dans un organe en spirale, une vague court. Les sons aigus font vibrer l’entrée, les graves le fond.
= Cochlée : organe en spirale qui trie les sons et les transforme en message.
surdite-bruit .1 .22 m | Des cils se penchent | À l’endroit qui vibre, des cellules à cils créent un message nerveux.
= Cellule ciliée : cellule de l’oreille qui transforme la vibration en message.
# Le cerveau écoute
son .78 1 | Le message monte | Il suit le nerf jusqu’au cerveau. Des zones différentes reconnaissent la parole, la mélodie, le rythme.
> On entend de 20 à 20 000 hertz environ. En vieillissant, on perd d’abord les aigus.
# À protéger
surdite-bruit .22 .8 m | Trop fort, trop longtemps | Les cils se cassent. Ces cellules ne sont jamais remplacées.
> Un sifflement après un concert est un signal de souffrance. S’il dure plus d’une nuit, il faut consulter vite.
.8 1 c | Trois réflexes | Baisser le son, s’éloigner, faire des pauses.
R L’air vibre > Le tympan et les osselets transmettent > Une vague court dans la cochlée > Chaque note a sa place > Des cils créent un message > Le cerveau reconnaît le son
`
