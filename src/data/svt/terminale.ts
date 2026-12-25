/** SVT, terminale spécialité. Format décrit dans lire.ts. */
export default `
@t-genotype
E La reproduction sexuée alterne méiose et fécondation : le caryotype se maintient d’une génération à l’autre.
E Le brassage interchromosomique vient de la répartition au hasard des chromosomes homologues en anaphase de première division.
E Pour 23 paires, cela donne 2 puissance 23, soit plus de 8 millions de gamètes possibles.
E Le brassage intrachromosomique vient des échanges de segments entre homologues, les crossing-over, en prophase de première division.
E La fécondation amplifie cette diversité : chaque cellule-œuf est une combinaison unique d’allèles.
E Des accidents surviennent. Une mauvaise séparation des chromosomes peut donner une trisomie ou une monosomie. Un crossing-over inégal peut dupliquer un gène.
E Les duplications suivies de mutations créent des familles multigéniques, source d’innovation.
V Brassage interchromosomique=Mélange des chromosomes maternels et paternels dans les gamètes.
V Brassage intrachromosomique=Recombinaison d’allèles sur un même chromosome par crossing-over.
V Chiasma=Point de contact visible entre chromosomes homologues appariés.
V Croisement-test=Croisement avec un individu homozygote récessif, qui révèle les gamètes de l’autre parent.
V Gènes liés=Gènes portés par un même chromosome.
V Trisomie=Présence de trois exemplaires d’un chromosome.
V Famille multigénique=Ensemble de gènes issus de duplications d’un gène ancestral.
V Génotype=Ensemble des allèles d’un individu.
C Interpréter un croisement-test : quatre phénotypes en proportions égales, puis deux majoritaires et deux minoritaires. Quels brassages reconnaît-on ?
C Dans « La méiose », faire varier l’appariement et compter les gamètes possibles pour trois paires de chromosomes.
X La trisomie 21 est toujours héritée d’un parent trisomique.=Elle vient presque toujours d’un accident de la méiose, chez un parent au caryotype ordinaire.
Q À quel moment a lieu le brassage intrachromosomique ?|En prophase de première division|En anaphase de seconde division|Pendant la fécondation|Les homologues sont alors appariés et peuvent échanger des segments.
Q Un croisement-test donne quatre phénotypes en proportions égales. Que peut-on en conclure ?|Les deux gènes sont en général sur des chromosomes différents|Les gènes sont très proches sur le même chromosome|Il n’y a pas eu de méiose|Des gènes proches donneraient deux phénotypes majoritaires.
Q Combien de gamètes différents permet le seul brassage interchromosomique chez l’humain ?|Plus de 8 millions|46|Environ 500|2 puissance 23 = 8 388 608.
Q Quelle est la cause la plus fréquente de la trisomie 21 ?|Une non-disjonction pendant la méiose|Une infection|Une mutation ponctuelle|Deux chromosomes 21 restent ensemble dans un gamète.
Q Que peut produire un crossing-over inégal ?|Une duplication de gène|Une cellule sans noyau|Une protéine circulaire|Un chromosome gagne une copie, l’autre la perd.
Q Que montre un croisement-test ?|Les gamètes produits par l’individu étudié|L’âge de l’individu|Le nombre de ses chromosomes|Le parent homozygote récessif n’apporte que des allèles récessifs : le phénotype révèle le gamète de l’autre.
@t-reflexes
E Le réflexe myotatique est la contraction d’un muscle en réponse à son propre étirement. Il participe à la posture.
E Son circuit : fuseau neuromusculaire, neurone sensoriel, moelle épinière, motoneurone, fibre musculaire.
E Il ne comporte qu’une synapse dans la moelle : il est monosynaptique. Le muscle opposé est inhibé par un neurone intermédiaire.
E Le message nerveux est une suite de potentiels d’action, d’amplitude constante. L’intensité est codée par leur fréquence.
E À la synapse, le message devient chimique : des neurotransmetteurs sont libérés, en quantité liée à la fréquence.
E À la jonction avec le muscle, l’acétylcholine déclenche un potentiel d’action, puis la libération de calcium et la contraction.
V Arc réflexe=Trajet du message, du récepteur au muscle, sans décision du cerveau.
V Fuseau neuromusculaire=Récepteur du muscle sensible à l’étirement.
V Motoneurone=Neurone qui commande des fibres musculaires.
V Potentiel d’action=Inversion brève de la tension de la membrane, qui se propage sans s’affaiblir.
V Potentiel de repos=Tension de la membrane au repos, environ moins 70 millivolts.
V Neurotransmetteur=Messager chimique libéré à la synapse.
V Acétylcholine=Neurotransmetteur de la jonction entre nerf et muscle.
V Ganglion rachidien=Amas des corps cellulaires des neurones sensoriels, près de la moelle.
C Calculer la vitesse du message à partir du délai entre le choc et la contraction, et de la distance parcourue.
C Dans « Influx nerveux », comparer une stimulation faible et une forte : que change la fréquence, que garde l’amplitude ?
X Une stimulation plus forte donne des potentiels d’action plus grands.=Leur amplitude ne change pas. C’est leur fréquence qui augmente.
Q Comment l’intensité d’un stimulus est-elle codée dans l’axone ?|Par la fréquence des potentiels d’action|Par leur amplitude|Par leur couleur|L’amplitude est constante : tout ou rien.
Q Combien de synapses centrales compte le réflexe myotatique ?|Une|Trois|Aucune|Le neurone sensoriel contacte directement le motoneurone.
Q Où se trouve le corps cellulaire du neurone sensoriel ?|Dans le ganglion rachidien|Dans le muscle|Dans le cerveau|Celui du motoneurone est dans la substance grise de la moelle.
Q Quel neurotransmetteur agit à la jonction neuromusculaire ?|L’acétylcholine|La dopamine|L’insuline|Le curare bloque ses récepteurs et paralyse.
Q Que se passe-t-il dans le muscle opposé pendant le réflexe ?|Il est inhibé et se relâche|Il se contracte plus fort|Rien|Un neurone intermédiaire inhibiteur évite que les deux muscles se gênent.
Q À la synapse, comment est codé le message ?|Par la concentration en neurotransmetteur|Par la température|Par l’amplitude électrique|Plus la fréquence est élevée, plus il y a de neurotransmetteur libéré.
@t-mouvement-volontaire
E Le mouvement volontaire est commandé par le cortex moteur primaire. Chaque zone y commande une partie du corps, et la main et le visage occupent une grande place.
E Les messages descendent par des voies qui se croisent dans le tronc cérébral : l’hémisphère gauche commande surtout le côté droit.
E Le motoneurone de la moelle reçoit de nombreuses informations, excitatrices et inhibitrices. Il en fait la somme et émet, ou non, un message unique.
E D’autres régions préparent le geste : aires prémotrices, noyaux profonds, cervelet.
E Le cerveau est plastique : ses cartes se modifient avec l’entraînement ou après une lésion.
E Un AVC du cortex moteur peut paralyser le côté opposé. La rééducation s’appuie sur la plasticité.
V Unité motrice=Un motoneurone et les fibres musculaires qu’il commande. Chaque fibre ne reçoit le message que d’un seul motoneurone.
V Cortex moteur primaire=Zone du cerveau à l’origine de la commande des mouvements volontaires.
V Carte motrice=Représentation du corps à la surface du cortex moteur.
V Voie corticospinale=Fibres qui vont du cortex moteur à la moelle épinière.
V Intégration=Prise en compte par un neurone de l’ensemble des messages reçus.
V Sommation spatiale=Addition de messages venus de plusieurs synapses.
V Sommation temporelle=Addition de messages rapprochés venus d’une même synapse.
V Plasticité cérébrale=Capacité du cerveau à remodeler ses connexions.
V Corps cellulaire=Partie du neurone qui contient le noyau.
C Prévoir les conséquences d’un AVC de l’hémisphère gauche, puis vérifier avec l’animation.
C Comparer deux images de cartes motrices, avant et après un entraînement des doigts.
X On n’utilise que 10 % de son cerveau.=Toutes les régions servent, à des moments différents. L’imagerie le montre.
Q Un AVC touche le cortex moteur gauche. Quel côté est paralysé ?|Le droit|Le gauche|Les deux toujours|La plupart des fibres se croisent dans le tronc cérébral.
Q Pourquoi la main occupe-t-elle une grande zone du cortex moteur ?|Ses gestes sont très précis|Elle est plus lourde que la jambe|Elle est plus proche du cerveau|La surface dépend de la finesse du contrôle, pas de la taille.
Q Que fait le motoneurone des messages qu’il reçoit ?|Il en fait la somme|Il ne garde que le premier|Il les renvoie au cerveau|S’il atteint le seuil, il émet des potentiels d’action.
Q Quel est l’effet d’une synapse inhibitrice ?|Elle éloigne le neurone du seuil de déclenchement|Elle détruit le neurone|Elle accélère le message|Le motoneurone a alors moins de chances d’émettre.
Q Qu’est-ce que la plasticité cérébrale ?|La capacité du cerveau à modifier ses connexions|La fabrication de nouveaux nerfs dans la jambe|La souplesse du crâne|Elle explique l’apprentissage et une partie de la récupération.
Q Quelle structure coordonne la précision du geste ?|Le cervelet|L’hypophyse|Le thymus|Il compare le mouvement prévu et le mouvement réalisé.
@t-cerveau-fragile
E Le cerveau contient des neurones et des cellules gliales, qui les nourrissent, les protègent et fabriquent la myéline.
E Certaines maladies détruisent des neurones : Parkinson, Alzheimer. D’autres touchent la myéline : sclérose en plaques.
E Des substances exogènes, comme l’alcool, le cannabis, la nicotine ou la cocaïne, agissent sur les synapses.
E Elles activent fortement le circuit de la récompense. L’usage répété modifie les récepteurs et peut conduire à l’addiction.
E L’addiction dépend du produit, de la personne et du contexte. Commencer jeune augmente le risque.
E Porter un casque, dormir, limiter les toxiques et traiter une hypertension protègent le cerveau.
V Cellule gliale=Cellule du système nerveux qui soutient, nourrit ou isole les neurones.
V Molécule exogène=Molécule venue de l’extérieur du corps.
V Agoniste=Molécule qui se fixe sur un récepteur et imite le messager naturel.
V Antagoniste=Molécule qui occupe un récepteur sans l’activer et bloque le messager naturel.
V Tolérance=Diminution de l’effet d’une même dose après un usage répété.
V Sevrage=Arrêt d’un produit dont le corps est dépendant.
V Myéline=Gaine isolante qui accélère le message nerveux.
C Expliquer avec « Plaisir, drogues et addiction » comment le blocage de la recapture augmente la dopamine, puis pourquoi l’effet diminue.
C Classer la nicotine, le cannabis et la cocaïne selon leur mode d’action : imiter, bloquer, empêcher la recapture.
X Une drogue douce ne rend pas dépendant.=Toute substance qui active le circuit de la récompense peut entraîner une dépendance chez certaines personnes.
Q Quel est le rôle des cellules gliales ?|Soutenir, nourrir et isoler les neurones|Transporter le dioxygène dans le sang|Contracter les muscles|Les oligodendrocytes fabriquent par exemple la myéline du cerveau.
Q Quels neurones disparaissent surtout dans la maladie de Parkinson ?|Ceux qui produisent la dopamine de la substance noire|Ceux de la rétine|Les motoneurones|Les mouvements deviennent lents et raides.
Q Comment agit la cocaïne ?|Elle bloque la recapture de la dopamine|Elle détruit l’insuline|Elle fabrique de la myéline|La dopamine reste plus longtemps et en plus grande quantité dans la synapse.
Q Qu’est-ce que la tolérance ?|Le besoin de doses plus fortes pour le même effet|L’absence d’effet dès le début|Une allergie|Le nombre de récepteurs diminue, par exemple.
Q La nicotine se fixe sur les récepteurs de l’acétylcholine et les active. Elle est donc :|Agoniste|Antagoniste|Enzyme|Un antagoniste les occuperait sans les activer.
Q Pourquoi l’adolescence est-elle une période à risque ?|Le cerveau, surtout le cortex préfrontal, n’est pas mûr|Les neurones n’existent pas encore|Le sang est plus fluide|La maturation se poursuit jusque vers 25 ans.
@t-contraction
E Le muscle strié est formé de fibres : de grandes cellules à plusieurs noyaux, remplies de myofibrilles.
E L’unité contractile est le sarcomère, fait de filaments fins d’actine et de filaments épais de myosine.
E Lors de la contraction, les filaments glissent les uns par rapport aux autres. Le sarcomère raccourcit, pas les filaments.
E Le potentiel d’action du muscle libère le calcium stocké dans le réticulum. Le calcium rend l’actine accessible.
E Chaque cycle d’une tête de myosine consomme une molécule d’ATP, indispensable au détachement.
E Le cytosquelette et la matrice transmettent la force jusqu’au tendon. Leur défaut provoque des myopathies.
V Sarcomère=Unité de contraction, délimitée par deux stries Z.
V Actine=Protéine des filaments fins.
V Myosine=Protéine des filaments épais, dont les têtes tirent sur l’actine.
V Réticulum sarcoplasmique=Réserve de calcium de la fibre musculaire.
V Myofibrille=Longue file de sarcomères dans la fibre.
V Dystrophine=Protéine qui relie l’actine à la membrane. Elle manque dans la myopathie de Duchenne.
V Couplage excitation-contraction=Suite d’événements entre le message électrique et la contraction.
C Mesurer la longueur du sarcomère, de la bande sombre et de la bande claire au repos et contracté, dans « Contraction d’un muscle ».
C Remettre dans l’ordre : potentiel d’action, calcium, fixation, pivotement, détachement par l’ATP.
X Les filaments raccourcissent pendant la contraction.=Ils gardent leur longueur : ils glissent. C’est le sarcomère qui raccourcit.
Q Qu’est-ce qui raccourcit lors de la contraction ?|Le sarcomère|Le filament d’actine|Le filament de myosine|La bande sombre garde sa longueur, la bande claire diminue.
Q Quel ion déclenche la contraction dans la fibre ?|Le calcium|Le chlorure|Le fer|Il est libéré par le réticulum et repompé pour le relâchement.
Q À quoi sert l’ATP dans le cycle ?|À détacher la myosine de l’actine et à la réarmer|À fabriquer le calcium|À allonger l’actine|Sans ATP, les têtes restent fixées : c’est la rigidité après la mort.
Q Qu’est-ce qu’une fibre musculaire ?|Une cellule à plusieurs noyaux|Un tendon|Un nerf|Elle vient de la fusion de plusieurs cellules.
Q Quelle protéine manque dans la myopathie de Duchenne ?|La dystrophine|L’insuline|La kératine|La membrane des fibres, mal soutenue, se déchire.
Q Que délimitent deux stries Z ?|Un sarcomère|Une fibre|Un muscle|Il mesure environ 2 micromètres au repos.
@t-atp
E Le stock d’ATP d’un muscle ne couvre que quelques secondes : il faut le régénérer sans cesse.
E La phosphocréatine le régénère très vite, pour un effort bref et intense.
E La glycolyse, dans le cytoplasme, dégrade le glucose en pyruvate et donne 2 ATP. Elle se passe de dioxygène.
E Avec du dioxygène, le pyruvate est dégradé dans la mitochondrie : cycle de Krebs, puis chaîne respiratoire.
E Le bilan de la respiration est d’environ 30 à 36 ATP par glucose, selon la façon de compter. La fermentation lactique n’en donne que 2.
E Le pourcentage de fibres lentes et rapides, et l’entraînement, orientent vers l’endurance ou la puissance.
E Des substances interdites augmentent la masse musculaire ou l’apport en dioxygène, avec de graves effets.
V Glycolyse=Dégradation du glucose en deux pyruvates dans le cytoplasme.
V Cycle de Krebs=Suite de réactions de la matrice de la mitochondrie, qui produit du dioxyde de carbone et des composés réduits.
V Chaîne respiratoire=Transporteurs de la membrane interne de la mitochondrie, qui utilisent le dioxygène et permettent de fabriquer l’ATP.
V Composé réduit=Transporteur d’électrons, noté R’H2 ou NADH.
V Fermentation lactique=Voie sans dioxygène qui transforme le pyruvate en lactate.
V Phosphocréatine=Réserve d’énergie très rapide du muscle.
V Fibre de type I=Fibre lente, riche en mitochondries, résistante à la fatigue.
V Fibre de type II=Fibre rapide et puissante, plus vite fatiguée.
C Associer chaque compartiment de la cellule, cytoplasme, matrice, membrane interne, à une étape et à son bilan en ATP.
C Comparer la part des trois systèmes pour 100 mètres, 800 mètres et marathon dans « L’énergie du muscle ».
X L’acide lactique provoque les courbatures.=Le lactate est réutilisé en une heure environ. Les courbatures viennent de microlésions, surtout après un effort inhabituel.
Q Où se déroule la glycolyse ?|Dans le cytoplasme|Dans la matrice de la mitochondrie|Dans le noyau|Elle est commune à la respiration et à la fermentation.
Q Quelle est la filière principale d’un marathon ?|La respiration|La phosphocréatine|La fermentation|L’effort est long et modéré : le dioxygène arrive en quantité suffisante.
Q Quel est le rôle du dioxygène ?|Il reçoit les électrons à la fin de la chaîne respiratoire|Il fabrique le glucose|Il active la glycolyse|Il se forme alors de l’eau.
Q Combien d’ATP rapporte la fermentation lactique d’un glucose ?|2|Environ 30|0|Ils proviennent tous de la glycolyse.
Q Que produit le cycle de Krebs, en plus de composés réduits ?|Du dioxyde de carbone|Du dioxygène|Du lactate|C’est une grande partie du dioxyde de carbone que nous expirons.
Q Quelles fibres dominent chez un coureur de fond ?|Les fibres lentes, de type I|Les fibres rapides, de type II|Aucune des deux|Elles sont riches en mitochondries et en capillaires.
@t-glucose
E Le glucose sanguin alimente les muscles. Sa concentration, la glycémie, reste proche de 1 gramme par litre à jeun.
E Les muscles et le foie stockent le glucose sous forme de glycogène. Seul le foie peut en libérer dans le sang en quantité notable.
E Après un repas, le pancréas sécrète l’insuline. Elle fait entrer le glucose dans les muscles et le tissu adipeux, grâce à des transporteurs, et favorise son stockage.
E À jeun ou à l’effort, le glucagon commande au foie de libérer du glucose.
E Le diabète de type 1 vient de la destruction des cellules bêta du pancréas. Le type 2 associe une résistance à l’insuline et une sécrétion qui devient insuffisante.
E L’exercice augmente l’entrée du glucose dans le muscle, même avec peu d’insuline.
V Glycémie=Concentration de glucose dans le sang.
V Glycogène=Réserve de glucose des muscles et du foie.
V Insuline=Hormone du pancréas qui fait baisser la glycémie.
V Glucagon=Hormone du pancréas qui fait monter la glycémie.
V Îlots de Langerhans=Groupes de cellules du pancréas qui sécrètent l’insuline et le glucagon.
V Insulinorésistance=Réponse affaiblie des cellules à l’insuline.
V GLUT4=Transporteur de glucose des muscles et du tissu adipeux, placé sur la membrane sous l’effet de l’insuline ou de l’effort.
V Homéostasie=Maintien d’un paramètre autour d’une valeur d’équilibre.
C Interpréter deux courbes de glycémie après ingestion de glucose, chez une personne saine et une personne diabétique.
C Construire la boucle de régulation : capteur, message, effecteurs, retour, avec « Régler le sucre du sang ».
X Le diabète vient seulement du sucre.=Le type 1 est auto-immun. Le type 2 dépend des gènes, du poids, de la sédentarité et de l’âge.
Q Quelle hormone fait baisser la glycémie ?|L’insuline|Le glucagon|L’adrénaline|C’est la seule qui la fait baisser efficacement.
Q Pourquoi le glycogène du muscle ne remonte-t-il pas la glycémie ?|Le muscle ne peut pas rejeter de glucose dans le sang|Il n’en contient pas|Il est transformé en graisse|Il lui manque une enzyme que le foie possède.
Q Quelle est la cause du diabète de type 1 ?|La destruction des cellules bêta par les défenses|Une alimentation trop grasse|Un excès d’insuline|Le traitement est l’apport d’insuline.
Q Que fait l’insuline sur la fibre musculaire ?|Elle place des transporteurs de glucose sur la membrane|Elle détruit le glycogène|Elle bloque la contraction|Le glucose entre alors et peut être stocké.
Q Que se passe-t-il pendant un effort prolongé ?|Le foie libère du glucose|Le pancréas s’arrête|Le glucose devient inutile|Le glucagon et l’adrénaline stimulent cette libération.
Q Quelle est la glycémie normale à jeun ?|Environ 1 gramme par litre|Environ 10 grammes par litre|Environ 0,1 gramme par litre|En pratique, entre 0,7 et 1,1 gramme par litre.
@t-stress
E Face à un agent stresseur, l’organisme réagit : c’est le stress aigu, une réponse normale et utile.
E Le système limbique, dont l’amygdale, déclenche la réaction.
E En quelques secondes, le système nerveux sympathique fait libérer l’adrénaline par la médullosurrénale. Le cœur et la respiration accélèrent, du glucose est mobilisé.
E En quelques minutes, l’axe hypothalamus, hypophyse, corticosurrénale agit par la CRH, l’ACTH puis le cortisol.
E Le cortisol entretient la mise à disposition du glucose et freine des fonctions non urgentes, comme l’immunité.
E Il agit en retour sur l’hypothalamus et l’hypophyse : la réponse s’arrête. L’organisme retrouve son équilibre, c’est la résilience.
V Agent stresseur=Facteur qui menace ou semble menacer l’équilibre de l’organisme.
V Adrénaline=Hormone de la médullosurrénale, à action très rapide.
V Cortisol=Hormone de la corticosurrénale, à action plus lente et durable.
V CRH=Hormone de l’hypothalamus qui stimule l’hypophyse.
V ACTH=Hormone de l’hypophyse qui stimule la corticosurrénale.
V Système limbique=Ensemble de régions du cerveau impliquées dans les émotions et la mémoire.
V Rétrocontrôle négatif=Freinage d’une production par son propre résultat.
V Résilience=Capacité à retrouver un fonctionnement équilibré après une perturbation.
C Placer sur une même frise l’adrénaline et le cortisol après une frayeur, à partir de « La réaction au stress ».
C Prévoir l’effet d’une ablation des surrénales, puis d’une injection de cortisol, sur l’ACTH.
X Le stress est toujours mauvais.=Bref, il aide à réagir. C’est sa durée qui le rend nuisible.
Q Quelle hormone agit en quelques secondes ?|L’adrénaline|Le cortisol|La CRH dans tout le corps|Elle est libérée sur commande nerveuse directe.
Q Quel est l’ordre de l’axe du stress ?|CRH, ACTH, cortisol|ACTH, cortisol, CRH|Cortisol, CRH, ACTH|Hypothalamus, hypophyse, puis corticosurrénale.
Q Quelle structure du cerveau déclenche la peur ?|L’amygdale|Le cervelet|Le bulbe olfactif|Elle appartient au système limbique.
Q Comment la réponse s’arrête-t-elle ?|Le cortisol freine l’hypothalamus et l’hypophyse|L’adrénaline détruit le cortisol|Le cœur s’arrête|C’est un rétrocontrôle négatif.
Q Quel est l’effet de l’adrénaline sur la glycémie ?|Elle l’augmente|Elle la diminue|Aucun|Du glucose est mis à disposition des muscles et du cerveau.
Q Où sont les glandes surrénales ?|Au-dessus des reins|Dans le cou|Sous le cerveau|Leur centre fait l’adrénaline, leur périphérie le cortisol.
@t-stress-chronique
E Quand le stress est trop intense ou trop long, l’organisme est débordé : on parle de stress chronique.
E Le cortisol reste élevé ou mal réglé. Le rétrocontrôle fonctionne moins bien.
E Des structures du cerveau se modifient : l’hippocampe et le cortex préfrontal perdent des connexions, l’amygdale devient plus réactive.
E L’attention, la mémoire, le sommeil et l’humeur se dégradent. Le risque d’anxiété, de dépression et d’hypertension augmente.
E Ces changements sont en partie réversibles : c’est encore la plasticité.
E Des médicaments, comme les benzodiazépines, renforcent l’action du GABA, un messager inhibiteur. Leur usage doit rester court, car ils peuvent rendre dépendant.
E Le sommeil, l’activité physique, le soutien des proches et la relaxation aident à retrouver un équilibre.
V Stress chronique=Stress qui dure et dépasse les capacités d’adaptation.
V Hippocampe=Région du cerveau essentielle à la mémoire, sensible au cortisol.
V GABA=Principal neurotransmetteur inhibiteur du cerveau.
V Benzodiazépine=Médicament contre l’anxiété, qui renforce l’effet du GABA.
V Anxiété=Peur durable, sans danger immédiat.
V Capacité d’adaptation=Ensemble des ressources permettant de répondre à une perturbation.
C Comparer deux schémas de la boucle du cortisol : stress aigu et stress chronique. Où la boucle se dérègle-t-elle ?
C Analyser une étude sur l’effet de l’activité physique ou de la méditation : groupe témoin, taille, résultat, limites.
X Il suffit de se détendre pour guérir d’une dépression.=La dépression est une maladie. Elle se soigne, avec l’aide de professionnels.
Q Quelle région, importante pour la mémoire, souffre d’un excès durable de cortisol ?|L’hippocampe|Le cervelet|Le nerf optique|Elle possède beaucoup de récepteurs au cortisol.
Q Comment agissent les benzodiazépines ?|Elles renforcent l’effet du GABA|Elles bloquent l’insuline|Elles détruisent le cortisol|Le GABA freine l’activité des neurones.
Q Pourquoi leur prescription est-elle courte ?|Elles peuvent rendre dépendant|Elles sont trop chères|Elles n’agissent qu’une fois|Elles gênent aussi la mémoire et la vigilance.
Q Les effets du stress chronique sur le cerveau sont-ils définitifs ?|Non, ils sont en partie réversibles|Oui, toujours|Ils n’existent pas|La plasticité permet une récupération.
Q Quel est l’effet du stress chronique sur l’amygdale ?|Elle devient plus réactive|Elle disparaît|Elle produit du cortisol|La peur et l’anxiété se déclenchent plus facilement.
Q Que faire si l’on se sent débordé pendant plusieurs semaines ?|En parler à un proche ou à un professionnel|Attendre sans rien dire|Prendre les médicaments d’un ami|En France, le 3114 répond jour et nuit en cas de détresse ou d’idées suicidaires.
`
