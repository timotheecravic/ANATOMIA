# Couverture anatomique

Fichier généré par `scripts/validation/couverture.py` à partir de `public/data/atlas.json` : chaque nombre est compté dans les données publiées.

- **1876 structures distinctes** (un nom = une structure, droite et gauche comptées une fois).
- **3269 pièces 3D sélectionnables** (droite et gauche comptées séparément).
- **728 zones d’attache musculaire** (origines et terminaisons) affichables en plus.

## Par système

| Système | Structures | Pièces 3D | Texte propre à la structure ou à sa famille | Fiche détaillée |
|---|--:|--:|--:|--:|
| Peau et téguments | 129 | 256 | 129 | 129 |
| Derme et tissu sous-cutané | 8 | 12 | 8 | 8 |
| Fascias et aponévroses | 32 | 62 | 32 | 32 |
| Muscles | 235 | 468 | 235 | 235 |
| Tendons et ligaments | 200 | 389 | 200 | 200 |
| Articulations | 134 | 216 | 134 | 134 |
| Squelette | 161 | 281 | 161 | 161 |
| Cœur | 19 | 19 | 19 | 19 |
| Artères | 251 | 427 | 251 | 251 |
| Veines | 150 | 232 | 150 | 150 |
| Encéphale et moelle | 169 | 287 | 169 | 169 |
| Nerfs | 130 | 259 | 130 | 130 |
| Organes sensoriels | 23 | 46 | 23 | 23 |
| Appareil respiratoire | 39 | 39 | 39 | 39 |
| Appareil digestif | 50 | 56 | 50 | 50 |
| Appareil urinaire | 10 | 18 | 10 | 10 |
| Appareil génital | 9 | 14 | 9 | 9 |
| Système endocrinien | 7 | 10 | 7 | 7 |
| Système lymphatique | 109 | 163 | 109 | 109 |
| Cavités et séreuses | 11 | 15 | 11 | 11 |

## Élément par élément (§7 du cahier des charges)

### Système tégumentaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Surface corporelle | 129 | 256 | Région anale, Angle de la bouche, Incisure antérieure de l’auricule |
| Peau | 59 | 118 | Région anale, Région antérieure de la cheville, Région antérieure du bras |
| Épiderme | – | – | face externe des régions de la peau ; couches de cellules dessinées en coupe agrandie (page Physiologie, « La peau en coupe ») |
| Derme | 4 | 6 | Derme du tronc, Derme de la tête et du cou, Derme du membre inférieur |
| Hypoderme | 4 | 6 | Hypoderme du tronc, Hypoderme de la tête et du cou, Hypoderme du membre inférieur |
| Tissus sous-cutanés | 8 | 16 | Bourse acromiale sous-cutanée, Bourse sous-cutanée de la malléole latérale, Bourse sous-cutanée de la malléole médiale |
| Structures associées disponibles | 7 | 12 | Sourcil, Cils, Poils de sourcil |

### Système musculaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Muscles | 235 | 468 | Partie abdominale du grand pectoral, Petit adducteur, Opposant du petit orteil |
| Tendons | 4 | 8 | Tendon calcanéen, Tendon intermédiaire du muscle digastrique, Tendon du long extenseur des orteils |
| Aponévroses | 3 | 6 | Aponévrose épicrânienne, Aponévrose palmaire, Aponévrose plantaire |
| Fascias disponibles | 20 | 38 | Fascia antébrachial, Lame antérieure du fascia thoracolombaire, Fascia brachial |
| Origines et insertions | – | 728 | zones colorées sur les os |

### Système squelettique

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Crâne et face | 15 | 23 | Os ethmoïde, Os frontal, Cornet nasal inférieur |
| Mandibule | 1 | 1 | Mandibule |
| Osselets disponibles | 3 | 6 | Marteau, Enclume, Étrier |
| Vertèbres cervicales | 7 | 7 | Atlas (C1), Axis (C2), Vertèbre C3 |
| Vertèbres thoraciques | 12 | 12 | Vertèbre T1, Vertèbre T10, Vertèbre T11 |
| Vertèbres lombaires | 5 | 5 | Vertèbre L1, Vertèbre L2, Vertèbre L3 |
| Sacrum | 1 | 1 | Sacrum |
| Coccyx | 1 | 1 | Coccyx |
| Sternum | 3 | 3 | Corps du sternum, Manubrium sternal, Processus xiphoïde |
| Côtes | 22 | 44 | Cartilage costal de la huitième côte, Cartilage costal de la cinquième côte, Cartilage costal de la première côte |
| Clavicules | 1 | 2 | Clavicule |
| Scapulas | 1 | 2 | Scapula |
| Humérus | 1 | 2 | Humérus |
| Radius | 1 | 2 | Radius |
| Ulnas | 1 | 2 | Ulna |
| Os des mains | 27 | 54 | Capitatum, Phalange distale de l’auriculaire, Phalange distale du pouce |
| Bassin | 1 | 2 | Os coxal |
| Fémurs | 1 | 2 | Fémur |
| Rotules | 1 | 2 | Patella |
| Tibias | 1 | 2 | Tibia |
| Fibulas | 1 | 2 | Fibula |
| Os des pieds | 27 | 54 | Calcanéus, Os cuboïde, Phalange distale du cinquième orteil |
| Dents | 16 | 32 | Canine inférieure, Première molaire inférieure, Première prémolaire inférieure |

### Système articulaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Cartilages | 35 | 65 | Cartilage aryténoïde, Cartilage corniculé, Cartilage costal de la huitième côte |
| Capsules articulaires | 16 | 32 | Capsule articulaire de l’articulation acromio-claviculaire, Capsule articulaire de l’articulation du coude, Capsule articulaire de l’articulation glénohumérale |
| Ménisques | 2 | 4 | Ménisque latéral, Ménisque médial |
| Disques intervertébraux | 23 | 23 | Disque intervertébral C2-C3, Disque intervertébral C3-C4, Disque intervertébral C4-C5 |
| Bourrelets articulaires | 2 | 4 | Bourrelet acétabulaire, Bourrelet glénoïdal |
| Bourses synoviales disponibles | 39 | 78 | Bourse iliopectinée, Bourse ansérine, Bourse bicipitoradiale |
| Cavités articulaires disponibles | 4 | 8 | Cavité articulaire du genou, Cavité articulaire de la hanche, Cavité articulaire glénohumérale |

### Système ligamentaire et tendineux

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Ligaments | 158 | 305 | Ligament acromioclaviculaire, Ligament annulaire du radius, Ligament croisé antérieur |
| Tendons | 4 | 8 | Tendon calcanéen, Tendon intermédiaire du muscle digastrique, Tendon du long extenseur des orteils |
| Structures de stabilisation | 19 | 38 | Septum intermusculaire antérieur de la jambe, Rétinaculum des extenseurs du poignet, Rétinaculum des fléchisseurs de la cheville |
| Gaines tendineuses | 20 | 40 | Gaine tendineuse commune des fléchisseurs, Gaine tendineuse commune des muscles fibulaires, Partie cruciforme de la gaine fibreuse des doigts |
| Zones d’insertion | – | 728 | zones colorées sur les os |

### Système cardiovasculaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Cœur et cavités cardiaques | 8 | 8 | Muscle papillaire antérieur du ventricule droit, Muscle papillaire inférieur du ventricule gauche, Muscle papillaire inférieur du ventricule droit |
| Valves | 11 | 11 | Valvule semilunaire antérieure de la valve pulmonaire, Cuspide inférieure de la valve atrioventriculaire droite, Valvule coronaire aortique gauche |
| Aorte | 4 | 4 | Aorte abdominale, Arc aortique, Aorte ascendante |
| Artères | 252 | 428 | Branche profonde de l’artère transverse du cou, Branche superficielle de l’artère transverse du cou, Artère récurrente ulnaire |
| Artérioles disponibles | – | – | entrée et sortie du capillaire agrandi (page Physiologie, « Échanges dans un capillaire ») |
| Veines | 150 | 232 | Veine cardiaque tributaire du sinus coronaire, Veine hémi-azygos accessoire, Veine angulaire |
| Veinules disponibles | – | – | entrée et sortie du capillaire agrandi (page Physiologie, « Échanges dans un capillaire ») |
| Réseaux coronaires | 12 | 12 | Veine cardiaque tributaire du sinus coronaire, Artère interventriculaire antérieure, Sinus coronaire |
| Circulation pulmonaire | 8 | 8 | Bifurcation du tronc pulmonaire, Veine pulmonaire inférieure gauche, Artère pulmonaire gauche |
| Réseaux capillaires pédagogiques | – | – | capillaire agrandi (page Physiologie, « Échanges dans un capillaire ») |

### Système nerveux

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Encéphale | 172 | 290 | Sillon collatéral transverse postérieur, Noyau accessoire du nerf oculomoteur, Adénohypophyse |
| Hémisphères cérébraux | 54 | 108 | Sillon collatéral transverse postérieur, Gyrus angulaire, Sillon occipital antérieur |
| Cervelet | 4 | 7 | Lingula du cervelet, Pédoncule cérébelleux supérieur, Tente du cervelet |
| Tronc cérébral | 8 | 15 | Aqueduc du mésencéphale, Base du pédoncule, Moelle allongée |
| Moelle épinière | 16 | 18 | Tractus corticospinal antérieur, Corne antérieure de la moelle épinière, Canal central de la moelle |
| Nerfs crâniens | 12 | 24 | Nerf abducens (VI), Nerf accessoire (XI), Nerf facial (VII) |
| Nerfs périphériques | 112 | 224 | Branche communicante du nerf médian avec le nerf ulnaire, Nerf abducens (VI), Nerf accessoire (XI) |
| Plexus nerveux | 13 | 26 | Division antérieure du tronc inférieur du plexus brachial, Division antérieure du tronc moyen du plexus brachial, Division antérieure du tronc supérieur du plexus brachial |
| Ganglions | 2 | 4 | Ganglions du tronc sympathique, Ganglion spinal |
| Système nerveux autonome disponible | 3 | 6 | Ganglions du tronc sympathique, Nerfs sympathiques, Tronc sympathique |

### Système respiratoire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Fosses nasales | 6 | 8 | Os ethmoïde, Cornet nasal inférieur, Muqueuse de la cavité nasale |
| Pharynx | 9 | 15 | Constricteur inférieur du pharynx, Laryngopharynx, Constricteur moyen du pharynx |
| Larynx | 8 | 12 | Partie ary-épiglottique du muscle aryténoïdien oblique, Cartilage aryténoïde, Cartilage cricoïde |
| Trachée | 1 | 1 | Trachée |
| Bronches | 28 | 28 | Bronche segmentaire basale antéromédiale du poumon gauche, Bronche segmentaire basale antérieure du poumon gauche (BVIII), Bronche segmentaire basale antérieure du poumon droit (BVIII) |
| Bronchioles disponibles | 2 | 2 | Bronchioles du poumon droit, Bronchioles du poumon gauche |
| Lobes pulmonaires | 5 | 5 | Lobe inférieur du poumon gauche, Lobe inférieur du poumon droit, Lobe moyen du poumon droit |
| Diaphragme | 1 | 1 | Diaphragme |
| Plèvres | 1 | 1 | Plèvre |
| Alvéoles dans une représentation pédagogique adaptée | – | – | alvéole agrandie (page Physiologie, « Échanges dans une alvéole ») |

### Système digestif

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Cavité buccale | 4 | 4 | Gencive, Oropharynx, Palais mou |
| Langue | 1 | 1 | Langue |
| Dents | 16 | 32 | Canine inférieure, Première molaire inférieure, Première prémolaire inférieure |
| Glandes salivaires | 7 | 14 | Glande parotide accessoire, Glande parotide, Glande sublinguale |
| Œsophage | 1 | 1 | Œsophage |
| Estomac | 2 | 2 | Muqueuse de l’estomac, Estomac |
| Foie | 9 | 9 | Segment antérolatéral droit du foie (VI), Segment antéromédial droit du foie (V), Segment antérolatéral gauche du foie (III) |
| Vésicule biliaire | 1 | 1 | Vésicule biliaire |
| Pancréas | 3 | 3 | Conduit pancréatique accessoire, Pancréas, Conduit pancréatique |
| Duodénum | 1 | 1 | Duodénum |
| Jéjunum | 1 | 1 | Jéjunum |
| Iléon | 1 | 1 | Iléon |
| Côlon | 5 | 5 | Mésocôlon, Côlon transverse, Côlon sigmoïde |
| Appendice | 2 | 2 | Méso-appendice, Appendice vermiforme |
| Rectum | 1 | 1 | Rectum |
| Conduits associés | 5 | 7 | Conduit pancréatique accessoire, Conduit cholédoque, Conduit pancréatique |

### Système urinaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Reins | 7 | 14 | Rein, Colonnes rénales, Papilles rénales |
| Bassinets rénaux | 1 | 2 | Bassinet (pelvis rénal) |
| Uretères | 1 | 2 | Uretère |
| Vessie | 1 | 1 | Vessie |
| Urètre | 1 | 1 | Urètre |
| Néphron dans une représentation pédagogique agrandie | – | – | néphron agrandi (page Physiologie, « Travail d’un néphron ») |

### Système lymphatique et immunitaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Vaisseaux lymphatiques | – | – | trajets reconstruits entre les nœuds (page Physiologie, « Circulation de la lymphe ») |
| Ganglions lymphatiques | 105 | 158 | Nœud lymphatique tibial antérieur, Nœud lymphatique fibulaire, Nœud lymphatique inguinal profond intermédiaire |
| Rate | 1 | 1 | Rate |
| Thymus | 2 | 2 | Lobe gauche du thymus, Lobe droit du thymus |
| Amygdales | 1 | 2 | Tonsille palatine |
| Principaux conduits lymphatiques | – | – | conduit thoracique et conduit droit : trajets reconstruits (page Physiologie, « Circulation de la lymphe ») |

### Système endocrinien

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Hypophyse | 2 | 2 | Adénohypophyse, Neurohypophyse |
| Hypothalamus | 1 | 1 | Hypothalamus |
| Thyroïde | 1 | 1 | Glande thyroïde |
| Parathyroïdes | 2 | 4 | Glande parathyroïde inférieure, Glande parathyroïde supérieure |
| Glandes surrénales | 1 | 2 | Glande surrénale |
| Pancréas endocrine | 1 | 1 | Pancréas |
| Glande pinéale | 1 | 1 | Glande pinéale |

### Système génital masculin

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Organes génitaux | 10 | 15 | Corps caverneux du pénis, Corps spongieux du pénis, Conduit déférent |

### Organes sensoriels

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Yeux et structures oculaires | 7 | 14 | Chambre antérieure du globe oculaire, Cornée, Iris |
| Oreille externe | 9 | 18 | Incisure antérieure de l’auricule, Anthélix, Apex de l’auricule |
| Oreille moyenne | 5 | 10 | Corde du tympan, Membrane tympanique, Marteau |
| Oreille interne et équilibre | 6 | 12 | Nerf vestibulocochléaire (VIII), Cochlée, Vestibule de l’oreille interne |
| Structures olfactives | 2 | 4 | Nerf olfactif (I), Sillon olfactif |
| Structures gustatives disponibles | 1 | 1 | Langue |

### Tissus et structures complémentaires

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Tissus adipeux | 3 | 4 | Grand omentum, Coussinet adipeux infrapatellaire, Petit omentum |
| Fascias | 32 | 62 | Fascia antébrachial, Septum intermusculaire antérieur de la jambe, Lame antérieure du fascia thoracolombaire |
| Membranes | 9 | 18 | Membrane intercostale externe, Membrane intercostale interne, Membrane interosseuse de l’avant-bras |
| Cavités corporelles | 3 | 3 | Muqueuse de la cavité nasale, Sinus de l’os frontal, Sinus de l’os sphénoïdal |
| Enveloppes et protection | 5 | 6 | Faux du cerveau, Dure-mère spinale, Tente du cervelet |

## Par région (§8)

| Région | Structures |
|---|--:|
| Tête | 484 |
| — Crâne | 356 |
| — Face | 103 |
| — Front | 11 |
| — Tempes | 17 |
| — Yeux | 85 |
| — Nez | 6 |
| — Oreilles | 71 |
| — Bouche | 26 |
| — Mâchoire | 101 |
| — Région occipitale | 8 |
| Cou | 220 |
| — Gorge | 121 |
| — Nuque | 60 |
| Tronc | 646 |
| — Thorax | 364 |
| — Pectoraux | 58 |
| — Abdomen | 245 |
| — Dos | 83 |
| — Région scapulaire | 43 |
| — Région lombaire | 29 |
| — Bassin | 120 |
| — Région pelvienne | 30 |
| Membre supérieur | 350 |
| — Épaule | 115 |
| — Bras | 47 |
| — Coude | 78 |
| — Avant-bras | 58 |
| — Poignet | 110 |
| — Main | 71 |
| — Paume | 42 |
| — Doigts | 54 |
| Membre inférieur | 430 |
| — Hanche | 142 |
| — Région fessière | 21 |
| — Cuisse | 53 |
| — Genou | 102 |
| — Creux poplité | 38 |
| — Jambe | 49 |
| — Mollet | 13 |
| — Cheville | 66 |
| — Pied | 144 |
| — Plante du pied | 48 |
| — Orteils | 47 |

## Reliefs, faces et parties nommés

**759 noms** sur 91 structures, placés en 1088 points (droite et gauche comptées séparément). Ils s’affichent dans l’onglet Anatomie des fiches et se trouvent par la recherche.

## Origine des formes

| Source | Structures |
|---|--:|
| Z-Anatomy (CC BY-SA 4.0) | 1816 |
| BodyParts3D (CC BY 4.0) | 1 |
| HuBMAP / Human Reference Atlas (CC BY 4.0) | 6 |
| Formes construites pour Anatomia (illustration) | 53 |

## Éléments demandés mais absents

Aucun.
