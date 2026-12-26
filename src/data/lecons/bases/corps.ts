/** Leçons « Les bases » : se repérer dans le corps. Format décrit dans ../lire.ts. */
export default `
@anatomie-physiologie
I Deux mots ouvrent tous les cours sur le corps : anatomie et physiologie. Le premier dit comment c’est fait. Le second dit comment ça marche.
# D’abord, l’anatomie
* left-ventricle right-ventricle left-atrium right-atrium ; coeur=1 arteres=.25 veines=.25 squelette=.12 ; .3 1.5 | Comment c’est fait | L’anatomie décrit les pièces du corps : leur forme, leur place, leurs voisines. Le cœur, par exemple, a quatre cavités.
= Anatomie : étude de la forme du corps et de la place de chaque partie.
* femur@l tibia@l patella@l ; squelette=.3 ; .5 1.5 1 | À l’œil nu | On observe d’abord ce qui se voit sans appareil : un os, un muscle, un organe entier.
+ C’est l’anatomie macroscopique. Elle se fait par région (le genou) ou par système (tous les os).
osteon 0 .4 | Au microscope | Puis on zoome. Le même os est fait de petites colonnes serrées, invisibles à l’œil nu.
= Histologie : étude des tissus au microscope.
# Ensuite, la physiologie
coeur 0 .5 | Comment ça marche | La physiologie décrit le fonctionnement. Le cœur se remplit, se contracte, puis éjecte le sang.
= Physiologie : étude du fonctionnement du corps.
homeostasie 0 .4 | Et comment ça reste stable | Elle étudie aussi l’équilibre du corps : comment la température ou le sucre du sang reviennent toujours vers une valeur normale.
= Homéostasie : maintien de l’équilibre à l’intérieur du corps.
# Les deux vont ensemble
paroi-intestin .2 .6 | La forme explique le travail | L’intérieur de l’intestin est plissé en doigts minuscules. Cela lui donne une très grande surface.
> Plus de surface, donc plus de nutriments absorbés.
paroi-coeur .6 .8 | Le travail explique la forme | Le cœur doit pousser le sang sans arrêt. Sa paroi est donc presque entièrement faite de muscle.
> Connaître la forme aide à deviner le rôle, et le rôle aide à retenir la forme.
# Quand quelque chose se dérègle
fracture 0 .32 | La pathologie | Une forme abîmée ou un fonctionnement déréglé donne une blessure ou une maladie.
= Pathologie : étude des maladies, de leurs causes et de leurs effets.
> Pour comprendre une maladie, il faut d’abord connaître le corps en bonne santé.
R L’anatomie décrit la forme > La physiologie décrit le fonctionnement > La forme permet le travail > Le travail maintient l’équilibre > Un dérèglement donne une maladie
Q « Le cœur a quatre cavités » : c’est de… | L’anatomie | La physiologie | La pathologie | On décrit une forme, pas un fonctionnement.
Q « Le cœur éjecte le sang en se contractant » : c’est de… | La physiologie | L’anatomie | L’histologie | On décrit ce que fait le cœur : son fonctionnement.
Q Qu’étudie l’histologie ? | Les tissus, au microscope | L’histoire de la médecine | Les os entiers | Du grec « histos », le tissu.
@se-reperer
I Pour dire où se trouve une chose dans le corps, tout le monde part de la même position et utilise les mêmes mots. Voici cette carte.
# Une position pour tous
directions 0 .14 | La position de référence | Debout, de face, les pieds à plat, les bras le long du corps et les paumes vers l’avant.
= Position anatomique : position debout, paumes vers l’avant, qui sert de point de départ à toute description.
> Même si la personne est couchée ou de dos, on décrit son corps comme si elle se tenait ainsi.
.42 .56 | Droite et gauche | C’est toujours la droite et la gauche de la personne, jamais les vôtres. Quand elle vous fait face, sa droite est à votre gauche.
> Le cœur, un peu à gauche dans la poitrine, apparaît donc à droite sur l’image.
# Trois paires de mots pour tout le corps
.14 .28 | Vers la tête, vers les pieds | Crânial : plus près de la tête. Caudal : plus près des pieds. Le nez est crânial par rapport à la bouche.
= Crânial : vers la tête. On dit aussi supérieur, quand la personne est debout.
= Caudal : vers le bas du tronc. On dit aussi inférieur.
.28 .42 | Vers l’avant, vers l’arrière | Ventral, ou antérieur : vers l’avant. Dorsal, ou postérieur : vers l’arrière. Le sternum est ventral, la colonne est dorsale.
= Ventral : du côté du ventre, donc vers l’avant.
= Dorsal : du côté du dos, donc vers l’arrière.
.56 .7 | Vers le milieu, vers le côté | Médial : plus près du milieu. Latéral : plus près du côté. Le nez est médial par rapport aux yeux.
= Médian : exactement au milieu, comme le nez ou le nombril.
# Deux paires de plus
.7 .86 | Sur un bras ou une jambe | Proximal : plus près du tronc. Distal : plus loin du tronc. Le coude est proximal par rapport au poignet.
= Proximal : proche de l’attache du membre au tronc.
= Distal : éloigné de cette attache.
.86 1 | De la peau vers l’os | Superficiel : près de la peau. Profond : loin de la peau. La graisse est superficielle, l’os est profond.
# À vous de lire une vraie image
* patella@l femur@l tibia@l ; squelette=.2 ; .8 1.5 1 | Le genou | La patella est en avant du fémur et plus haut que le tibia. En mots d’anatomie : elle est antérieure au fémur et supérieure au tibia.
* radius@l ulna@l ; squelette=.3 ; 0 1.5 .9 | L’avant-bras | Paume vers l’avant, le pouce est du côté extérieur. Le radius, du côté du pouce, est donc latéral. L’ulna est médiale.
> Voilà pourquoi la position de référence compte : si la main se retourne, le radius passe devant l’ulna.
* g:coeur body-of-sternum vertebra-t7 ; coeur=1 squelette=.18 ; 1.1 1.5 | Le cœur | Il est dorsal par rapport au sternum, et ventral par rapport à la colonne. Il est donc pris entre les deux.
R On imagine la personne debout, paumes vers l’avant > On prend sa droite et sa gauche > On choisit une paire de mots > On compare deux parties du corps > Tout le monde comprend la même chose
Q Dans la position de référence, où regardent les paumes ? | Vers l’avant | Vers l’arrière | Vers les cuisses | Paumes vers l’avant, le radius et l’ulna sont côte à côte.
Q Le genou est… par rapport à la cheville. | Proximal | Distal | Dorsal | Le genou est plus près du tronc que la cheville.
Q Vous regardez une personne de face. Où est sa main droite ? | À votre gauche | À votre droite | Cela dépend de sa taille | On prend toujours la droite de la personne décrite.
Q « Dorsal » veut dire… | Vers l’arrière | Vers l’avant | Vers le milieu | Dorsal vient de dos. Son contraire est ventral.
@plans-coupe
I Pour voir l’intérieur du corps, on le coupe en pensée. Il suffit de trois plans pour s’y retrouver, dans un livre comme sur un scanner.
# Trois façons de couper
plans 0 .22 | Trois plans | Imaginez une grande vitre qui traverse le corps. Selon son sens, on ne voit pas la même chose.
= Plan : surface plate, imaginaire, qui partage le corps en deux.
.22 .48 | Le plan sagittal | Il sépare la gauche de la droite. On voit le corps de profil : la colonne, le cerveau, le nez.
= Plan médian : plan sagittal qui passe exactement au milieu.
.48 .74 | Le plan frontal | Il sépare l’avant de l’arrière. On voit le corps de face : les deux poumons, les deux reins.
= Coronal : autre nom du plan frontal.
.74 1 | Le plan transversal | Il sépare le haut du bas, comme une rondelle. On voit une tranche.
= Axial : autre nom du plan transversal, très utilisé en imagerie.
# Lire une tranche
directions .86 1 | Une tranche de cuisse | L’os au centre, les muscles autour, puis la graisse et la peau. On lit la tranche du profond vers le superficiel.
> Une coupe montre ce que la surface cache.
+ Au scanner, une tranche transversale se regarde comme si l’on était placé aux pieds de la personne. Sa droite est donc à gauche de l’image.
# Le sens change ce que l’on voit
os-long 0 .3 | Couper en long | Le même os, ouvert dans sa longueur, montre ses deux bouts et son canal.
osteon 0 .2 | Couper en travers | Coupé en travers, il montre des cercles serrés les uns contre les autres.
> Pour bien comprendre une forme, on la regarde donc dans au moins deux plans.
R On choisit un plan > Sagittal pour le profil, frontal pour la face, transversal pour la tranche > On lit du dehors vers le dedans > On croise deux plans > La forme en volume apparaît
Q Quel plan sépare la gauche de la droite ? | Le plan sagittal | Le plan frontal | Le plan transversal | S’il passe au milieu, c’est le plan médian.
Q Une rondelle du corps correspond au plan… | Transversal | Sagittal | Frontal | Il sépare le haut du bas.
Q Pourquoi regarder deux plans ? | Pour imaginer la forme en volume | Pour gagner du temps | Pour éviter la peau | Une seule coupe est plate : elle ne dit pas tout.
@cavites
I Les organes ne flottent pas au hasard. Ils sont rangés dans de grandes boîtes : les cavités du corps.
# À l’arrière, les boîtes du système nerveux
* cranial-cavity ; cavites=1 squelette=.14 ; .7 1.5 | La cavité crânienne | Une boîte d’os fermée, qui contient l’encéphale.
> L’os le protège des chocs, mais il ne s’étire pas : un gonflement devient vite dangereux.
= Cavité : espace fermé du corps qui contient des organes.
* vertebral-canal ; cavites=1 squelette=.14 ; 1.3 1.5 | Le canal vertébral | Un long tunnel creusé dans la colonne. Il protège la moelle épinière.
# À l’avant, les boîtes des organes
* thoracic-cavity ; cavites=1 squelette=.14 ; .3 1.5 | La cavité thoracique | Derrière les côtes : les poumons et le cœur. Elle change de taille à chaque respiration.
* diaphragm ; muscles=1 squelette=.14 ; .3 1.35 | La cloison | Le diaphragme, un muscle en forme de coupole, sépare la poitrine du ventre.
> En descendant, il agrandit la cavité thoracique et fait entrer l’air.
* abdominal-cavity ; cavites=1 squelette=.14 ; .3 1.5 | La cavité abdominale | Sous le diaphragme : l’estomac, le foie, les intestins, la rate et d’autres organes.
* pelvic-cavity ; cavites=1 squelette=.14 ; .3 1.4 | La cavité pelvienne | Dans le bassin : la vessie, le rectum et les organes de la reproduction. Elle continue celle de l’abdomen, sans cloison.
# Des enveloppes qui glissent
sereuses 0 .4 | Bouger sans frotter | Autour des poumons et du cœur, deux fines feuilles se font face. Un peu de liquide les sépare.
= Séreuse : fine enveloppe à deux feuillets, avec un peu de liquide entre les deux.
> Les organes bougent donc sans s’user.
+ Trois grandes séreuses : la plèvre (poumons), le péricarde (cœur) et le péritoine (abdomen).
R Le corps est creusé de cavités > Chaque cavité protège des organes > Le diaphragme sépare poitrine et ventre > Une séreuse tapisse la cavité > Les organes glissent sans frotter
Q Quel muscle sépare le thorax de l’abdomen ? | Le diaphragme | Le grand pectoral | Le psoas | C’est aussi le principal muscle de la respiration.
Q Que contient le canal vertébral ? | La moelle épinière | L’œsophage | L’aorte | Les vertèbres forment un tunnel qui la protège.
Q À quoi sert une séreuse ? | À laisser glisser les organes | À digérer | À fabriquer des os | Ses deux feuillets glissent l’un contre l’autre grâce à un peu de liquide.
@niveaux
I Le corps est construit par étages, du plus petit au plus grand. Chaque étage est fait avec celui du dessous.
# Les étages invisibles
replication 0 .12 | La molécule | Tout commence par des atomes, assemblés en molécules : l’eau, les protéines, l’ADN.
= Molécule : assemblage d’atomes. L’eau, l’ADN et les protéines sont des molécules.
division 0 .14 | La cellule | Des molécules bien organisées forment une cellule : la plus petite unité vivante du corps.
= Cellule : plus petite partie du corps capable de vivre, de se nourrir et de travailler.
epithelium .32 .5 | Le tissu | Des cellules semblables se regroupent pour faire le même travail. C’est un tissu.
= Tissu : ensemble de cellules spécialisées, avec ce qu’il y a entre elles.
> Une cellule seule ne pourrait pas tapisser tout l’intestin.
# Les étages visibles
* stomach ; digestif=1 squelette=.12 ; .3 1.5 | L’organe | Plusieurs tissus s’assemblent en un organe. L’estomac, par exemple, est une poche qui brasse les aliments.
= Organe : partie du corps faite de plusieurs tissus, avec un rôle précis.
* s:digestif ; digestif=1 squelette=.1 peau=.06 ; .3 1.5 | Le système | Plusieurs organes travaillent ensemble. La bouche, l’estomac, le foie et les intestins forment le système digestif.
= Système : groupe d’organes qui participent à une même grande fonction. On dit aussi appareil.
* s:squelette+coeur+digestif+respiratoire+snc ; squelette=.4 coeur=1 digestif=1 respiratoire=.8 snc=1 peau=.1 ; .4 1.5 | L’organisme | Tous les systèmes réunis forment une personne entière.
> Aucun étage ne vit seul : chacun dépend des autres.
# Ouvrons un organe pour le vérifier
paroi-estomac 0 .2 | Dans la paroi de l’estomac | Une paroi fine, et pourtant plusieurs étages empilés.
.2 .4 | Un tissu qui tapisse | Le tissu épithélial protège la surface et fabrique l’acide.
.4 .6 | Un tissu qui relie | Le tissu conjonctif porte les vaisseaux et tient l’ensemble.
.6 .8 | Un tissu qui bouge | Le tissu musculaire pétrit les aliments. Un réseau de tissu nerveux règle ses mouvements.
> Quatre tissus, un seul organe.
R Des molécules forment une cellule > Des cellules forment un tissu > Des tissus forment un organe > Des organes forment un système > Des systèmes forment l’organisme
Q Quel est le bon ordre, du plus petit au plus grand ? | Cellule, tissu, organe | Organe, cellule, tissu | Tissu, organe, cellule | Des cellules font un tissu, des tissus font un organe.
Q L’estomac est… | Un organe | Un tissu | Un système | Il est fait de plusieurs tissus et a un rôle précis.
Q Qu’est-ce qu’un système ? | Des organes qui travaillent ensemble | Une cellule très grande | Un seul tissu | Par exemple, tous les organes de la digestion.
@systemes
I Votre corps réunit onze grands systèmes. Chacun a son métier, mais aucun ne travaille seul.
# Tenir et bouger
* s:squelette ; squelette=1 peau=.07 ; .35 1.5 | Le squelette | Il porte le corps, protège les organes et fabrique les cellules du sang dans sa moelle. Un adulte a en général 206 os.
* s:muscles+tendons ; muscles=1 tendons=1 squelette=1 ; .35 1.5 | Les muscles | Ils tirent sur les os pour bouger, gardent la posture et produisent de la chaleur.
> L’os est le levier, le muscle est le moteur.
# Commander
* s:snc+nerfs ; snc=1 nerfs=1 squelette=.1 peau=.06 ; .35 1.5 | Le système nerveux | Il reçoit les informations, décide et envoie des ordres. Ses messages sont électriques et très rapides.
* s:endocrinien ; endocrinien=1 squelette=.12 peau=.07 ; .3 1.5 | Le système endocrinien | Ses glandes versent des hormones dans le sang. Leurs messages sont plus lents, mais ils durent.
= Hormone : messager chimique transporté par le sang.
> Deux systèmes de commande : un rapide, un durable.
# Transporter, échanger, transformer
* s:coeur+arteres+veines ; coeur=1 arteres=1 veines=1 squelette=.1 peau=.06 ; .35 1.5 | La circulation du sang | Le cœur pousse le sang. Il apporte l’oxygène et les nutriments, et remporte les déchets.
* s:respiratoire ; respiratoire=1 squelette=.12 peau=.06 ; .3 1.5 | Le système respiratoire | Il fait entrer l’oxygène et sortir le dioxyde de carbone.
* s:digestif ; digestif=1 squelette=.1 peau=.06 ; .3 1.5 | Le système digestif | Il découpe les aliments en nutriments assez petits pour passer dans le sang.
* s:urinaire ; urinaire=1 squelette=.12 peau=.06 ; .3 1.5 | Le système urinaire | Les reins nettoient le sang. Ils règlent aussi l’eau, les sels et l’acidité du corps.
> Ce qui entre par l’intestin et les poumons ressort, transformé, par les reins et les poumons.
* s:lymphatique ; lymphatique=1 squelette=.12 peau=.06 ; .3 1.5 | Le système lymphatique | Il ramène dans le sang le liquide sorti des vaisseaux. En chemin, ses ganglions arrêtent les microbes.
# Protéger et transmettre la vie
* s:peau ; peau=1 ; .35 1.5 | La peau | Avec les poils et les ongles, elle fait barrière aux microbes, retient l’eau, règle la chaleur et sent le toucher.
= Tégumentaire : qui concerne la peau, les poils et les ongles.
* s:genital ; genital=1 urinaire=.2 squelette=.12 peau=.06 ; .3 1.45 | Le système reproducteur | Il produit les cellules qui permettent d’avoir un enfant, et des hormones sexuelles. Le modèle montre ici un corps masculin.
# Tous ensemble
effort 0 .62 | Vous vous mettez à courir | Les nerfs donnent l’ordre, les muscles tirent sur les os, le cœur et les poumons accélèrent, la peau transpire.
> Un seul geste met presque tous les systèmes au travail.
R Le système nerveux commande > Les muscles tirent sur les os > Ils réclament de l’oxygène > Les poumons et le cœur en apportent plus > La peau évacue la chaleur > Le corps reste en équilibre
Q Quels sont les deux systèmes qui commandent ? | Nerveux et endocrinien | Digestif et urinaire | Osseux et musculaire | L’un envoie des signaux électriques, l’autre des hormones.
Q Quel système rend au sang le liquide sorti des vaisseaux ? | Le système lymphatique | Le système digestif | Le squelette | La lymphe passe par des ganglions, puis rejoint le sang.
Q Que veut dire « tégumentaire » ? | Qui concerne la peau | Qui concerne les os | Qui concerne le sang | Le tégument, c’est la peau avec les poils et les ongles.
@os-formes
I Le squelette semble compliqué, mais il se range simplement : deux grandes parties et quelques formes d’os.
# Deux grandes parties
* g:crane g:rachis g:cage-thoracique ; squelette=.25 ; .4 1.5 1 | L’axe du corps | Le crâne, la colonne vertébrale et la cage thoracique : ils portent la tête et protègent le cerveau, la moelle, le cœur et les poumons.
= Squelette axial : os situés dans l’axe du corps.
* scapula clavicle humerus g:os-main hip-bone femur tibia g:os-pied ; squelette=.2 ; .4 1.5 1 | Les membres et leurs attaches | Les bras, les jambes, et les os qui les accrochent au tronc : l’épaule et le bassin. Ils servent à bouger.
= Squelette appendiculaire : os des membres et de leurs attaches.
> L’axe protège, les membres agissent.
# Cinq formes d’os
* femur@l humerus@l tibia@l radius@l ; squelette=.2 ; .3 1.5 1.05 | Les os longs | Plus longs que larges, comme le fémur. Ils servent de leviers aux muscles.
* scaphoid-bone@l lunate-bone@l capitate-bone@l hamate-bone@l ; squelette=.25 ; 0 1.5 | Les os courts | Presque des cubes, comme ceux du poignet et de la cheville. Ensemble, ils donnent de la souplesse.
* scapula body-of-sternum parietal-bone ; squelette=.2 ; .5 1.5 | Les os plats | Minces et larges. Ils protègent les organes et offrent une grande surface aux muscles.
* vertebra-l3 vertebra-l4 sacrum ; squelette=.2 ; 2.5 1.45 | Les os irréguliers | Leur forme est trop compliquée pour les autres groupes, comme les vertèbres.
* patella ; squelette=.3 ; .3 1.5 | Les os sésamoïdes | Petits os logés dans un tendon. La patella est le plus grand.
> En éloignant le tendon de l’articulation, elle aide le quadriceps à tendre la jambe.
# La colonne, pièce par pièce
* g:rachis-cervical ; squelette=.2 ; 1.4 1.5 | Le cou : 7 vertèbres | Les deux premières ont un nom : l’atlas porte la tête, l’axis la laisse tourner.
* g:rachis-thoracique ; squelette=.2 ; 1.4 1.5 | Le dos : 12 vertèbres | Chacune porte une paire de côtes. On les appelle dorsales, ou thoraciques.
* g:rachis-lombaire sacrum coccyx ; squelette=.2 ; 1.4 1.5 | Le bas du dos : 5 vertèbres | Les plus grosses, car elles portent le plus de poids. Dessous, le sacrum et le coccyx sont faits de vertèbres soudées.
> Entre deux vertèbres, un disque amortit. Sur le côté, un trou laisse sortir le nerf.
= Foramen intervertébral : ouverture entre deux vertèbres où passe le nerf. On disait autrefois trou de conjugaison.
R Le squelette a un axe et des membres > L’axe protège les organes > Les membres servent de leviers > La forme de l’os suit son rôle > Les muscles tirent, les os bougent
Q Le fémur est un os… | Long | Court | Plat | Plus long que large, avec deux bouts et un tube.
Q Combien de vertèbres dans le cou ? | 7 | 5 | 12 | Sept cervicales, douze thoraciques, cinq lombaires.
Q Pourquoi les vertèbres lombaires sont-elles les plus grosses ? | Elles portent le plus de poids | Elles sont les plus jeunes | Elles portent les côtes | Tout le haut du corps appuie sur elles.
`
