# Couverture anatomique

Fichier généré par `scripts/validation/couverture.py` à partir de `public/data/atlas.json` : chaque nombre est compté dans les données publiées.

- **1830 structures distinctes** (un nom = une structure, droite et gauche comptées une fois).
- **3196 pièces 3D sélectionnables** (droite et gauche comptées séparément).
- **705 zones d’attache musculaire** (origines et terminaisons) affichables en plus.

## Par système

| Système | Structures | Pièces 3D | Texte propre à la structure ou à sa famille | Fiche détaillée |
|---|--:|--:|--:|--:|
| Peau et téguments | 129 | 256 | 0 | 0 |
| Fascias et aponévroses | 32 | 62 | 30 | 30 |
| Muscles | 235 | 468 | 233 | 233 |
| Tendons et ligaments | 200 | 389 | 196 | 196 |
| Articulations | 116 | 183 | 112 | 112 |
| Squelette | 159 | 277 | 159 | 159 |
| Cœur | 19 | 19 | 19 | 19 |
| Artères | 251 | 427 | 57 | 57 |
| Veines | 150 | 232 | 42 | 42 |
| Encéphale et moelle | 169 | 287 | 124 | 124 |
| Nerfs | 128 | 255 | 45 | 45 |
| Organes sensoriels | 23 | 46 | 19 | 19 |
| Appareil respiratoire | 37 | 37 | 37 | 37 |
| Appareil digestif | 47 | 53 | 47 | 47 |
| Appareil urinaire | 10 | 18 | 10 | 10 |
| Appareil génital | 9 | 14 | 9 | 9 |
| Système endocrinien | 7 | 10 | 7 | 7 |
| Système lymphatique | 109 | 163 | 109 | 109 |

## Élément par élément (§7 du cahier des charges)

### Système tégumentaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Surface corporelle | 129 | 256 | Région anale, Angle de la bouche, Incisure antérieure de l’auricule |
| Peau | 59 | 118 | Région anale, Région antérieure de la cheville, Région antérieure du bras |
| Épiderme | 0 | 0 | **absent des sources libres retenues** |
| Derme | 0 | 0 | **absent des sources libres retenues** |
| Hypoderme | 0 | 0 | **absent des sources libres retenues** |
| Tissus sous-cutanés | 8 | 16 | Bourse acromiale sous-cutanée, Bourse sous-cutanée de la malléole latérale, Bourse sous-cutanée de la malléole médiale |
| Structures associées disponibles | 7 | 12 | Sourcil, Cils, Poils de sourcil |

### Système musculaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Muscles | 235 | 468 | Partie abdominale du grand pectoral, Petit adducteur, Opposant du petit orteil |
| Tendons | 4 | 8 | Tendon calcanéen, Tendon intermédiaire du muscle digastrique, Tendon du long extenseur des orteils |
| Aponévroses | 3 | 6 | Aponévrose épicrânienne, Aponévrose palmaire, Aponévrose plantaire |
| Fascias disponibles | 20 | 38 | Fascia antébrachial, Lame antérieure du fascia thoracolombaire, Fascia brachial |
| Origines et insertions | – | 705 | zones colorées sur les os |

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
| Os des mains | 12 | 24 | Capitatum, Cinquième métacarpien, Premier métacarpien |
| Bassin | 1 | 2 | Os coxal |
| Fémurs | 1 | 2 | Fémur |
| Rotules | 1 | 2 | Patella |
| Tibias | 1 | 2 | Tibia |
| Fibulas | 1 | 2 | Fibula |
| Os des pieds | 12 | 24 | Calcanéus, Os cuboïde, Cinquième métatarsien |
| Dents | 14 | 28 | Canine inférieure, Première molaire inférieure, Première prémolaire inférieure |

### Système articulaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Cartilages | 18 | 33 | Cartilage aryténoïde, Cartilage corniculé, Cartilage costal de la huitième côte |
| Capsules articulaires | 16 | 32 | Capsule articulaire de l’articulation acromio-claviculaire, Capsule articulaire de l’articulation du coude, Capsule articulaire de l’articulation glénohumérale |
| Ménisques | 6 | 12 | Ligament méniscotibial antérieur (Ménisque latéral), Ligament méniscotibial antérieur (Ménisque médial), Ménisque latéral |
| Disques intervertébraux | 23 | 23 | Disque intervertébral C2-C3, Disque intervertébral C3-C4, Disque intervertébral C4-C5 |
| Bourrelets articulaires | 2 | 4 | Bourrelet acétabulaire, Bourrelet glénoïdal |
| Bourses synoviales disponibles | 39 | 78 | Bourse iliopectinée, Bourse ansérine, Bourse bicipitoradiale |
| Cavités articulaires disponibles | 0 | 0 | **absent des sources libres retenues** |

### Système ligamentaire et tendineux

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Ligaments | 158 | 305 | Ligament acromioclaviculaire, Ligament annulaire du radius, Ligament croisé antérieur |
| Tendons | 4 | 8 | Tendon calcanéen, Tendon intermédiaire du muscle digastrique, Tendon du long extenseur des orteils |
| Structures de stabilisation | 19 | 38 | Septum intermusculaire antérieur de la jambe, Rétinaculum des extenseurs du poignet, Rétinaculum des fléchisseurs de la cheville |
| Gaines tendineuses | 20 | 40 | Gaine tendineuse commune des fléchisseurs, Gaine tendineuse commune des muscles fibulaires, Partie cruciforme de la gaine fibreuse des doigts |
| Zones d’insertion | – | 705 | zones colorées sur les os |

### Système cardiovasculaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Cœur et cavités cardiaques | 8 | 8 | Muscle papillaire antérieur du ventricule droit, Muscle papillaire inférieur du ventricule gauche, Muscle papillaire inférieur du ventricule droit |
| Valves | 11 | 11 | Valvule semilunaire antérieure de la valve pulmonaire, Cuspide inférieure de la valve atrioventriculaire droite, Valvule coronaire aortique gauche |
| Aorte | 4 | 4 | Aorte abdominale, Arc aortique, Aorte ascendante |
| Artères | 252 | 428 | Branche profonde de l’artère transverse du cou, Branche superficielle de l’artère transverse du cou, Artère récurrente ulnaire |
| Artérioles disponibles | 0 | 0 | **absent des sources libres retenues** |
| Veines | 150 | 232 | Veine cardiaque tributaire du sinus coronaire, Veine hémi-azygos accessoire, Veine angulaire |
| Veinules disponibles | 0 | 0 | **absent des sources libres retenues** |
| Réseaux coronaires | 12 | 12 | Veine cardiaque tributaire du sinus coronaire, Artère interventriculaire antérieure, Sinus coronaire |
| Circulation pulmonaire | 8 | 8 | Bifurcation du tronc pulmonaire, Veine pulmonaire inférieure gauche, Artère pulmonaire gauche |
| Réseaux capillaires pédagogiques | – | – | capillaire agrandi (page Physiologie, « Circulation sanguine ») |

### Système nerveux

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Encéphale | 172 | 290 | Sillon collatéral transverse postérieur, Noyau accessoire du nerf oculomoteur, Adénohypophyse |
| Hémisphères cérébraux | 54 | 108 | Sillon collatéral transverse postérieur, Gyrus angulaire, Sillon occipital antérieur |
| Cervelet | 6 | 9 | Tractus spinocérébelleux antérieur, Lingula du cervelet, Tractus spinocérébelleux postérieur |
| Tronc cérébral | 8 | 15 | Aqueduc du mésencéphale, Base du pédoncule, Moelle allongée |
| Moelle épinière | 16 | 18 | Tractus corticospinal antérieur, Corne antérieure de la moelle épinière, Canal central de la moelle |
| Nerfs crâniens | 12 | 24 | Nerf abducens (VI), Nerf accessoire (XI), Nerf facial (VII) |
| Nerfs périphériques | 112 | 224 | Branche communiquante du nerf médian avec le nerf ulnaire, Nerf abducens (VI), Nerf accessoire (XI) |
| Plexus nerveux | 11 | 22 | Division antérieure du tronc inférieur du plexus brachial, Division antérieure du tronc moyen du plexus brachial, Division antérieure du tronc supérieur du plexus brachial |
| Ganglions | 2 | 4 | Ganglions du tronc sympathique, Ganglion spinal |
| Système nerveux autonome disponible | 3 | 6 | Ganglions du tronc sympathique, Nerfs sympathiques, Tronc sympathique |

### Système respiratoire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Fosses nasales | 9 | 16 | Muscle abaisseur du septum nasal, Cornet nasal inférieur, Muqueuse de la cavité nasale |
| Pharynx | 12 | 21 | Artère pharyngienne ascendante, Ligament cricopharyngien, Nerf glossopharyngien (IX) |
| Larynx | 10 | 15 | Partie ary-épiglottique du muscle aryténoïdien oblique, Cartilage aryténoïde, Cartilage cricoïde |
| Trachée | 1 | 1 | Trachée |
| Bronches | 28 | 28 | Bronche segmentaire basale antéromédiale du poumon gauche, Bronche segmentaire basale antérieure du poumon gauche (BVIII), Bronche segmentaire basale antérieure du poumon droit (BVIII) |
| Bronchioles disponibles | 0 | 0 | **absent des sources libres retenues** |
| Lobes pulmonaires | 25 | 25 | Bronche segmentaire basale antéromédiale du poumon gauche, Bronche segmentaire basale antérieure du poumon gauche (BVIII), Bronche segmentaire basale antérieure du poumon droit (BVIII) |
| Diaphragme | 1 | 1 | Diaphragme |
| Plèvres | 1 | 1 | Plèvre |
| Alvéoles dans une représentation pédagogique adaptée | – | – | alvéole agrandie (page Physiologie, « Échanges gazeux ») |

### Système digestif

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Cavité buccale | 9 | 15 | Artère buccale, Nerf buccal, Région buccale |
| Langue | 5 | 9 | Gyrus lingual, Nerf lingual, Veine linguale |
| Dents | 14 | 28 | Canine inférieure, Première molaire inférieure, Première prémolaire inférieure |
| Glandes salivaires | 7 | 14 | Glande parotide accessoire, Glande parotide, Glande sublinguale |
| Œsophage | 1 | 1 | Œsophage |
| Estomac | 2 | 2 | Muqueuse de l’estomac, Estomac |
| Foie | 10 | 10 | Segment antérolatéral droit du foie (VI), Segment antéromédial droit du foie (V), Veine porte du foie |
| Vésicule biliaire | 2 | 2 | Nœud lymphatique cystique, Vésicule biliaire |
| Pancréas | 8 | 8 | Conduit pancréatique accessoire, Artère pancréaticoduodénale antéro-inférieure, Nœuds lymphatiques pancréatiques inférieurs |
| Duodénum | 5 | 5 | Artère pancréaticoduodénale antéro-inférieure, Duodénum, Artère gastroduodénale |
| Jéjunum | 1 | 1 | Jéjunum |
| Iléon | 1 | 1 | Iléon |
| Côlon | 6 | 6 | Artère marginale du côlon, Mésocôlon, Côlon transverse |
| Appendice | 2 | 2 | Méso-appendice, Appendice vermiforme |
| Rectum | 1 | 1 | Rectum |
| Conduits associés | 5 | 7 | Conduit pancréatique accessoire, Conduit cholédoque, Conduit pancréatique |

### Système urinaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Reins | 18 | 28 | Branche antérieure de l’artère rénale, Freins capsulaires (rétinaculums du col fémoral), Artère surrénale inférieure |
| Bassinets rénaux | 1 | 2 | Bassinet (pelvis rénal) |
| Uretères | 1 | 2 | Uretère |
| Vessie | 1 | 1 | Vessie |
| Urètre | 1 | 1 | Urètre |
| Néphron dans une représentation pédagogique agrandie | – | – | néphron agrandi (page Physiologie, « Formation de l’urine ») |

### Système lymphatique et immunitaire

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Vaisseaux lymphatiques | 105 | 158 | Nœud lymphatique tibial antérieur, Nœud lymphatique fibulaire, Nœud lymphatique inguinal profond intermédiaire |
| Ganglions lymphatiques | 105 | 158 | Nœud lymphatique tibial antérieur, Nœud lymphatique fibulaire, Nœud lymphatique inguinal profond intermédiaire |
| Rate | 1 | 1 | Rate |
| Thymus | 2 | 2 | Lobe gauche du thymus, Lobe droit du thymus |
| Amygdales | 2 | 4 | Tonsille palatine, Tonsille du cervelet |
| Principaux conduits lymphatiques | 0 | 0 | **absent des sources libres retenues** |

### Système endocrinien

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Hypophyse | 2 | 2 | Adénohypophyse, Neurohypophyse |
| Hypothalamus | 1 | 1 | Hypothalamus |
| Thyroïde | 1 | 1 | Glande thyroïde |
| Parathyroïdes | 2 | 4 | Glande parathyroïde inférieure, Glande parathyroïde supérieure |
| Glandes surrénales | 2 | 4 | Artère surrénale inférieure, Glande surrénale |
| Pancréas endocrine | 8 | 8 | Conduit pancréatique accessoire, Artère pancréaticoduodénale antéro-inférieure, Nœuds lymphatiques pancréatiques inférieurs |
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
| Oreille interne et équilibre | 10 | 18 | Tractus vestibulospinal latéral, Tractus vestibulospinal médial, Nerf vestibulaire |
| Structures olfactives | 2 | 4 | Nerf olfactif (I), Sillon olfactif |
| Structures gustatives disponibles | 1 | 2 | Papilles rénales |

### Tissus et structures complémentaires

| Élément demandé | Structures | Pièces 3D | Exemples |
|---|--:|--:|---|
| Tissus adipeux | 1 | 2 | Coussinet adipeux infrapatellaire |
| Fascias | 32 | 62 | Fascia antébrachial, Septum intermusculaire antérieur de la jambe, Lame antérieure du fascia thoracolombaire |
| Membranes | 9 | 18 | Membrane intercostale externe, Membrane intercostale interne, Membrane interosseuse de l’avant-bras |
| Cavités corporelles | 2 | 3 | Cavité de la conque, Muqueuse de la cavité nasale |
| Enveloppes et protection | 3 | 4 | Faux du cerveau, Dure-mère spinale, Tente du cervelet |

## Par région (§8)

| Région | Structures |
|---|--:|
| Tête | 475 |
| — Crâne | 360 |
| — Face | 99 |
| — Front | 11 |
| — Tempes | 12 |
| — Yeux | 82 |
| — Nez | 6 |
| — Oreilles | 67 |
| — Bouche | 28 |
| — Mâchoire | 97 |
| — Région occipitale | 14 |
| Cou | 214 |
| — Gorge | 121 |
| — Nuque | 60 |
| Tronc | 628 |
| — Thorax | 356 |
| — Pectoraux | 54 |
| — Abdomen | 242 |
| — Dos | 80 |
| — Région scapulaire | 44 |
| — Région lombaire | 26 |
| — Bassin | 117 |
| — Région pelvienne | 26 |
| Membre supérieur | 339 |
| — Épaule | 111 |
| — Bras | 46 |
| — Coude | 73 |
| — Avant-bras | 58 |
| — Poignet | 107 |
| — Main | 70 |
| — Paume | 38 |
| — Doigts | 53 |
| Membre inférieur | 417 |
| — Hanche | 139 |
| — Région fessière | 20 |
| — Cuisse | 52 |
| — Genou | 99 |
| — Creux poplité | 40 |
| — Jambe | 49 |
| — Mollet | 14 |
| — Cheville | 63 |
| — Pied | 142 |
| — Plante du pied | 50 |
| — Orteils | 46 |

## Origine des formes

| Source | Structures |
|---|--:|
| Z-Anatomy (CC BY-SA 4.0) | 1812 |
| BodyParts3D (CC BY 4.0) | 1 |
| HuBMAP / Human Reference Atlas (CC BY 4.0) | 6 |
| Formes construites pour Anatomia (illustration) | 11 |

## Éléments demandés mais absents

- Système tégumentaire : Épiderme.
- Système tégumentaire : Derme.
- Système tégumentaire : Hypoderme.
- Système articulaire : Cavités articulaires disponibles.
- Système cardiovasculaire : Artérioles disponibles.
- Système cardiovasculaire : Veinules disponibles.
- Système respiratoire : Bronchioles disponibles.
- Système lymphatique et immunitaire : Principaux conduits lymphatiques.
