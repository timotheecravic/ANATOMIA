/** SVT, première : spécialité et enseignement scientifique. Format décrit dans lire.ts. */
export default `
@1-divisions
E Un chromosome a une chromatide avant la réplication, puis deux chromatides identiques.
E La mitose donne deux cellules filles avec le même caryotype et la même information que la cellule de départ.
E Ses phases : prophase, métaphase, anaphase, télophase. En anaphase, les chromatides se séparent.
E La méiose, deux divisions après une seule réplication, donne quatre cellules haploïdes.
E La première division sépare les chromosomes homologues ; la seconde sépare les chromatides.
E Le cycle cellulaire comporte G1, S, G2 et la mitose. La quantité d’ADN double en phase S.
V Diploïde=Qui possède ses chromosomes par paires, noté 2n. Chez l’humain, 2n = 46.
V Haploïde=Qui possède un seul chromosome de chaque paire, noté n. Un gamète humain a n = 23.
V Chromatide=Chacun des deux filaments identiques d’un chromosome dupliqué.
V Homologues=Chromosomes d’une même paire, qui portent les mêmes gènes mais parfois des allèles différents.
V Centromère=Zone où les deux chromatides restent attachées.
V Interphase=Période entre deux divisions : phases G1, S et G2.
V Clone=Ensemble de cellules génétiquement identiques, issues de mitoses.
C Suivre un chromosome dans « Division cellulaire », puis dans « La méiose ». Noter à chaque étape le nombre de chromosomes et de chromatides.
C Tracer l’évolution de la quantité d’ADN par cellule pendant un cycle suivi d’une méiose.
X La méiose est une mitose faite deux fois.=Non : la première division sépare des chromosomes entiers, pas des chromatides, et il n’y a pas de réplication entre les deux.
Q Une cellule 2n = 46 fait une mitose. Que contiennent les cellules filles ?|46 chromosomes chacune|23 chromosomes chacune|92 chromosomes chacune|La mitose conserve le nombre de chromosomes.
Q Que sépare la première division de méiose ?|Les chromosomes homologues|Les chromatides|Les brins d’ADN|Chaque cellule reçoit un chromosome de chaque paire, encore à deux chromatides.
Q Pendant quelle phase l’ADN est-il répliqué ?|S|G1|Mitose|S comme synthèse : la quantité d’ADN double.
Q En métaphase de mitose, où sont les chromosomes ?|Alignés au milieu de la cellule|Dans le noyau|Aux deux pôles|Ils forment la plaque équatoriale avant la séparation des chromatides.
Q Combien de cellules donne une méiose complète ?|Quatre|Deux|Huit|Chez l’homme, quatre spermatozoïdes ; chez la femme, un seul gros ovocyte et de petites cellules qui dégénèrent.
Q Après la phase S, combien de chromatides possède chaque chromosome ?|Deux|Une|Quatre|Elles sont identiques, aux erreurs de copie près.
@1-replication
E La réplication copie tout l’ADN avant une division. Elle a lieu en phase S.
E Les deux brins se séparent ; chacun sert de matrice. A s’apparie avec T, C avec G.
E L’ADN polymérase assemble les nucléotides le long du brin matrice.
E Chaque nouvelle molécule contient un brin ancien et un brin neuf : la réplication est semi-conservative.
E Meselson et Stahl l’ont montré en 1958, avec des bactéries cultivées sur de l’azote lourd puis léger.
E La PCR utilise le même principe au laboratoire, pour multiplier un fragment d’ADN.
V Semi-conservative=Qui conserve un brin ancien dans chaque molécule fille.
V ADN polymérase=Enzyme qui fabrique un brin d’ADN complémentaire du brin matrice.
V Matrice=Brin qui sert de modèle.
V Complémentarité=Association obligée des bases : A avec T, C avec G.
V Œil de réplication=Zone où la double hélice est ouverte et copiée dans les deux sens.
V PCR=Technique qui multiplie un fragment d’ADN par cycles de température.
C Prévoir les bandes obtenues par Meselson et Stahl après une, puis deux générations, si la réplication était conservative.
C Calculer le nombre de molécules après 30 cycles de PCR à partir d’une seule.
X La réplication fabrique deux molécules entièrement neuves.=Chaque molécule garde un brin de l’ancienne.
Q Pourquoi parle-t-on de réplication semi-conservative ?|Chaque molécule fille garde un brin ancien|La moitié des gènes est copiée|Un brin sur deux est détruit|C’est ce que montrent les bandes intermédiaires de Meselson et Stahl.
Q Quelle est la copie du brin ATTCG ?|TAAGC|ATTCG|UAAGC|A donne T, T donne A, C donne G. L’uracile appartient à l’ARN.
Q Quelle enzyme assemble les nucléotides ?|L’ADN polymérase|L’amylase|L’hémoglobine|Elle vérifie aussi la plupart de ses ajouts.
Q Après une génération sur azote léger, quelle densité ont observé Meselson et Stahl ?|Une seule bande, intermédiaire|Deux bandes, lourde et légère|Une bande légère|Cela élimine le modèle conservatif.
Q Combien de copies obtient-on après 10 cycles de PCR, à partir d’une molécule ?|1 024|20|100|Le nombre double à chaque cycle : 2 puissance 10.
Q À quel moment la réplication a-t-elle lieu ?|Avant la division, en phase S|Pendant la métaphase|Après la division seulement|Il faut deux chromatides à partager.
@1-mutations
E Une mutation est une modification de la séquence de l’ADN : substitution, insertion ou délétion.
E Elle peut apparaître spontanément, lors de la réplication, ou être provoquée par des agents mutagènes : ultraviolets, tabac, rayons ionisants.
E Des enzymes réparent la plupart des lésions. Une réparation manquée ou incorrecte laisse une mutation à la division suivante.
E Dans une cellule du corps, la mutation est transmise au clone issu de cette cellule. Dans un gamète, elle peut l’être à l’enfant.
E Les mutations sont rares et aléatoires. Elles sont à l’origine de tous les allèles, donc de la diversité.
V Substitution=Remplacement d’un nucléotide par un autre.
V Délétion=Perte d’un ou de plusieurs nucléotides.
V Insertion=Ajout d’un ou de plusieurs nucléotides.
V Agent mutagène=Facteur qui augmente la fréquence des mutations.
V Mutation somatique=Mutation d’une cellule du corps, non transmise à la descendance.
V Mutation germinale=Mutation d’une cellule à l’origine des gamètes, transmissible.
V Polymorphisme=Existence de plusieurs allèles fréquents d’un même gène dans une population.
C Exposer des levures à des ultraviolets pendant des durées croissantes, compter les colonies et les mutants. Prévoir l’allure des deux courbes.
C Tester les trois types de mutation dans l’animation et relever leur effet sur la protéine.
X Les mutations apparaissent pour s’adapter.=Elles se produisent au hasard. Le milieu trie ensuite celles qui sont avantageuses.
Q Quelle mutation décale toute la lecture du message ?|Une délétion d’un nucléotide|Une substitution|Une mutation silencieuse|Le message se lit par trois : tout ce qui suit est décalé.
Q Quand une mutation est-elle transmise aux enfants ?|Si elle touche les cellules à l’origine des gamètes|Si elle touche la peau|Toujours|Une mutation somatique disparaît avec la personne.
Q Pourquoi les ultraviolets sont-ils dangereux ?|Ils provoquent des lésions de l’ADN|Ils refroidissent la peau|Ils bloquent la vitamine D|Des réparations manquées laissent des mutations et augmentent le risque de cancer de la peau.
Q Que font les enzymes de réparation ?|Elles reconnaissent et corrigent des lésions de l’ADN|Elles copient tout le génome|Elles fabriquent des protéines|Leur défaut entraîne une fréquence élevée de cancers.
Q Quelle est la conséquence d’une substitution silencieuse ?|La protéine est inchangée|La protéine est plus courte|La cellule meurt|Plusieurs codons désignent le même acide aminé.
Q D’où viennent les nouveaux allèles ?|Des mutations|De la fécondation|De la digestion|Le brassage crée de nouvelles combinaisons d’allèles, pas de nouveaux allèles.
@1-genome-humain
E On sait lire la séquence complète d’un génome : environ 3 milliards de paires de nucléotides pour un lot de chromosomes humains.
E Deux personnes prises au hasard ont plus de 99 % de leur séquence en commun. La diversité est surtout à l’intérieur des populations.
E Comparer des génomes permet de retracer des parentés et des migrations. Notre espèce a son origine en Afrique.
E Des croisements ont eu lieu avec Néandertal : les populations non africaines en gardent environ 1 à 2 % d’ADN.
E Certains allèles ont été favorisés par la sélection naturelle : digestion du lactose à l’âge adulte, résistance au paludisme chez les porteurs d’un allèle de la drépanocytose.
E Le génome d’une personne peut aussi l’identifier ou révéler des risques. Son usage est encadré par la loi.
V Génome=Ensemble de l’information génétique d’un organisme.
V Séquençage=Lecture de l’ordre des nucléotides de l’ADN.
V Sélection naturelle=Reproduction plus fréquente des individus avantagés par un caractère héréditaire dans un milieu.
V Dérive génétique=Variation au hasard de la fréquence des allèles.
V Ancêtre commun=Individu dont descendent plusieurs autres.
V SNP=Position du génome où un nucléotide varie d’une personne à l’autre.
C Superposer une carte du paludisme et une carte de l’allèle HbS, puis proposer une explication.
C Comparer trois séquences courtes et construire l’arbre de parenté le plus simple.
X Il existe des races humaines génétiques.=La diversité est continue et surtout interne aux populations. Elle ne permet pas de découper l’humanité en races.
Q Quelle part de leur séquence d’ADN deux humains partagent-ils ?|Plus de 99 %|Environ 50 %|Environ 10 %|Les différences portent sur quelques millions de positions.
Q Pourquoi l’allèle HbS est-il fréquent dans des régions à paludisme ?|En un seul exemplaire, il protège des formes graves|Il attire les moustiques|Il est apparu à cause du climat|Les porteurs survivent mieux : la sélection maintient l’allèle.
Q Que digère la lactase, active chez certains adultes ?|Le sucre du lait|L’amidon|Les graisses|L’allèle qui la maintient active a été favorisé dans des populations d’éleveurs.
Q D’où vient l’ADN de Néandertal présent chez certains humains actuels ?|De croisements anciens|D’une contamination récente|D’une erreur de réplication|Les deux groupes se sont croisés il y a environ 50 000 ans.
Q Qu’est-ce que la dérive génétique ?|Une variation au hasard des fréquences d’allèles|Une mutation dirigée|Un vieillissement de l’ADN|Elle est plus forte dans les petites populations.
Q Où se trouve l’origine de notre espèce ?|En Afrique|En Europe|En Océanie|Les fossiles et les génomes concordent.
@1-expression
E Un gène est transcrit en ARN pré-messager dans le noyau, puis épissé en ARN messager, qui passe dans le cytoplasme.
E Un même ARN pré-messager peut donner plusieurs ARN messagers : c’est l’épissage alternatif.
E L’ARN messager est traduit en protéine par les ribosomes. Trois nucléotides, un codon, désignent un acide aminé.
E Le code génétique est universel, à de rares exceptions près. Il est redondant : 61 codons pour 20 acides aminés, et 3 codons stop.
E La séquence d’acides aminés détermine la forme de la protéine, donc sa fonction.
E Le phénotype dépend des gènes exprimés et de l’environnement.
V Transcription=Synthèse d’un ARN complémentaire d’un brin d’ADN.
V Traduction=Assemblage des acides aminés dans l’ordre indiqué par l’ARN messager.
V Codon=Groupe de trois nucléotides de l’ARN messager.
V Exon=Partie de l’ARN pré-messager conservée dans l’ARN messager.
V Intron=Partie éliminée lors de l’épissage.
V Ribosome=Structure qui lit l’ARN messager et assemble la protéine.
V Protéome=Ensemble des protéines d’une cellule à un moment donné.
C Traduire à la main une courte séquence d’ARN messager avec le tableau du code génétique, puis introduire une mutation.
C Relier les trois échelles du phénotype de la drépanocytose : molécule, globule rouge, personne.
X Un gène donne une seule protéine.=L’épissage alternatif permet à un gène d’en donner plusieurs.
Q Où a lieu la traduction ?|Dans le cytoplasme, sur les ribosomes|Dans le noyau|Dans le sang|Chez les eucaryotes, la transcription a lieu dans le noyau, la traduction en dehors.
Q Quel ARN correspond au brin d’ADN transcrit TACGGA ?|AUGCCU|TACGGA|ATGCCT|L’ARN contient de l’uracile à la place de la thymine.
Q Combien d’acides aminés code un ARN messager de 30 nucléotides lus en codons, sans codon stop ?|10|30|90|Trois nucléotides par acide aminé.
Q Pourquoi dit-on que le code est redondant ?|Plusieurs codons désignent le même acide aminé|Il est répété sur chaque chromosome|Il change d’une espèce à l’autre|C’est pourquoi certaines substitutions sont silencieuses.
Q Que permet l’épissage alternatif ?|Obtenir plusieurs protéines à partir d’un gène|Réparer l’ADN|Doubler les chromosomes|On assemble des combinaisons d’exons différentes.
Q Quel est l’effet d’une mutation qui crée un codon stop ?|La protéine est plus courte|La protéine est plus longue|Aucun effet possible|Elle est le plus souvent non fonctionnelle.
@1-enzymes
E Une enzyme est un catalyseur biologique : elle accélère une réaction sans être consommée.
E Elle reconnaît un substrat précis grâce à son site actif, dont la forme est complémentaire : c’est la spécificité de substrat.
E Elle ne réalise qu’un type de réaction : c’est la spécificité d’action.
E Son activité dépend de la température et du pH. Une chaleur excessive la dénature.
E La vitesse augmente avec la concentration en substrat, puis plafonne quand toutes les enzymes sont occupées.
E L’équipement en enzymes d’une cellule dépend des gènes qu’elle exprime : il marque sa spécialisation.
V Catalyseur=Espèce qui accélère une réaction et se retrouve intacte à la fin.
V Substrat=Molécule sur laquelle agit une enzyme.
V Site actif=Zone de l’enzyme qui fixe le substrat et réalise la réaction.
V Complexe enzyme-substrat=Association temporaire de l’enzyme et de son substrat.
V Dénaturation=Perte de la forme, donc de la fonction, d’une protéine.
V Vitesse initiale=Vitesse au début de la réaction, quand le substrat n’est pas encore épuisé.
C Suivre l’hydrolyse de l’amidon par l’amylase à 4, 37 et 90 °C avec l’eau iodée. Prévoir le résultat à l’aide de la courbe de l’animation.
C Tracer la vitesse initiale en fonction de la concentration en substrat et interpréter le plateau.
X Le froid détruit les enzymes.=Il les ralentit. Elles retrouvent leur activité au réchauffement. C’est la forte chaleur qui les déforme.
Q Qu’est-ce que le site actif ?|La zone où le substrat se fixe et réagit|Le lieu de fabrication de l’enzyme|Le noyau de la cellule|Sa forme ne convient qu’à certaines molécules.
Q Pourquoi la vitesse plafonne-t-elle quand le substrat augmente ?|Toutes les enzymes sont occupées|Le substrat devient toxique|La température baisse|On parle de saturation.
Q Que se passe-t-il à 90 °C pour la plupart des enzymes humaines ?|Elles sont dénaturées|Elles vont dix fois plus vite|Elles se multiplient|Leur site actif est déformé, souvent pour toujours.
Q Une enzyme est-elle consommée par la réaction ?|Non|Oui|Une fois sur deux|Une petite quantité suffit à transformer beaucoup de substrat.
Q Quel est le pH idéal de la pepsine ?|Très acide, vers 2|Neutre|Très basique|Elle agit dans l’estomac.
Q Pourquoi l’amylase ne digère-t-elle pas la cellulose ?|Sa forme ne convient pas à ce substrat|La cellulose n’est pas une molécule|Elle est trop froide|C’est la spécificité de substrat, même si les deux sont faites de glucoses.
@1-maladies-genetiques
E Une maladie monogénique est liée à la mutation d’un seul gène : mucoviscidose, drépanocytose, myopathie de Duchenne.
E Les symptômes se comprennent en reliant le gène, la protéine, la cellule, l’organe et la personne.
E Pour une maladie récessive, il faut deux allèles mutés. Deux parents porteurs ont un risque de 1 sur 4 à chaque grossesse.
E Une maladie liée au chromosome X touche surtout les garçons, qui n’en ont qu’un.
E L’arbre généalogique et les tests génétiques permettent d’évaluer un risque.
E Les traitements progressent : corriger la protéine, soulager les symptômes, apporter un gène fonctionnel.
V Récessif=Se dit d’un allèle qui ne s’exprime que s’il est présent en deux exemplaires.
V Dominant=Se dit d’un allèle qui s’exprime même en un seul exemplaire.
V Hétérozygote=Qui possède deux allèles différents d’un gène.
V Homozygote=Qui possède deux allèles identiques d’un gène.
V Porteur sain=Personne qui a un allèle muté récessif, sans être malade.
V Thérapie génique=Traitement qui apporte ou corrige un gène dans des cellules.
V Dépistage néonatal=Recherche de maladies rares à partir d’une goutte de sang, quelques jours après la naissance.
C À partir d’un arbre généalogique de mucoviscidose, calculer le risque pour un couple dont chacun a une fratrie touchée.
C Relier les échelles pour la mucoviscidose : canal chlore, mucus, bronches, infections.
X Si le risque est de 1 sur 4 et que le premier enfant est malade, les trois suivants seront sains.=Le hasard n’a pas de mémoire : le risque reste de 1 sur 4 à chaque grossesse.
Q Deux parents porteurs sains d’un allèle récessif : quelle est la probabilité d’un enfant malade ?|1 sur 4|1 sur 2|Certaine|Il reçoit l’allèle muté de chacun, soit une fois sur deux multipliée par une fois sur deux.
Q Quelle protéine est touchée dans la mucoviscidose ?|Le canal chlore CFTR|L’hémoglobine|La dystrophine|Le mucus devient épais et bouche les bronches et les canaux du pancréas.
Q Pourquoi la myopathie de Duchenne touche-t-elle surtout les garçons ?|Le gène est sur le chromosome X et ils n’en ont qu’un|Ils font plus de sport|Le gène est sur le chromosome Y|Chez les filles, l’autre X compense le plus souvent.
Q Que signifie hétérozygote ?|Avoir deux allèles différents|Avoir deux allèles identiques|Avoir un chromosome en trop|Pour une maladie récessive, l’hétérozygote est porteur sain.
Q Quel examen est proposé à tous les nouveau-nés en France ?|Une goutte de sang pour dépister des maladies rares|Un séquençage complet du génome|Une radiographie|La mucoviscidose et la drépanocytose en font partie.
Q Que cherche à faire une thérapie génique ?|Apporter ou corriger un gène dans des cellules|Supprimer tous les gènes|Remplacer le sang par du plasma|Elle existe déjà pour quelques maladies du sang, de l’œil ou du muscle.
@1-multifactoriel
E La plupart des maladies fréquentes dépendent de plusieurs gènes et du mode de vie : on les dit multifactorielles.
E C’est le cas du diabète de type 2 et des maladies cardiovasculaires.
E Certains allèles augmentent le risque sans rendre la maladie certaine.
E Le tabac, la sédentarité, l’alimentation, l’âge et l’hypertension sont des facteurs de risque.
E L’épidémiologie mesure ces risques en comparant de grands groupes de personnes.
E Agir sur les facteurs modifiables réduit fortement le risque, même avec des antécédents familiaux.
V Multifactoriel=Dû à la combinaison de plusieurs causes, génétiques et environnementales.
V Allèle de prédisposition=Allèle qui augmente la probabilité d’avoir une maladie.
V Facteur de risque=Élément associé à une probabilité plus élevée de maladie.
V Risque relatif=Rapport entre le risque d’un groupe exposé et celui d’un groupe non exposé.
V Épidémiologie=Étude de la fréquence des maladies et de leurs facteurs dans une population.
V Cohorte=Groupe de personnes suivi dans le temps.
C Calculer un risque relatif à partir d’un tableau fumeurs et non-fumeurs, malades et non-malades.
C Classer les facteurs de risque de l’infarctus en modifiables et non modifiables.
X C’est de famille, on n’y peut rien.=Une prédisposition n’est pas une fatalité : le mode de vie change beaucoup le risque.
Q Qu’est-ce qu’une maladie multifactorielle ?|Une maladie qui dépend de plusieurs gènes et de l’environnement|Une maladie due à un seul gène|Une maladie contagieuse|Diabète de type 2, asthme et infarctus en sont des exemples.
Q Un risque relatif de 2 signifie :|Le groupe exposé a deux fois plus de risque|2 % des gens sont malades|Deux gènes sont en cause|Il compare deux groupes ; il ne donne pas le risque absolu.
Q Quel facteur de risque peut-on modifier ?|Le tabac|L’âge|Les gènes hérités|Arrêter de fumer réduit rapidement le risque d’infarctus.
Q Que se passe-t-il dans le diabète de type 2 ?|Les cellules répondent mal à l’insuline|Le corps fabrique trop de globules rouges|Les défenses détruisent le pancréas en quelques semaines|La destruction par les défenses correspond au diabète de type 1.
Q À quoi sert une cohorte ?|À suivre des personnes dans le temps pour mesurer des risques|À fabriquer un vaccin|À séparer des chromosomes|On compare ensuite les personnes exposées et non exposées.
Q Un allèle de prédisposition rend-il malade à coup sûr ?|Non, il augmente la probabilité|Oui, toujours|Oui, après 18 ans|D’autres gènes et le mode de vie interviennent.
@1-cancer
E Un cancer commence par des mutations dans une cellule du corps, qui échappe alors au contrôle des divisions.
E Il faut en général plusieurs mutations successives. C’est pourquoi le risque augmente avec l’âge.
E Certains gènes accélèrent la division, d’autres la freinent, comme TP53. Leur dérèglement favorise la tumeur.
E La cellule forme un clone, la tumeur attire des vaisseaux, puis des cellules peuvent migrer : ce sont les métastases.
E Des agents augmentent le risque : tabac, alcool, ultraviolets, certains virus comme les papillomavirus.
E Prévenir, vacciner et dépister tôt sauve des vies.
V Tumeur=Amas de cellules issu d’une multiplication anormale. Elle peut être bénigne ou maligne.
V Métastase=Tumeur formée à distance par des cellules cancéreuses qui ont migré.
V Oncogène=Gène dont l’activité excessive pousse la cellule à se diviser.
V Gène suppresseur de tumeur=Gène qui freine la division ou élimine les cellules abîmées, comme TP53.
V Agent cancérogène=Facteur qui augmente le risque de cancer.
V Dépistage=Recherche d’une maladie avant l’apparition de symptômes.
C Dans « Cancer : du gène à la tumeur », placer sur une frise les mutations, le clone, les vaisseaux et les métastases.
C Comparer l’effet de la prévention, du vaccin contre les papillomavirus et du dépistage sur la mortalité.
X Le cancer est contagieux.=Non. Certains virus transmissibles augmentent le risque, mais le cancer lui-même ne se transmet pas ainsi.
Q Pourquoi le risque de cancer augmente-t-il avec l’âge ?|Les mutations s’accumulent dans les cellules|Les chromosomes disparaissent|Le sang vieillit|Il faut en général plusieurs mutations dans la même lignée de cellules.
Q Quel est le rôle normal de TP53 ?|Freiner la division des cellules à l’ADN abîmé|Fabriquer l’insuline|Accélérer la mitose|Il est muté dans environ la moitié des cancers.
Q Qu’est-ce qu’une métastase ?|Une tumeur à distance, formée par des cellules qui ont migré|Une tumeur bénigne|Un globule blanc|Les cellules voyagent par le sang ou la lymphe.
Q Quel vaccin prévient des cancers ?|Celui contre les papillomavirus|Celui contre le tétanos|Celui contre la grippe|Il protège surtout du cancer du col de l’utérus et d’autres cancers liés à ces virus.
Q Quel est le premier facteur de risque évitable de cancer en France ?|Le tabac|Le café|Les écrans|Il est en cause dans de nombreux cancers, pas seulement celui du poumon.
Q Une mutation somatique cancéreuse est-elle transmise aux enfants ?|Non|Oui, toujours|Oui, par la mère|Seules les mutations des cellules à l’origine des gamètes le sont.
@1-resistances
E Des mutations apparaissent au hasard dans les populations de bactéries, sans lien avec l’antibiotique.
E L’antibiotique élimine les bactéries sensibles et laisse les résistantes se multiplier : c’est une sélection naturelle.
E Les bactéries échangent aussi des gènes de résistance, notamment par des plasmides.
E L’usage excessif d’antibiotiques, chez l’humain et en élevage, accélère le phénomène.
E Un antibiogramme montre quels antibiotiques agissent encore.
E Utiliser les antibiotiques à bon escient, vacciner et prévenir les infections limite la résistance.
V Antibiogramme=Test qui mesure l’effet de plusieurs antibiotiques sur une bactérie.
V Plasmide=Petite molécule d’ADN circulaire, transmissible entre bactéries.
V Souche=Population de bactéries issues d’une même cellule.
V Sélection=Tri par le milieu des individus porteurs d’un caractère avantageux.
V Antibiotique=Substance qui tue des bactéries ou bloque leur multiplication.
V Transfert horizontal=Passage de gènes entre individus sans lien de parenté direct.
C Lire un antibiogramme : mesurer les diamètres et choisir un antibiotique efficace.
C Commenter la courbe de l’animation « Antibiotiques et résistance » : pourquoi les résistantes n’augmentent-elles qu’après le traitement ?
X C’est le corps qui devient résistant à l’antibiotique.=Ce sont les bactéries qui résistent, pas la personne.
Q D’où vient une résistance ?|D’une mutation au hasard ou d’un gène reçu|De l’effort de la bactérie pour s’adapter|De la personne malade|L’antibiotique ne la crée pas : il la sélectionne.
Q Que montre un grand cercle sans bactéries autour d’un disque d’antibiotique ?|La bactérie est sensible|La bactérie est résistante|L’antibiotique est périmé|La zone sans bactéries se compare à un diamètre de référence.
Q Qu’est-ce qu’un plasmide ?|Un petit ADN circulaire échangeable|Un globule du sang|Une paroi de bactérie|Il peut porter plusieurs gènes de résistance.
Q Pourquoi ne pas prendre d’antibiotique contre un rhume ?|Il est dû à un virus|Le rhume est trop court|Les antibiotiques donnent de la fièvre|L’antibiotique serait inutile et sélectionnerait des bactéries résistantes.
Q Quel usage favorise la résistance ?|Des antibiotiques trop fréquents ou mal pris|Le lavage des mains|La vaccination|Plus ils sont utilisés, plus les résistantes sont avantagées.
Q Quel mécanisme de l’évolution est ici à l’œuvre ?|La sélection naturelle|La fécondation|La méiose|Les bactéries résistantes laissent plus de descendants en présence d’antibiotique.
@1-immunite-innee
E L’immunité innée existe dès la naissance. Elle agit en quelques minutes à quelques heures, sans apprentissage.
E Des cellules sentinelles, macrophages et cellules dendritiques, reconnaissent des motifs communs à de nombreux microbes.
E Elles libèrent des médiateurs chimiques, qui dilatent les vaisseaux et attirent d’autres globules blancs : c’est l’inflammation.
E Ses signes : rougeur, chaleur, gonflement, douleur.
E Les phagocytes ingèrent et digèrent les microbes.
E Les cellules dendritiques portent des fragments aux ganglions et préparent l’immunité adaptative.
E Les anti-inflammatoires réduisent ces signes, sans éliminer le microbe.
V Inflammation=Réaction locale et rapide à une agression : infection, blessure.
V Phagocytose=Ingestion et digestion d’un élément étranger par une cellule.
V Médiateur chimique=Molécule libérée par une cellule, qui agit sur des cellules proches.
V Cytokine=Médiateur qui coordonne les cellules de défense.
V Récepteur de l’immunité innée=Molécule qui reconnaît des motifs communs à beaucoup de microbes.
V Cellule dendritique=Cellule sentinelle qui présente des fragments de microbes aux lymphocytes.
V CMH=Molécules qui présentent des fragments de protéines à la surface des cellules.
C Annoter les quatre signes de l’inflammation sur l’animation et relier chacun à sa cause.
C Comparer l’inflammation d’une plaie infectée et celle d’une entorse : quel est le point commun ?
X L’inflammation est une maladie.=C’est une réaction utile de défense et de réparation. Elle devient nuisible si elle dure ou s’emballe.
Q Pourquoi une zone enflammée est-elle rouge et chaude ?|Les vaisseaux se dilatent et le sang afflue|Les microbes sont rouges|La peau brûle|Des médiateurs, comme l’histamine, dilatent les vaisseaux.
Q Quelle cellule fait le lien avec l’immunité adaptative ?|La cellule dendritique|Le globule rouge|La plaquette|Elle migre vers le ganglion et présente des fragments du microbe.
Q L’immunité innée demande-t-elle un apprentissage ?|Non|Oui, plusieurs semaines|Oui, un vaccin|Elle est opérationnelle dès la naissance.
Q Que reconnaissent les récepteurs de l’immunité innée ?|Des motifs communs à de nombreux microbes|Un seul microbe précis|Les anticorps uniquement|La reconnaissance très précise est l’affaire des lymphocytes.
Q Quel est l’effet d’un anti-inflammatoire ?|Il réduit la douleur et le gonflement|Il tue les bactéries|Il crée une mémoire|Il peut même masquer une infection : on ne le prend pas sans avis.
Q Quelle est la première étape de la phagocytose ?|L’adhésion du microbe à la cellule|La digestion|Le rejet des déchets|Viennent ensuite l’ingestion, la digestion et le rejet.
@1-immunite-adaptative
E L’immunité adaptative est spécifique : elle vise un antigène précis. Elle demande plusieurs jours.
E Le corps possède une immense diversité de lymphocytes, chacun avec un seul type de récepteur, avant toute rencontre.
E L’antigène sélectionne les lymphocytes capables de le reconnaître. Ils se multiplient, puis se spécialisent.
E Les lymphocytes B deviennent des plasmocytes, qui sécrètent des anticorps.
E Les lymphocytes T CD8 deviennent cytotoxiques et tuent les cellules infectées. Les T CD4 coordonnent l’ensemble.
E Des cellules mémoire persistent : la réponse suivante est plus rapide et plus forte.
E Les lymphocytes qui reconnaissent le soi sont en grande partie éliminés. Un défaut de ce tri favorise les maladies auto-immunes.
V Antigène=Élément reconnu par un lymphocyte ou un anticorps.
V Sélection clonale=Choix par l’antigène des seuls lymphocytes capables de le reconnaître.
V Expansion clonale=Multiplication de ces lymphocytes par mitoses.
V Plasmocyte=Lymphocyte B spécialisé dans la sécrétion d’anticorps.
V Lymphocyte T cytotoxique=Lymphocyte qui détruit les cellules infectées ou cancéreuses.
V Lymphocyte T CD4=Lymphocyte qui aide et coordonne les autres. C’est la cible du VIH.
V Auto-immunité=Réaction des défenses contre les propres cellules du corps.
V Répertoire=Ensemble des récepteurs différents portés par les lymphocytes d’une personne.
C Remettre dans l’ordre les étapes de « Anticorps et mémoire » : sélection, multiplication, spécialisation, action, mémoire.
C Prévoir les conséquences de l’infection par le VIH, qui détruit les T CD4, sur les anticorps et sur les cellules tueuses.
X Un lymphocyte fabrique un récepteur adapté au microbe qu’il rencontre.=Le récepteur existait avant. Le microbe sélectionne les lymphocytes qui conviennent.
Q Que devient un lymphocyte B activé ?|Un plasmocyte ou une cellule mémoire|Un globule rouge|Un macrophage|Le plasmocyte sécrète des milliers d’anticorps par seconde.
Q Quelle est la cible principale du VIH ?|Les lymphocytes T CD4|Les globules rouges|Les plaquettes|Sans eux, toute la réponse adaptative s’affaiblit.
Q Comment les T cytotoxiques agissent-ils ?|Ils tuent les cellules infectées|Ils sécrètent des anticorps|Ils digèrent les bactéries libres|Ils reconnaissent un fragment de l’antigène à la surface de la cellule.
Q Pourquoi la seconde réponse est-elle plus rapide ?|Des cellules mémoire sont déjà présentes en nombre|Le microbe est plus faible|Le sang circule plus vite|Elles se multiplient et se spécialisent très vite.
Q Que reconnaît un anticorps ?|Un antigène précis|Tous les microbes|Les vitamines|Sa partie variable est propre à chaque anticorps.
Q Quelle maladie est auto-immune ?|Le diabète de type 1|La grippe|La drépanocytose|Les défenses y détruisent les cellules du pancréas qui fabriquent l’insuline.
@1-immunite-sante
E Vacciner, c’est provoquer une première réponse adaptative et une mémoire, sans la maladie.
E Un vaccin contient un antigène sous une forme inoffensive, souvent avec un adjuvant qui stimule l’immunité innée.
E Le rappel augmente la quantité et la durée des anticorps et des cellules mémoire.
E Au-delà d’une part suffisante de personnes immunisées, le microbe ne circule plus : c’est l’immunité de groupe.
E Des anticorps monoclonaux, tous identiques, sont fabriqués pour traiter des cancers ou des maladies inflammatoires.
E L’immunothérapie des cancers peut aussi lever les freins des lymphocytes T.
V Adjuvant=Substance ajoutée à un vaccin pour renforcer la réponse.
V Rappel=Nouvelle dose de vaccin qui réactive la mémoire.
V Immunité de groupe=Protection indirecte obtenue quand assez de personnes sont immunisées.
V R0=Nombre moyen de personnes contaminées par un malade dans une population non protégée.
V Anticorps monoclonal=Anticorps produit au laboratoire, dirigé contre une seule cible.
V Couverture vaccinale=Part de la population vaccinée.
C Calculer le seuil d’immunité de groupe, 1 moins 1 sur R0, pour R0 = 3 et R0 = 15, puis vérifier avec la simulation.
C Comparer sérothérapie et vaccination : rapidité, durée, utilisation.
X Trop de vaccins affaiblissent les défenses.=Le système immunitaire rencontre chaque jour bien plus d’antigènes que n’en contient l’ensemble des vaccins.
Q Quel est le rôle d’un adjuvant ?|Stimuler la réaction innée pour mieux lancer la réponse|Remplacer l’antigène|Supprimer la douleur|Il attire les cellules sentinelles au point d’injection.
Q Pour un R0 de 4, quel est le seuil d’immunité de groupe ?|75 %|25 %|40 %|1 moins 1/4 = 0,75, si le vaccin est parfaitement efficace.
Q Quelle est la particularité d’un anticorps monoclonal ?|Il vise une seule cible|Il reconnaît tous les cancers|Il est produit par des bactéries de l’intestin|Tous les exemplaires sont identiques.
Q Pourquoi faire un rappel ?|Pour renforcer la mémoire et les anticorps|Pour soigner les effets du premier vaccin|Pour changer de microbe|La seconde réponse est plus forte que la première.
Q Quelle maladie a disparu grâce à la vaccination ?|La variole|La grippe|Le paludisme|L’OMS l’a déclarée éradiquée en 1980.
Q La vaccination protège-t-elle seulement la personne vaccinée ?|Non, elle freine souvent la transmission|Oui|Seulement les animaux|L’effet collectif dépend du vaccin et du microbe.
@1-temperature
E La température du corps reste proche de 37 °C, alors que celle du milieu varie.
E Le corps produit de la chaleur en permanence : la dégradation des nutriments, surtout par la respiration cellulaire, en libère.
E Il en échange avec l’extérieur par rayonnement, convection, conduction et évaporation de la sueur.
E Quand la température est stable, l’énergie libérée compense l’énergie perdue.
E Au repos, un adulte libère une puissance thermique d’environ 100 watts.
E L’hypothalamus règle les pertes et la production : vaisseaux de la peau, sueur, frissons.
V Puissance thermique=Énergie transférée sous forme de chaleur par seconde, en watts.
V Thermolyse=Ensemble des pertes de chaleur du corps.
V Thermogenèse=Production de chaleur par le corps.
V Convection=Transfert de chaleur par un fluide en mouvement, air ou eau.
V Rayonnement=Transfert d’énergie par des ondes, ici dans l’infrarouge.
V Homéostasie=Maintien d’un paramètre du corps autour d’une valeur stable.
C Convertir une dépense quotidienne de 10 000 kilojoules en puissance moyenne et la comparer à 100 watts.
C Schématiser les flux d’énergie par temps froid, puis pendant un effort, à l’aide de « Garder 37 °C ».
X Un manteau produit de la chaleur.=Il ralentit les pertes. C’est le corps qui produit la chaleur.
Q D’où vient la chaleur du corps ?|Des réactions chimiques des cellules|Du Soleil uniquement|Des vêtements|Toute transformation d’énergie dans les cellules en libère une partie sous forme de chaleur.
Q Quelle est la puissance thermique d’un adulte au repos ?|Environ 100 watts|Environ 1 watt|Environ 5 000 watts|Autant qu’une ancienne ampoule électrique.
Q Comment la sueur refroidit-elle le corps ?|En s’évaporant, elle prend de l’énergie à la peau|En étant froide|En bouchant les pores|Dans un air très humide, elle s’évapore mal et refroidit peu.
Q Que font les vaisseaux de la peau quand il fait froid ?|Ils se resserrent|Ils se dilatent|Ils disparaissent|Moins de sang en surface, c’est moins de chaleur perdue.
Q Si la production dépasse les pertes, que devient la température ?|Elle augmente|Elle baisse|Elle reste stable|C’est ce qui se passe au début d’un effort, avant la sueur.
Q Quel organe sert de thermostat ?|L’hypothalamus|Le foie|La peau|Il compare la température à une consigne et commande les réponses.
@1-audition
E Le son est une vibration de l’air. L’oreille externe la canalise jusqu’au tympan.
E Trois petits os, les osselets, transmettent et amplifient la vibration vers la cochlée.
E Dans la cochlée, des cellules ciliées transforment la vibration en message nerveux. Chaque zone répond à certaines fréquences.
E Le nerf auditif conduit le message au cerveau, dont plusieurs aires analysent le son, la musique ou la parole.
E L’oreille humaine perçoit des sons d’environ 20 à 20 000 hertz. Cette étendue diminue avec l’âge.
E Les cellules ciliées sont fragiles et ne repoussent pas. Des sons trop forts causent une perte définitive.
V Fréquence=Nombre de vibrations par seconde, en hertz. Elle fixe la hauteur du son.
V Niveau d’intensité sonore=Grandeur en décibels liée à la force du son.
V Cochlée=Partie de l’oreille interne, enroulée en spirale, qui code les sons.
V Cellule ciliée=Cellule sensible qui transforme une vibration en message nerveux.
V Osselets=Marteau, enclume et étrier, les trois os de l’oreille moyenne.
V Acouphène=Sifflement ou bourdonnement entendu sans source extérieure.
C Chercher la fréquence la plus haute entendue par chaque élève, à faible volume, puis comparer avec un adulte.
C Dans « Entendre un son », comparer la zone de la cochlée qui vibre pour un son grave et pour un son aigu.
X Un acouphène après un concert est sans conséquence.=C’est un signe de souffrance de l’oreille. S’il dure plus d’une nuit, il faut consulter vite.
Q Où la vibration devient-elle un message nerveux ?|Dans la cochlée|Au tympan|Dans le conduit de l’oreille|Les cellules ciliées sont les capteurs.
Q Quel est le domaine audible humain ?|20 à 20 000 hertz|1 à 100 hertz|20 000 à 100 000 hertz|Au-dessus, on parle d’ultrasons ; en dessous, d’infrasons.
Q Quel son fait vibrer la base de la cochlée ?|Un son aigu|Un son grave|Tous les sons de la même façon|Les graves font vibrer surtout le sommet de la spirale.
Q De quoi dépend le danger d’un son ?|De son niveau et de la durée d’écoute|De sa mélodie|Du casque seulement|Trois décibels de plus, c’est deux fois plus d’énergie : la durée sans risque est divisée par deux.
Q Quel est le rôle des osselets ?|Transmettre et amplifier la vibration|Produire du cérumen|Capter la lumière|L’étrier pousse sur l’entrée de l’oreille interne.
Q Les cellules ciliées détruites repoussent-elles ?|Non|Oui, en une semaine|Oui, avant 30 ans|C’est pourquoi la protection est essentielle.
`
