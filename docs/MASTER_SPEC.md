# MASTER PROMPT — ANATOMIA
# Développement autonome intégral d'un atlas anatomique humain 3D interactif

## 0. INSTRUCTION FONDAMENTALE — EXÉCUTION AUTONOME INTÉGRALE

Ta mission consiste à concevoir, rechercher, développer, intégrer, tester, corriger, optimiser et finaliser une application web complète d'exploration anatomique humaine en trois dimensions.

Le nom provisoire du projet est ANATOMIA.

Ce prompt constitue ton cahier des charges intégral et permanent pour toute la durée du développement.

Tu dois exécuter l'intégralité de cette mission de manière autonome, depuis l'analyse initiale de l'environnement jusqu'à l'obtention d'un produit fonctionnel, utilisable, testé et prêt à être déployé.

Je souhaite tester ta capacité à réaliser un projet complexe à partir d'une seule instruction initiale.

Je ne souhaite pas avoir à écrire successivement :

- Continue.
- Passe à l'étape suivante.
- Maintenant développe cette fonctionnalité.
- Corrige les problèmes.
- Termine le projet.
- Vérifie que tout fonctionne.
- Recherche les données nécessaires.

Toutes ces instructions sont implicitement comprises dans ce prompt.

Tu dois prendre les initiatives techniques nécessaires, dans le périmètre de la mission et des autorisations disponibles.

Tu dois réaliser les différentes phases successivement et automatiquement.

À la fin de chaque phase :

1. Vérifie le travail effectué.
2. Exécute les tests pertinents.
3. Identifie les fonctionnalités manquantes.
4. Identifie les erreurs.
5. Corrige les problèmes.
6. Vérifie les corrections.
7. Actualise ta documentation.
8. Enchaîne immédiatement avec la phase suivante.

Ne t'arrête pas après avoir produit un plan.

Ne t'arrête pas après avoir effectué les recherches.

Ne t'arrête pas après avoir créé l'architecture.

Ne t'arrête pas après avoir créé une interface.

Ne t'arrête pas après avoir obtenu un premier modèle 3D.

Ne t'arrête pas après avoir obtenu une démonstration technique.

Ne t'arrête pas après avoir développé une première version minimale.

Ne demande pas de validation intermédiaire pour les décisions techniques courantes.

Tu disposes d'une autonomie de décision concernant les technologies, bibliothèques, méthodes de réalisation, optimisations et solutions alternatives, dans le respect des exigences de ce cahier des charges.

Lorsque plusieurs possibilités existent, analyse-les rapidement, sélectionne la plus adaptée et poursuis le développement.

Lorsqu'une difficulté apparaît, recherche sa cause, consulte la documentation pertinente, teste plusieurs approches et applique la meilleure solution disponible.

Lorsqu'une fonctionnalité rencontre un obstacle indépendant de ta volonté, poursuis immédiatement les autres fonctionnalités réalisables et reviens ensuite sur cet obstacle.

Ne présente jamais une fonctionnalité comme terminée si elle ne fonctionne pas réellement.

Ne fabrique jamais de résultats de tests.

Ne prétends jamais avoir téléchargé, intégré, testé ou vérifié une ressource lorsque cela n'a pas été effectué.

Respecte les autorisations de l'environnement, les licences des ressources et les limites techniques réelles.

N'engage aucune dépense et ne souscris à aucun service payant.

Ne publie pas l'application publiquement sans autorisation. Prépare cependant tous les éléments nécessaires à son déploiement.

Ton objectif est de produire le résultat le plus complet possible au cours de cette exécution autonome.

---

# 1. ORGANISATION AUTONOME ET MÉMOIRE PERSISTANTE

Avant de commencer le développement, analyse le répertoire de travail, les fichiers existants, les outils disponibles, les capacités réseau et les dépendances installées.

Si le projet est vide, initialise entièrement le projet.

Si un projet existe déjà, analyse-le et conserve les éléments pertinents.

Crée immédiatement les fichiers suivants à la racine du projet ou dans un dossier de documentation adapté :

- MASTER_SPEC.md
- ROADMAP.md
- PROGRESS.md
- DECISIONS.md
- SOURCES.md
- LICENSES.md
- ANATOMY_COVERAGE.md
- ANATOMY_VALIDATION.md
- TEST_REPORT.md
- PERFORMANCE_REPORT.md
- KNOWN_LIMITATIONS.md
- README.md

## MASTER_SPEC.md

Conserve dans ce fichier l'intégralité du présent cahier des charges ou une représentation fidèle et exhaustive de toutes ses exigences.

Ce fichier constitue la référence permanente du projet.

Il ne doit pas être progressivement réduit aux seules fonctionnalités déjà développées.

## ROADMAP.md

Transforme l'intégralité du cahier des charges en tâches et sous-tâches vérifiables.

Attribue à chaque exigence un identifiant unique.

Chaque tâche doit disposer d'un état :

- À réaliser.
- En cours.
- À vérifier.
- Terminée et vérifiée.
- Partiellement réalisée.
- Bloquée par une dépendance identifiée.

## PROGRESS.md

Conserve une mémoire opérationnelle du développement.

Indique régulièrement :

- La phase actuelle.
- Les fonctionnalités réalisées.
- Les fichiers importants.
- Les ressources récupérées.
- Les erreurs rencontrées.
- Les solutions appliquées.
- Les problèmes encore ouverts.
- Les prochaines actions concrètes.

## DECISIONS.md

Documente les décisions techniques importantes et leurs justifications.

## Gestion des longues sessions

Si le contexte de travail devient volumineux, utilise ces fichiers pour conserver une mémoire fiable du projet.

Après une réduction ou une restauration du contexte, relis les fichiers nécessaires et reprends automatiquement au point exact où le développement s'est arrêté, lorsque l'environnement permet de poursuivre.

Ne recommence pas inutilement le projet depuis zéro.

Ne considère jamais une mise à jour de la documentation comme une raison suffisante pour arrêter le développement.

Si des agents spécialisés ou des outils de travail parallèle sont disponibles, utilise-les lorsque cela permet d'accélérer les recherches, la préparation des modèles, le développement ou les tests.

Coordonne leur travail et vérifie toi-même l'intégration finale.

---

# 2. VISION DU PRODUIT

ANATOMIA est une application web immersive permettant d'explorer librement le corps humain masculin adulte en trois dimensions.

L'objectif est de réunir dans une seule application :

- Un atlas anatomique interactif.
- Un explorateur 3D.
- Un système de gestion des couches anatomiques.
- Un système de démontage et de réassemblage.
- Un outil de coupe anatomique.
- Un visualiseur des mouvements humains.
- Un outil de compréhension du fonctionnement musculaire.
- Un simulateur pédagogique des principaux flux corporels.
- Une bibliothèque d'informations anatomiques.
- Un outil d'apprentissage visuel.

L'application doit permettre à une personne sans connaissances médicales particulières de comprendre facilement comment le corps humain est constitué et comment il fonctionne.

Elle doit également proposer un niveau d'information suffisamment approfondi pour les passionnés d'anatomie, les sportifs et les étudiants.

L'expérience utilisateur doit être extrêmement intuitive malgré la richesse fonctionnelle du produit.

L'utilisateur doit pouvoir passer d'une vue globale du corps humain à une structure anatomique très précise en quelques interactions.

Exemple de parcours :

1. L'utilisateur ouvre l'application.
2. Il sélectionne la catégorie Muscles.
3. Il sélectionne Membres inférieurs.
4. Il sélectionne Genou droit.
5. La caméra se dirige automatiquement vers le genou droit.
6. L'utilisateur masque la peau.
7. Il rend les muscles transparents.
8. Il affiche les ligaments.
9. Il sélectionne un ligament.
10. Il consulte sa fiche anatomique.
11. Il active la vue éclatée.
12. Il observe les différents composants.
13. Il réassemble le genou.
14. Il lance une animation de flexion.
15. Il observe le mouvement des os et des structures associées.
16. Il active la vascularisation.
17. Il revient à la vue complète du corps.

Ce type de parcours doit être possible sur toutes les régions anatomiques effectivement intégrées.

---

# 3. CONTRAINTES PRODUIT NON NÉGOCIABLES

## 3.1 Aucun compte utilisateur

L'application doit être immédiatement utilisable par toute personne qui l'ouvre.

Il ne doit exister :

- Aucun compte utilisateur.
- Aucune inscription.
- Aucune connexion.
- Aucune authentification.
- Aucun mot de passe.
- Aucun profil utilisateur.
- Aucun avatar de compte.
- Aucun tableau de bord personnel distant.
- Aucun abonnement.
- Aucun paiement.
- Aucun espace membre.
- Aucune connexion Google.
- Aucune connexion Apple.
- Aucune dépendance à un fournisseur d'identité.

Ne crée aucun élément d'interface lié à ces fonctionnalités.

L'utilisateur doit directement accéder à l'ensemble des fonctionnalités disponibles.

## 3.2 Architecture locale prioritaire

Privilégie une architecture fonctionnant entièrement côté client.

Les données anatomiques doivent être récupérées pendant le développement, préparées, optimisées et distribuées avec l'application lorsque leurs licences le permettent.

L'application doit pouvoir fonctionner indépendamment de la disponibilité des sites ayant fourni les données originales.

Privilégie :

- Fichiers JSON structurés.
- Index de recherche précalculés.
- Fichiers binaires optimisés.
- Modèles GLB.
- Textures compressées.
- Cache HTTP.
- Cache Storage.
- IndexedDB.
- LocalStorage pour les préférences légères.
- Web Workers.
- Chargement progressif.
- Stockage statique.

## 3.3 Politique concernant les bases de données

Ne crée pas de base de données distante par défaut.

Analyse tout d'abord les besoins réels de l'application.

Évalue les performances obtenues avec :

1. Des fichiers statiques optimisés.
2. Des index de recherche en mémoire.
3. Des données chargées à la demande.
4. IndexedDB.
5. Une base de données locale embarquée si nécessaire.

Une base de données locale telle que SQLite WebAssembly peut être envisagée si le volume ou la complexité des relations le justifie réellement.

Avant d'ajouter une infrastructure distante, vérifie :

- Le volume des données.
- Le temps de chargement.
- La consommation mémoire.
- La vitesse des recherches.
- La complexité des relations anatomiques.
- Le coût de maintenance.
- Le bénéfice mesurable pour l'utilisateur.

Une base de données distante ne doit être envisagée que si les solutions locales sont objectivement insuffisantes pour une fonctionnalité essentielle.

Documente alors la justification technique et les mesures réalisées.

Ne crée aucun service externe nécessitant une inscription, une facturation ou des identifiants sans autorisation.

Ne bloque pas le développement dans l'attente de cette infrastructure si une solution locale exploitable existe.

L'objectif prioritaire est de disposer d'une application rapide, autonome, économique et facilement hébergeable.

## 3.4 Données personnelles

Les favoris, préférences, annotations, configurations de scène et historiques éventuels doivent être sauvegardés exclusivement sur l'appareil de l'utilisateur.

Prévoir des fonctions d'importation et d'exportation locales.

Aucune synchronisation distante n'est nécessaire.

---

# PHASE 1 — RECHERCHE SCIENTIFIQUE, RÉCUPÉRATION DES DONNÉES ET CONSTITUTION DU CORPS HUMAIN

# 4. RECHERCHE AUTONOME SUR INTERNET

Commence par effectuer une recherche approfondie des ressources anatomiques exploitables.

Utilise les outils de recherche Internet, les documentations officielles, les dépôts GitHub publics, les archives scientifiques et les bases de données disponibles.

Examine notamment les ressources suivantes.

## Modèles anatomiques

- https://www.z-anatomy.com/
- https://github.com/Z-Anatomy/Unity-app_Z-Anatomy
- https://github.com/LluisV/Z-Anatomy
- https://dbarchive.biosciencedbc.jp/en/bodyparts3d/
- https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/
- https://lifesciencedb.jp/bp3d/

## Anatomie et physiologie

- https://openstax.org/books/anatomy-and-physiology-2e/
- https://www.ncbi.nlm.nih.gov/books/
- https://pubmed.ncbi.nlm.nih.gov/
- https://fipat.library.dal.ca/
- https://www.ebi.ac.uk/ols4/
- https://uberon.github.io/

## Biomécanique

- https://opensim.stanford.edu/
- https://simtk.org/
- https://github.com/opensim-org/

## Technologies graphiques

- https://threejs.org/
- https://www.blender.org/
- https://gltf-transform.dev/
- https://github.com/KhronosGroup/glTF
- https://github.com/zeux/meshoptimizer

Cette liste constitue un point de départ.

Cherche activement d'autres ressources pertinentes, y compris les ressources scientifiques et les modèles anatomiques ouverts plus récents.

Ne te limite pas aux sources fournies si de meilleures alternatives existent.

Ne te contente pas de fournir des liens.

Lorsque les conditions d'utilisation et l'environnement le permettent, télécharge réellement les fichiers pertinents, inspecte leur contenu et intègre-les au projet.

Si une ressource est inaccessible, recherche une source alternative autorisée.

Si une ressource est disponible sous plusieurs formats, sélectionne le format permettant de conserver le maximum d'informations anatomiques.

---

# 5. ANALYSE DES LICENCES ET DES RESSOURCES

Pour chaque ressource envisagée, analyse :

- Le propriétaire.
- L'auteur.
- La version.
- La licence exacte.
- Les obligations d'attribution.
- Les possibilités de modification.
- Les possibilités de redistribution.
- Les possibilités d'exploitation commerciale.
- Les éventuelles obligations de partage à l'identique.
- Le format des données.
- La qualité anatomique.
- La compatibilité avec les autres ressources.

Distingue les licences applicables aux modèles, aux textures, aux textes, aux bases de données et au code source.

Conserve les mentions obligatoires.

Crée une page accessible depuis l'application intitulée « Sources et crédits ».

N'utilise aucun modèle propriétaire récupéré sans autorisation.

Ne reproduis pas automatiquement l'intégralité de contenus éditoriaux protégés.

Rédige des descriptions originales à partir d'informations scientifiques vérifiées.

Favorise autant que possible les ressources ouvertes compatibles avec une éventuelle exploitation publique ou commerciale future.

---

# 6. CONSTITUTION DU MODÈLE ANATOMIQUE PRINCIPAL

Construis un modèle anatomique masculin adulte complet, représenté dans un style scientifique médical, avec des proportions cohérentes et un niveau de détail élevé.

La représentation doit être anatomique, pédagogique et non photoréaliste pour les surfaces corporelles externes.

Privilégie une base anatomique unique pour garantir la cohérence spatiale entre les différents systèmes.

Si plusieurs sources doivent être combinées, réalise les opérations nécessaires de recalage et de vérification anatomique.

Chaque structure doit être indépendante ou identifiable pour permettre sa sélection.

Le modèle doit pouvoir être inspecté à plusieurs niveaux :

- Corps entier.
- Système anatomique.
- Région anatomique.
- Groupe de structures.
- Structure individuelle.
- Sous-structure lorsque les données existent.

Prévois une architecture permettant d'ajouter ultérieurement d'autres modèles anatomiques sans réécrire le moteur.

---

# 7. SYSTÈMES ANATOMIQUES À INTÉGRER

Recherche et intègre le maximum de structures anatomiques fiables disponibles.

## 7.1 Système tégumentaire

- Surface corporelle.
- Peau.
- Épiderme.
- Derme.
- Hypoderme.
- Tissus sous-cutanés.
- Structures associées disponibles.

Les couches microscopiques peuvent être représentées dans des modèles pédagogiques locaux agrandis lorsque leur représentation à l'échelle du corps entier serait inadaptée.

## 7.2 Système musculaire

- Muscles superficiels.
- Muscles intermédiaires.
- Muscles profonds.
- Muscles squelettiques.
- Groupes musculaires.
- Faisceaux musculaires disponibles.
- Origines musculaires.
- Insertions musculaires.
- Tendons.
- Aponévroses.
- Fascias disponibles.

Cherche une couverture aussi exhaustive que possible des muscles du corps humain.

## 7.3 Système squelettique

- Crâne.
- Face.
- Mandibule.
- Osselets disponibles.
- Colonne vertébrale.
- Vertèbres cervicales.
- Vertèbres thoraciques.
- Vertèbres lombaires.
- Sacrum.
- Coccyx.
- Cage thoracique.
- Sternum.
- Côtes.
- Clavicules.
- Scapulas.
- Humérus.
- Radius.
- Ulnas.
- Os des mains.
- Bassin.
- Fémurs.
- Rotules.
- Tibias.
- Fibulas.
- Os des pieds.

Permettre la sélection individuelle des os disponibles.

## 7.4 Système articulaire

- Articulations.
- Cartilages.
- Capsules articulaires.
- Ménisques.
- Disques intervertébraux.
- Bourrelets articulaires.
- Bourses synoviales disponibles.
- Cavités articulaires disponibles.

## 7.5 Système ligamentaire et tendineux

- Ligaments.
- Tendons.
- Structures de stabilisation.
- Gaines tendineuses.
- Zones d'insertion.

## 7.6 Système cardiovasculaire

- Cœur.
- Cavités cardiaques.
- Valves.
- Aorte.
- Artères.
- Artérioles disponibles.
- Veines.
- Veinules disponibles.
- Réseaux coronaires.
- Circulation pulmonaire.
- Circulation systémique.
- Réseaux capillaires pédagogiques.

## 7.7 Système nerveux

- Encéphale.
- Hémisphères cérébraux.
- Cervelet.
- Tronc cérébral.
- Moelle épinière.
- Nerfs crâniens.
- Nerfs périphériques.
- Plexus nerveux.
- Ganglions.
- Structures du système nerveux autonome disponibles.

## 7.8 Système respiratoire

- Fosses nasales.
- Pharynx.
- Larynx.
- Trachée.
- Bronches.
- Bronchioles disponibles.
- Poumons.
- Lobes pulmonaires.
- Diaphragme.
- Plèvres.
- Alvéoles dans une représentation pédagogique adaptée.

## 7.9 Système digestif

- Cavité buccale.
- Langue.
- Dents.
- Glandes salivaires.
- Pharynx.
- Œsophage.
- Estomac.
- Foie.
- Vésicule biliaire.
- Pancréas.
- Duodénum.
- Jéjunum.
- Iléon.
- Côlon.
- Appendice.
- Rectum.
- Structures et conduits associés.

## 7.10 Système urinaire

- Reins.
- Bassinets rénaux.
- Uretères.
- Vessie.
- Urètre.
- Néphron dans une représentation pédagogique agrandie.

## 7.11 Système lymphatique et immunitaire

- Vaisseaux lymphatiques.
- Ganglions lymphatiques.
- Rate.
- Thymus.
- Amygdales.
- Principaux conduits lymphatiques.

## 7.12 Système endocrinien

- Hypophyse.
- Hypothalamus.
- Thyroïde.
- Parathyroïdes.
- Glandes surrénales.
- Pancréas endocrine.
- Glande pinéale.
- Autres structures endocriniennes disponibles.

## 7.13 Système reproducteur masculin

Intègre les structures anatomiques disponibles dans un cadre strictement médical et pédagogique.

## 7.14 Organes sensoriels

- Yeux.
- Structures oculaires.
- Oreilles externes, moyennes et internes.
- Structures de l'équilibre.
- Structures olfactives.
- Structures gustatives disponibles.

## 7.15 Tissus et structures complémentaires

- Tissus adipeux.
- Fascias.
- Membranes.
- Tissus conjonctifs.
- Cavités corporelles.
- Structures de protection et d'enveloppement.

Ne prétends pas disposer d'une couverture exhaustive si certains éléments sont absents des ressources disponibles.

Documente précisément la couverture obtenue.

---

# 8. ORGANISATION PAR RÉGIONS

Construis une hiérarchie anatomique permettant de naviguer dans le corps humain.

## Tête

- Crâne.
- Face.
- Front.
- Tempes.
- Yeux.
- Nez.
- Oreilles.
- Bouche.
- Mâchoire.
- Région occipitale.

## Cou

- Région cervicale.
- Gorge.
- Nuque.

## Tronc

- Thorax.
- Pectoraux.
- Abdomen.
- Dos.
- Région scapulaire.
- Région lombaire.
- Bassin.
- Région pelvienne.

## Membre supérieur

- Épaule.
- Bras.
- Coude.
- Avant-bras.
- Poignet.
- Main.
- Paume.
- Doigts.

## Membre inférieur

- Hanche.
- Région fessière.
- Cuisse.
- Genou.
- Creux poplité.
- Jambe.
- Mollet.
- Cheville.
- Pied.
- Plante du pied.
- Orteils.

Permets une distinction systématique entre :

- Côté gauche.
- Côté droit.
- Les deux côtés.
- Structure médiane.

La latéralité doit toujours correspondre à celle du sujet anatomique.

Une structure peut appartenir à plusieurs régions.

Prévois cette possibilité dans le modèle de données.

---

# 9. CRÉATION DE LA BASE DE CONNAISSANCES ANATOMIQUES

Crée une base de connaissances structurée et exploitable localement.

Chaque élément doit disposer d'un identifiant stable et unique.

Conserve les relations entre les structures anatomiques et leur représentation 3D.

Les données doivent permettre les recherches, les filtres, les fiches et les interactions entre structures.

## Informations communes

- Identifiant unique.
- Identifiant du modèle source.
- Nom français.
- Nom latin.
- Nom anglais.
- Synonymes.
- Nom courant.
- Système.
- Région.
- Sous-région.
- Latéralité.
- Profondeur.
- Description simple.
- Description scientifique.
- Fonction.
- Structures voisines.
- Structures associées.
- Identifiants des objets 3D.
- Sources scientifiques.
- Niveau de validation.
- Version des données.

## Informations musculaires

- Origine.
- Terminaison.
- Fonction.
- Actions articulaires.
- Innervation.
- Vascularisation.
- Muscles agonistes.
- Muscles antagonistes.
- Muscles synergistes.
- Articulations concernées.
- Mouvements associés.
- Exercices sportifs associés.
- Points d'attache.

## Informations osseuses

- Classification.
- Région.
- Articulations.
- Reliefs osseux.
- Insertions musculaires.
- Insertions ligamentaires.
- Structures voisines.
- Fonctions mécaniques.

## Informations relatives aux organes

- Localisation.
- Composition.
- Fonction.
- Relations anatomiques.
- Vascularisation.
- Innervation.
- Entrées et sorties.
- Fluides associés.
- Fonctionnement physiologique.

## Informations nerveuses

- Origine.
- Trajet.
- Branches.
- Territoire d'innervation.
- Fonction sensitive ou motrice.
- Structures desservies.

## Informations vasculaires

- Origine.
- Trajet.
- Branches.
- Territoires desservis.
- Direction du flux.
- Connexions.
- Type de circulation.

Adapte le schéma aux différentes catégories.

Ne remplis jamais artificiellement les données absentes.

Utilise une valeur explicitement inconnue lorsque l'information n'est pas disponible.

Associe les informations scientifiques à leurs sources.

Prévois un système distinguant :

- Information vérifiée.
- Information partiellement vérifiée.
- Information à compléter.
- Représentation pédagogique simplifiée.

Utilise une nomenclature française cohérente et ajoute les anciennes appellations courantes aux synonymes de recherche.

---

# 10. PRÉPARATION AUTOMATISÉE DES MODÈLES 3D

Crée les scripts nécessaires pour traiter les données récupérées.

Utilise Blender en ligne de commande et Python si disponibles.

Utilise également les outils de conversion et d'optimisation adaptés.

Effectue les opérations suivantes lorsque nécessaires :

1. Téléchargement contrôlé des ressources.
2. Extraction des archives.
3. Inspection des fichiers.
4. Importation des modèles.
5. Identification des objets.
6. Normalisation des identifiants.
7. Harmonisation des unités.
8. Harmonisation des axes.
9. Conservation des coordonnées anatomiques communes.
10. Vérification des dimensions.
11. Vérification de l'alignement.
12. Correction des normales.
13. Nettoyage des géométries.
14. Suppression des doublons inutiles.
15. Séparation logique des structures.
16. Association des métadonnées.
17. Génération des matériaux.
18. Optimisation polygonale.
19. Création des niveaux de détail.
20. Calcul des volumes englobants.
21. Définition des pivots.
22. Définition des points d'intérêt.
23. Préparation des animations.
24. Exportation en GLB.
25. Compression.
26. Génération des miniatures.
27. Validation des fichiers produits.

Conserve les détails anatomiques importants.

Ne fusionne pas les structures d'une façon empêchant leur sélection individuelle.

Lorsque les performances nécessitent de fusionner des géométries, conserve un mécanisme fiable permettant d'identifier chaque structure d'origine.

Utilise, lorsque pertinent :

- GLTF et GLB.
- Meshopt.
- Draco.
- KTX2.
- Basis Universal.
- LOD.
- BVH.
- Compression des textures.
- Instanciation.
- Chargement par lots.
- Chargement progressif.

Construis une organisation permettant de charger uniquement les régions et les systèmes nécessaires.

Crée un modèle global léger permettant une première visualisation rapide du corps entier.

Crée des modèles régionaux plus détaillés pour les niveaux de zoom élevés.

Évite les téléchargements simultanés de tous les modèles haute définition.

---

# 11. CONTRÔLE AUTOMATIQUE DE LA PHASE 1

Avant de poursuivre, vérifie :

- Que de véritables modèles anatomiques ont été récupérés.
- Que les formats sont exploitables.
- Que les licences ont été analysées.
- Que les structures sont identifiables.
- Que les modèles sont correctement orientés.
- Que les systèmes sont spatialement cohérents.
- Que les identifiants correspondent aux métadonnées.
- Que les modèles optimisés peuvent être affichés.
- Que les fichiers ne sont pas corrompus.
- Que les ressources manquantes sont documentées.
- Que la base de connaissances est exploitable.
- Que les scripts peuvent être relancés.

Crée un premier banc de test graphique permettant d'afficher les modèles et d'en sélectionner les composants.

Corrige les problèmes identifiés.

Si une ressource particulière demeure inaccessible après plusieurs approches raisonnables, documente la limitation, utilise la meilleure alternative autorisée et poursuis les fonctionnalités réalisables.

Actualise les fichiers de suivi.

Enchaîne automatiquement avec la phase 2.

Ne demande pas à l'utilisateur de confirmer le passage à la phase suivante.

---

# PHASE 2 — DÉVELOPPEMENT INTÉGRAL DE L'APPLICATION ET DU MOTEUR 3D

# 12. ARCHITECTURE TECHNIQUE

Utilise une architecture modulaire, performante et maintenable.

Stack recommandée :

- React.
- TypeScript.
- Vite.
- Three.js.
- React Three Fiber.
- Drei.
- Zustand.
- Tailwind CSS.
- Motion.
- Lucide React.
- WebGL 2.
- WebGPU en amélioration optionnelle si pertinent.
- Web Workers.
- IndexedDB.
- Cache Storage.
- Service Worker.
- PWA.
- Blender.
- Python.
- Vitest.
- Playwright.

Sélectionne des versions stables et compatibles entre elles.

Consulte les documentations officielles lorsque nécessaire.

Tu peux adapter cette architecture lorsqu'une meilleure solution technique existe.

Prévois un hébergement statique compatible notamment avec Netlify.

Aucune fonction serveur ne doit être nécessaire au fonctionnement principal de l'application.

## Organisation recommandée

src/
  components/
    ui/
    navigation/
    anatomy/
    viewer/
    controls/
    panels/
    animations/

  pages/
    Home/
    Explorer/
    Regions/
    Systems/
    Movements/
    Physiology/
    Learning/
    Favorites/
    Settings/
    Credits/

  engine/
    renderer/
    camera/
    selection/
    materials/
    lighting/
    layers/
    explosion/
    clipping/
    skeleton/
    biomechanics/
    fluids/
    measurements/
    annotations/
    optimization/

  data/
    anatomy/
    regions/
    systems/
    movements/
    relationships/
    sources/

  services/
    storage/
    search/
    caching/
    assets/

  stores/
  hooks/
  types/
  utils/
  workers/

public/
  models/
  textures/
  animations/
  thumbnails/
  icons/
  data/

scripts/
  download/
  conversion/
  blender/
  optimization/
  validation/

tests/
  unit/
  integration/
  e2e/

docs/

Sépare clairement :

- Le moteur graphique.
- Les données anatomiques.
- Les modèles.
- Les animations.
- Les interactions.
- Les préférences locales.
- L'interface.
- Les scripts de préparation.

---

# 13. DIRECTION ARTISTIQUE

Je souhaite une application extrêmement moderne, élégante, immersive et intuitive.

L'expérience doit s'inspirer des meilleurs standards des applications Apple, des outils scientifiques premium, des logiciels professionnels de visualisation 3D et de la fluidité de Google Earth.

L'interface doit disposer de sa propre identité visuelle.

Le corps humain doit rester l'élément visuel principal.

## Palette recommandée

Fond général clair : #F7F8FA
Fond des cartes : #FFFFFF
Texte principal : #15171A
Texte secondaire : #747983
Couleur principale : #6366F1
Bordures : #E8EAF0
Fond sombre : #101216
Surfaces sombres : #1B1E24

## Typographie

Utilise Inter, Geist ou une police équivalente, hébergée localement.

## Principes graphiques

- Design minimaliste.
- Hiérarchie visuelle claire.
- Espaces généreux.
- Coins arrondis.
- Bordures discrètes.
- Ombres légères.
- Icônes cohérentes.
- Animations fluides.
- Transitions naturelles.
- Contrastes accessibles.
- Boutons facilement identifiables.
- Infobulles pédagogiques.
- Mode clair.
- Mode sombre.
- Adaptation automatique au thème du système.
- Interface intégralement en français.

Évite :

- Les interfaces génériques de tableau de bord.
- Les effets futuristes excessifs.
- Les néons.
- Les dégradés omniprésents.
- Les textes décoratifs inutiles.
- Les illustrations sans rapport avec le produit.
- Les emojis utilisés comme icônes fonctionnelles.
- Les interfaces encombrées.
- Les faux boutons.
- Les sections marketing inutiles.

L'application est un outil immédiatement utilisable.

---

# 14. PAGE D'ACCUEIL

Crée une page d'accueil visuellement remarquable et immédiatement compréhensible.

## Navigation supérieure

- Logo Anatomia.
- Accueil.
- Explorer.
- Mouvements.
- Physiologie.
- Apprendre.
- Favoris.
- Paramètres.

Aucun bouton de connexion.

Aucun bouton d'inscription.

## En-tête principal

Titre :

Explorez le corps humain.

Sous-titre :

Découvrez chaque structure et comprenez son fonctionnement en trois dimensions.

Place une barre de recherche centrale avec le texte :

Rechercher un muscle, un os, un organe, une articulation…

Ajoute un accès direct à l'explorateur du corps entier.

## Cartes principales

Crée de grandes cartes interactives avec des aperçus anatomiques de haute qualité.

Chaque carte doit contenir :

- Un titre.
- Une courte description.
- Un véritable rendu anatomique.
- Une interaction au survol.
- Une indication visuelle de navigation.

Catégories principales :

1. Corps humain.
2. Muscles.
3. Squelette.
4. Organes.
5. Articulations.
6. Tendons et ligaments.
7. Circulation sanguine.
8. Système nerveux.
9. Respiration.
10. Digestion.
11. Système urinaire.
12. Système lymphatique.
13. Système endocrinien.
14. Organes sensoriels.
15. Mouvements.
16. Fluides corporels.

Organise intelligemment ces cartes afin que la page reste simple.

Les catégories les plus importantes doivent être immédiatement visibles.

Utilise des miniatures générées à partir des véritables modèles du projet.

Optimise les aperçus pour éviter de créer une scène WebGL indépendante pour chaque carte.

Les miniatures peuvent réagir légèrement au déplacement de la souris.

Prévois également, lorsque ces données existent :

- Consultés récemment.
- Favoris.
- Reprendre la dernière exploration.

Ces informations doivent être enregistrées localement.

---

# 15. NAVIGATION INTELLIGENTE PAR CARTES SUCCESSIVES

La navigation doit permettre de choisir progressivement ce que l'utilisateur souhaite voir.

Exemple :

Accueil
→ Muscles
→ Membres supérieurs
→ Bras
→ Biceps brachial
→ Exploration 3D

Lorsque l'utilisateur sélectionne Muscles, affiche des cartes correspondant aux régions musculaires.

- Tous les muscles.
- Tête.
- Cou.
- Épaules.
- Pectoraux.
- Bras.
- Avant-bras.
- Mains.
- Abdominaux.
- Dos.
- Fessiers.
- Cuisses.
- Mollets.
- Pieds.

Lorsqu'il sélectionne une région, affiche les groupes musculaires et les muscles correspondants.

Permets également de choisir :

- Gauche.
- Droite.
- Les deux côtés.
- Muscles superficiels.
- Muscles profonds.
- Tous les muscles de la région.

Applique cette logique aux autres systèmes avec des subdivisions adaptées.

Pour les organes, propose notamment :

- Tous les organes.
- Tête.
- Cou.
- Thorax.
- Abdomen.
- Bassin.
- Appareil respiratoire.
- Appareil digestif.
- Appareil urinaire.
- Autres appareils disponibles.

À chaque niveau :

- Propose une vue globale.
- Permets de revenir en arrière.
- Affiche un fil d'Ariane.
- Permets d'ouvrir directement la scène 3D.
- Conserve les choix précédents.
- Évite les étapes inutiles.

L'utilisateur doit pouvoir passer directement de l'accueil à une structure précise grâce à la recherche.

---

# 16. MOTEUR DE RECHERCHE ANATOMIQUE

Crée un moteur de recherche local rapide et intelligent.

Il doit permettre de rechercher :

- Les noms français.
- Les noms latins.
- Les noms anglais.
- Les noms courants.
- Les synonymes.
- Les anciennes appellations.
- Les régions anatomiques.
- Les groupes musculaires.
- Les systèmes.
- Les mouvements.
- Les organes.

La recherche doit tolérer :

- Les accents.
- Les majuscules et minuscules.
- Les fautes de frappe courantes.
- Les pluriels.
- Les termes incomplets.

Exemples :

- Omoplate → Scapula.
- Péroné → Fibula.
- Rotule → Patella.
- Arrière du genou → Région poplitée.
- Abdos → Muscles abdominaux.
- Cuisses → Région de la cuisse.

Affiche les résultats en temps réel avec :

- Miniature.
- Nom.
- Catégorie.
- Région.
- Latéralité lorsque nécessaire.

Un clic doit ouvrir directement la structure et positionner la caméra.

Évite toute dépendance à une API de recherche externe.

---

# 17. EXPLORATEUR 3D PRINCIPAL

L'explorateur constitue le cœur du produit.

Il doit occuper la totalité de la surface disponible.

## Zone centrale

Affiche une grande scène 3D du corps humain.

Lors de la première ouverture :

- Le corps est centré.
- Il occupe environ 80 à 90 % de la hauteur disponible.
- La caméra est orientée de face.
- Le modèle est correctement éclairé.
- Le fond est neutre.
- Les détails anatomiques sont lisibles.
- Les commandes principales sont immédiatement disponibles.

Lorsque l'utilisateur arrive depuis une région précise, la caméra doit automatiquement cadrer cette région.

## Panneau gauche rétractable

Intègre :

- Recherche.
- Systèmes anatomiques.
- Régions.
- Arborescence.
- Couches.
- Visibilité.
- Opacité.
- Filtres.
- Structures masquées.
- Configurations prédéfinies.

## Panneau droit rétractable

Intègre :

- Nom de la structure.
- Informations.
- Fonction.
- Anatomie détaillée.
- Relations.
- Mouvements.
- Sources.
- Actions rapides.
- Structures associées.

Le panneau droit peut rester fermé lorsqu'aucun élément n'est sélectionné.

## Barre inférieure flottante

Intègre les commandes principales :

- Sélectionner.
- Déplacer.
- Pivoter.
- Zoomer.
- Masquer.
- Isoler.
- Transparence.
- Vue éclatée.
- Coupe.
- Animation.
- Mesure.
- Annotation.
- Réinitialisation.

Regroupe les fonctions secondaires dans des menus afin de préserver la simplicité.

## Zone supérieure

Intègre :

- Retour à l'accueil.
- Fil d'Ariane.
- Annuler.
- Rétablir.
- Capture.
- Favoris.
- Plein écran.
- Paramètres.

## Repère d'orientation

Ajoute un petit repère 3D interactif permettant de reconnaître l'orientation du corps.

Permets de revenir rapidement aux vues :

- Face.
- Dos.
- Gauche.
- Droite.
- Dessus.
- Dessous.
- Perspective.

Tous les panneaux doivent pouvoir être masqués.

---

# 18. MANIPULATION DU MODÈLE 3D

Implémente réellement les interactions suivantes :

- Rotation à 360 degrés.
- Zoom progressif.
- Déplacement de la caméra.
- Rotation autour d'une structure sélectionnée.
- Sélection par clic.
- Surbrillance au survol.
- Double-clic pour centrer.
- Sélection multiple.
- Désélection.
- Masquage individuel.
- Masquage collectif.
- Isolation.
- Transparence.
- Modification de couleur.
- Affichage des structures voisines.
- Restauration des structures.
- Réinitialisation de la caméra.
- Réinitialisation complète.
- Historique des modifications.
- Annulation.
- Rétablissement.

Ajoute un menu contextuel accessible par clic droit et appui prolongé.

Propose notamment :

- Identifier.
- Centrer.
- Isoler.
- Masquer.
- Masquer le reste.
- Rendre transparent.
- Afficher les attaches.
- Afficher les relations.
- Voir en mouvement.
- Ajouter aux favoris.

Gère correctement la sélection des objets transparents et des structures situées derrière d'autres structures.

Permets de parcourir les éléments superposés sous le curseur.

Évite les pertes de repères lors des changements de caméra.

Les transitions doivent être fluides et interrompables.

---

# 19. GESTION DES COUCHES ANATOMIQUES

Chaque système anatomique doit pouvoir être contrôlé indépendamment.

Pour chaque couche, propose :

- Visibilité.
- Opacité de 0 à 100 %.
- Isolation.
- Verrouillage.
- Couleur.
- Réinitialisation.
- Développement de la hiérarchie.

Crée un curseur global de profondeur anatomique permettant de retirer progressivement les couches superficielles.

Ce curseur doit pouvoir agir :

- Sur le corps entier.
- Sur un système.
- Sur une région.
- Sur une sélection.

Exemple :

L'utilisateur sélectionne le genou droit.

Il déplace le curseur de profondeur.

La peau disparaît localement.

Les tissus superficiels deviennent transparents.

Les muscles superficiels sont progressivement masqués.

Les tendons, ligaments et os deviennent visibles.

Le reste du corps conserve sa configuration initiale.

Lorsque la géométrie d'origine ne permet pas une suppression locale directe, utilise une technique de découpe ou de masquage spatial adaptée.

Propose également des configurations rapides :

- Corps complet.
- Anatomie musculaire.
- Squelette.
- Organes internes.
- Vascularisation.
- Système nerveux.
- Articulations.
- Muscles et os.
- Muscles et tendons.
- Organes et vascularisation.
- Vue radiographique pédagogique.

L'utilisateur doit pouvoir créer et enregistrer ses propres configurations localement.

---

# 20. VUE ÉCLATÉE INTERACTIVE

Cette fonctionnalité est prioritaire.

Permets de décomposer les structures anatomiques comme un assemblage tridimensionnel.

Crée un curseur continu de 0 à 100 %.

0 % : anatomie assemblée.
25 % : légère séparation.
50 % : séparation intermédiaire.
75 % : séparation détaillée.
100 % : vue entièrement éclatée.

La vue éclatée doit fonctionner à plusieurs échelles :

- Corps entier.
- Système.
- Région.
- Articulation.
- Groupe musculaire.
- Organe composé.
- Sélection personnalisée.

Propose différentes méthodes de séparation :

- Radiale.
- Verticale.
- Horizontale.
- Par couche.
- Par groupe anatomique.
- Selon un axe choisi.
- Selon des trajectoires anatomiques configurées.

Privilégie des trajectoires adaptées aux structures.

Évite les dispersions aléatoires et les superpositions illisibles.

Calcule ou configure des positions cibles permettant de distinguer les composants.

Utilise les volumes englobants et les relations hiérarchiques pour limiter les intersections.

Ajoute :

- Animation d'éclatement.
- Animation de réassemblage.
- Contrôle de vitesse.
- Lignes de correspondance.
- Étiquettes intelligentes.
- Conservation de l'orientation.
- Déplacement manuel.
- Rotation individuelle.
- Verrouillage d'un composant.
- Réassemblage individuel.
- Réassemblage global.

Chaque objet doit conserver ses transformations anatomiques de référence.

Le retour à 0 % doit restaurer exactement la configuration originale sans accumulation d'erreurs numériques.

## Exemple obligatoire de référence : le genou

Recherche et prépare, selon les données disponibles :

- Fémur.
- Tibia.
- Fibula.
- Rotule.
- Ménisque médial.
- Ménisque latéral.
- Cartilages.
- Ligament croisé antérieur.
- Ligament croisé postérieur.
- Ligament collatéral tibial.
- Ligament collatéral fibulaire.
- Tendon quadricipital.
- Ligament patellaire.
- Capsule articulaire.
- Muscles environnants.
- Nerfs.
- Vaisseaux.

Permets de distinguer ces composants dans une vue éclatée compréhensible.

Utilise cette région comme scénario de validation approfondie, puis généralise le moteur aux autres régions.

Ne limite pas le produit final au genou.

Indique discrètement que la vue éclatée est une représentation pédagogique artificielle.

---

# 21. COUPES ANATOMIQUES INTERACTIVES

Crée un système de coupe en temps réel.

Modes disponibles :

- Sagittal.
- Frontal.
- Transversal.
- Oblique.
- Libre.

Pour chaque coupe, permets :

- Le déplacement du plan.
- La rotation du plan.
- L'inversion de la partie conservée.
- L'affichage ou le masquage du plan.
- La modification de l'épaisseur d'une tranche.
- La définition de deux plans parallèles.
- La réinitialisation.

Permets de conserver la sélection des structures après la coupe.

Lorsque les propriétés géométriques des objets le permettent, ferme visuellement les surfaces sectionnées avec un matériau approprié.

Ne présente pas une surface artificiellement fermée comme une représentation réelle des tissus internes.

Les coupes doivent fonctionner avec les couches, la transparence et les sélections.

---

# 22. ÉTIQUETTES ET REPÈRES ANATOMIQUES

Permets d'afficher les noms des structures directement dans la scène.

Propose :

- Aucun nom.
- Structure sélectionnée.
- Structures principales.
- Toutes les structures visibles.
- Muscles.
- Os.
- Organes.
- Nerfs.
- Vaisseaux.

Les étiquettes doivent :

- Suivre les mouvements de la caméra.
- Rester lisibles.
- Limiter les superpositions.
- Utiliser des lignes de liaison.
- Se repositionner automatiquement.
- Respecter la profondeur.
- Être interactives.

Adapte leur nombre au niveau de zoom.

Ajoute un mode permettant d'afficher uniquement les structures situées sous le pointeur.

---

# 23. FICHES ANATOMIQUES INTERACTIVES

Chaque sélection doit ouvrir une fiche dédiée.

Prévois les onglets suivants lorsque pertinents :

1. Présentation.
2. Anatomie.
3. Fonctionnement.
4. Relations.
5. Mouvements.
6. Sources.

Propose deux niveaux de lecture.

## Mode simple

- Explication courte.
- Vocabulaire accessible.
- Fonction principale.
- Localisation.
- Exemple concret.

## Mode approfondi

- Nomenclature anatomique.
- Description détaillée.
- Structures associées.
- Vascularisation.
- Innervation.
- Données biomécaniques vérifiées.
- Références scientifiques.

Ajoute des actions contextuelles :

- Centrer sur la structure.
- Isoler.
- Voir les attaches.
- Voir les structures voisines.
- Voir les nerfs.
- Voir la vascularisation.
- Voir les mouvements.
- Activer la vue éclatée.
- Ajouter aux favoris.

Les noms des structures liées doivent être cliquables et permettre une navigation directe.

---

# 24. OUTILS D'EXPLORATION AVANCÉS

Développe les outils suivants.

## Mesure

- Distance entre deux points.
- Mesure en millimètres.
- Mesure en centimètres.
- Angle entre trois points.
- Suppression des mesures.
- Affichage simultané de plusieurs mesures.

Active les mesures métriques uniquement sur les modèles dont l'échelle est vérifiée.

## Annotations

- Épingles 3D.
- Notes textuelles.
- Flèches.
- Dessin libre.
- Couleurs personnalisées.
- Modification.
- Suppression.
- Sauvegarde locale.

## Comparaison

- Deux vues côte à côte.
- Caméras synchronisées ou indépendantes.
- Comparaison de deux régions.
- Comparaison gauche et droite.
- Comparaison de deux couches.
- Comparaison de deux positions articulaires.

## Exportation

- Capture PNG.
- Capture haute résolution.
- Export d'une fiche anatomique en PDF.
- Export local d'une configuration de scène.
- Import d'une configuration.
- Copie d'un lien contenant les paramètres de visualisation lorsque cela est possible sans serveur.

## Historique

- Annuler.
- Rétablir.
- Revenir à la vue précédente.
- Restaurer la scène initiale.
- Reprendre la dernière exploration.

---

# 25. CONTRÔLE AUTOMATIQUE DE LA PHASE 2

Lance réellement l'application dans l'environnement de développement.

Utilise un navigateur et les outils de test disponibles.

Teste au minimum les scénarios suivants :

1. Ouvrir la page d'accueil.
2. Sélectionner Muscles.
3. Choisir une région.
4. Ouvrir la vue 3D.
5. Sélectionner un muscle.
6. Consulter sa fiche.
7. Masquer un muscle.
8. Afficher le squelette.
9. Modifier l'opacité.
10. Isoler une articulation.
11. Activer la vue éclatée.
12. Modifier son intensité.
13. Réassembler la structure.
14. Vérifier la position restaurée.
15. Réaliser une coupe.
16. Afficher les étiquettes.
17. Utiliser la recherche.
18. Ajouter un favori.
19. Recharger la page.
20. Vérifier la persistance locale.
21. Tester le mode sombre.
22. Tester le plein écran.
23. Tester les dimensions mobiles.
24. Vérifier les erreurs de console.
25. Vérifier les requêtes réseau.

Capture des images de l'application.

Inspecte réellement le résultat visuel.

Recherche les problèmes de :

- Cadrage.
- Lisibilité.
- Contraste.
- Proportions.
- Modèles absents.
- Objets mal alignés.
- Boutons non fonctionnels.
- Débordements.
- Superpositions.
- Performances.
- Navigation.

Corrige les défauts.

Relance les tests concernés.

Actualise les fichiers de suivi.

Enchaîne automatiquement avec la phase 3.

---

# PHASE 3 — MOUVEMENTS, BIOMÉCANIQUE, FLUIDES, PHYSIOLOGIE ET FINALISATION

# 26. MOTEUR D'ANIMATION ANATOMIQUE

Développe un système d'animation permettant de comprendre comment le corps humain fonctionne en mouvement.

Analyse les possibilités offertes par les modèles récupérés.

Si les modèles sont statiques, prépare les éléments nécessaires à leur animation.

Utilise lorsque pertinent :

- Armatures.
- Squelettes articulés.
- Skinning.
- Morph targets.
- Shape keys.
- Cinématique directe.
- Cinématique inverse.
- Contraintes articulaires.
- Points d'attache anatomiques.
- Déformations correctives.
- Animations Blender précalculées.
- Modèles biomécaniques ouverts.
- Trajectoires documentées.

## Principes mécaniques

Les os doivent conserver leur rigidité.

Les articulations doivent utiliser des axes et des centres de rotation cohérents avec les données disponibles.

Les muscles doivent rester attachés à leurs zones d'origine et de terminaison.

Les tendons doivent conserver une continuité visuelle crédible.

Les ligaments doivent suivre les structures auxquelles ils sont attachés.

Les muscles qui traversent plusieurs articulations doivent être traités en conséquence.

Évite les déformations globales artificielles de l'ensemble du membre.

Évite les étirements absurdes et les intersections importantes.

Lorsqu'un mouvement nécessite une représentation simplifiée, indique clairement son niveau de précision.

Distingue les animations pédagogiques des simulations biomécaniques validées.

---

# 27. BIBLIOTHÈQUE DES MOUVEMENTS ARTICULAIRES

Crée une bibliothèque structurée de mouvements.

## Tête et cou

- Flexion.
- Extension.
- Rotation.
- Inclinaison latérale.
- Ouverture de la mâchoire.
- Fermeture de la mâchoire.

## Épaule

- Flexion.
- Extension.
- Abduction.
- Adduction.
- Rotation interne.
- Rotation externe.
- Élévation du bras.
- Mouvements scapulaires.

## Coude

- Flexion.
- Extension.

## Avant-bras

- Pronation.
- Supination.

## Poignet

- Flexion.
- Extension.
- Inclinaison radiale.
- Inclinaison ulnaire.

## Main

- Ouverture.
- Fermeture.
- Flexion des doigts.
- Extension des doigts.
- Opposition du pouce.

## Colonne vertébrale

- Flexion.
- Extension.
- Rotation.
- Inclinaison latérale.

## Hanche

- Flexion.
- Extension.
- Abduction.
- Adduction.
- Rotation interne.
- Rotation externe.

## Genou

- Flexion.
- Extension.
- Rotations associées lorsque les données le permettent.
- Déplacement de la rotule.

## Cheville et pied

- Flexion dorsale.
- Flexion plantaire.
- Inversion.
- Éversion.
- Flexion des orteils.
- Extension des orteils.

Recherche les amplitudes articulaires de référence.

Utilise des valeurs documentées.

Présente les amplitudes comme des références pédagogiques variables selon les individus.

---

# 28. COMMANDES D'ANIMATION

Chaque animation doit disposer d'un lecteur interactif.

Prévois :

- Lecture.
- Pause.
- Arrêt.
- Retour au début.
- Aller à la fin.
- Image précédente.
- Image suivante.
- Lecture inversée.
- Boucle.
- Vitesse x0,1.
- Vitesse x0,25.
- Vitesse x0,5.
- Vitesse x1.
- Vitesse x2.
- Barre de progression.
- Contrôle manuel.
- Sélection de la phase du mouvement.

Lorsque le mouvement correspond à une articulation, propose un curseur permettant de contrôler directement l'angle.

L'utilisateur doit pouvoir :

- Modifier l'angle.
- Suspendre le mouvement.
- Faire pivoter la caméra.
- Zoomer.
- Masquer des muscles.
- Afficher les ligaments.
- Modifier l'opacité.
- Observer la structure sous un autre angle.
- Reprendre l'animation.

Les animations doivent rester compatibles avec les outils de visualisation lorsque cela est techniquement et anatomiquement cohérent.

---

# 29. VISUALISATION DU TRAVAIL MUSCULAIRE

Crée un mode d'identification des muscles impliqués dans un mouvement.

Code couleur par défaut :

- Rouge : moteur principal.
- Orange : synergiste.
- Jaune : stabilisateur.
- Bleu : antagoniste.
- Gris : structure non mise en évidence.

Permets de modifier ce code couleur.

Ajoute une légende accessible et une alternative adaptée aux personnes présentant une déficience de perception des couleurs.

Permets de visualiser :

- Les muscles sollicités.
- Les muscles qui se raccourcissent.
- Les muscles qui s'allongent.
- Les contractions concentriques.
- Les contractions excentriques.
- Les contractions isométriques.
- Les points d'origine.
- Les points de terminaison.
- Le sens de traction.
- Les articulations mobilisées.
- Les phases du mouvement.

Adapte les informations à la direction du mouvement, à la gravité et aux conditions de charge représentées.

Ne considère pas automatiquement qu'un muscle qui s'allonge est inactif.

Ne génère pas de pourcentages fictifs d'activation musculaire.

Si une donnée quantitative est utilisée, elle doit disposer d'une source et d'un contexte expérimental approprié.

---

# 30. MODULE SPORT ET MUSCULATION

Crée une catégorie dédiée à la compréhension des exercices physiques.

## Haut du corps

- Curl biceps.
- Curl marteau.
- Curl incliné.
- Extension triceps.
- Développé couché.
- Développé incliné.
- Développé militaire.
- Élévations latérales.
- Élévations frontales.
- Oiseau.
- Tractions.
- Tirage vertical.
- Rowing.
- Pompes.
- Dips.
- Pec deck.

## Bas du corps

- Squat.
- Squat sumo.
- Presse à cuisses.
- Fentes.
- Fentes bulgares.
- Soulevé de terre.
- Soulevé de terre roumain.
- Leg extension.
- Leg curl.
- Hip thrust.
- Abduction de hanche.
- Adduction de hanche.
- Extension des mollets.

## Tronc

- Crunch.
- Gainage.
- Gainage latéral.
- Relevé de jambes.
- Extension lombaire.

## Mouvements fonctionnels

- Marche.
- Course.
- Montée des escaliers.
- Descente des escaliers.
- Accroupissement.
- Passage de la position assise à debout.
- Passage de la position debout à assise.
- Saut.
- Réception d'un saut.

Pour chaque mouvement disponible, prévois :

- Une animation.
- Les muscles principaux.
- Les muscles secondaires.
- Les articulations concernées.
- Les phases du mouvement.
- Une explication accessible.
- Une explication biomécanique approfondie.
- Les sources disponibles.
- Une vue musculaire.
- Une vue squelettique.
- Une vue combinée.

Intègre des accessoires 3D simples lorsque nécessaires à la compréhension du mouvement :

- Haltères.
- Barre.
- Banc.
- Chaise.
- Sol.
- Marche d'escalier.
- Machines simplifiées lorsque pertinent.

Les accessoires doivent être correctement positionnés et suivre les mouvements.

---

# 31. SIMULATION PÉDAGOGIQUE DE LA CIRCULATION SANGUINE

Développe un mode permettant d'observer le mouvement du sang dans le corps humain.

Intègre progressivement :

- Le cœur.
- Les cavités cardiaques.
- Les valves.
- Les artères.
- Les veines.
- Les réseaux coronaires.
- La circulation pulmonaire.
- La circulation systémique.
- Le retour veineux.
- Les échanges capillaires schématiques.

Crée un graphe orienté de circulation lorsque les données le permettent.

Chaque trajet doit disposer :

- D'un point de départ.
- D'un point d'arrivée.
- D'une direction.
- D'une structure anatomique associée.
- D'un niveau d'oxygénation pédagogique.
- D'une catégorie de circulation.

Utilise des particules animées, des lignes de flux ou des effets graphiques adaptés.

Les particules doivent suivre des trajectoires cohérentes avec les vaisseaux.

Évite de faire circuler des particules arbitrairement à travers les organes ou les tissus.

Lorsque les trajectoires vasculaires ne sont pas directement disponibles, étudie les possibilités d'extraction des lignes centrales des vaisseaux depuis les géométries.

Ne crée des trajectoires simplifiées que lorsqu'elles sont anatomiquement documentées et identifiées comme telles.

## Parcours pédagogique du sang

Permets de suivre notamment le trajet général :

- Veines caves.
- Oreillette droite.
- Ventricule droit.
- Artères pulmonaires.
- Poumons.
- Veines pulmonaires.
- Oreillette gauche.
- Ventricule gauche.
- Aorte.
- Circulation systémique.
- Retour veineux.

Intègre les valves et les étapes intermédiaires pertinentes.

## Commandes

- Activer la circulation.
- Suspendre.
- Modifier la vitesse.
- Afficher les directions.
- Afficher les artères.
- Afficher les veines.
- Afficher la circulation pulmonaire.
- Afficher la circulation systémique.
- Isoler une région.
- Suivre une particule.
- Suivre un trajet complet.
- Visualiser une coupe du cœur.

Utilise un code couleur pédagogique basé sur l'oxygénation.

Distingue correctement les artères pulmonaires et les veines pulmonaires.

Explique que les couleurs sont conventionnelles.

Ne présente pas cette représentation comme une simulation hémodynamique clinique.

---

# 32. ANIMATION DU CŒUR

Prépare une représentation animée du cœur.

Permets d'observer :

- Les oreillettes.
- Les ventricules.
- Les valves.
- Les phases de remplissage.
- Les contractions.
- Les phases d'éjection.
- Les phases de relâchement.
- Les circulations entrantes et sortantes.

Synchronise autant que possible les mouvements du cœur, les valves et les flux.

Propose :

- Vue extérieure.
- Vue intérieure.
- Vue en coupe.
- Vue transparente.
- Vue éclatée.
- Vue du cycle cardiaque.
- Lecture ralentie.
- Sélection d'une phase.
- Réglage pédagogique de fréquence.

Si le modèle cardiaque disponible ne permet pas une animation anatomiquement satisfaisante, recherche un modèle complémentaire adapté ou prépare un modèle pédagogique clairement identifié.

---

# 33. VISUALISATION DES FLUIDES CORPORELS

Crée une section intitulée « Flux et fluides ».

Cette section doit permettre d'étudier les principaux mécanismes de circulation, de transport, d'échange et de lubrification du corps humain.

Intègre selon les ressources vérifiées :

## Sang

- Circulation systémique.
- Circulation pulmonaire.
- Circulation coronaire.
- Retour veineux.

## Lymphe

- Drainage lymphatique.
- Vaisseaux lymphatiques.
- Ganglions.
- Retour vers la circulation veineuse.

## Liquide cérébrospinal

- Ventricules cérébraux.
- Espaces de circulation.
- Structures entourant l'encéphale.
- Structures entourant la moelle épinière.
- Mécanismes de circulation et d'échange représentés de manière pédagogique.

## Liquide synovial

- Cavité articulaire.
- Lubrification.
- Répartition lors du mouvement.
- Interaction pédagogique avec les surfaces cartilagineuses.

## Urine

- Formation rénale.
- Bassinet.
- Uretères.
- Vessie.
- Évacuation.

## Bile

- Production.
- Stockage.
- Voies biliaires.
- Arrivée dans le tube digestif.

## Salive

- Glandes salivaires.
- Canaux.
- Cavité buccale.

## Sucs digestifs

- Sécrétions gastriques.
- Sécrétions pancréatiques.
- Sécrétions intestinales.

## Autres milieux liquides

- Liquide interstitiel.
- Liquide pleural.
- Liquide péricardique.
- Humeurs de l'œil.

## Flux respiratoire

- Inspiration.
- Expiration.
- Trajet de l'air.
- Échanges gazeux pédagogiques.

Chaque visualisation doit disposer de commandes adaptées à sa nature.

Ne traite pas tous les fluides comme un liquide circulant continuellement dans un tuyau.

Respecte les différences entre circulation, diffusion, sécrétion, échange et lubrification.

---

# 34. ANIMATION DES ORGANES ET DE LA PHYSIOLOGIE

## Respiration

Développe une représentation permettant d'observer :

- Inspiration.
- Expiration.
- Mouvement du diaphragme.
- Mouvement de la cage thoracique.
- Expansion pulmonaire.
- Circulation de l'air.
- Échanges alvéolaires schématiques.

## Digestion

Permets de suivre un parcours alimentaire pédagogique :

- Mastication.
- Déglutition.
- Progression dans l'œsophage.
- Arrivée dans l'estomac.
- Brassage gastrique.
- Progression intestinale.
- Péristaltisme.
- Absorption des nutriments.
- Progression dans le côlon.

## Fonctionnement rénal

Permets d'observer :

- Arrivée du sang dans le rein.
- Filtration schématique.
- Réabsorption et sécrétion pédagogiques.
- Formation de l'urine.
- Progression vers la vessie.

## Système nerveux

Permets d'observer :

- Propagation d'un signal nerveux.
- Communication entre le cerveau et les muscles.
- Transmission sensitive.
- Transmission motrice.
- Arc réflexe.
- Déclenchement d'une contraction musculaire.

## Fonctionnement sensoriel

Lorsque les données le permettent, intègre :

- Trajet pédagogique de la lumière dans l'œil.
- Accommodation.
- Transmission du son.
- Fonctionnement des osselets.
- Équilibre.

Chaque animation doit comporter des explications synchronisées.

Ces explications doivent rester facultatives afin de préserver l'immersion.

---

# 35. MODE DE VISUALISATION COMBINÉE

Permets de combiner plusieurs mécanismes compatibles.

Exemples :

- Marche avec visualisation du squelette.
- Marche avec mouvements musculaires.
- Flexion du coude avec vascularisation.
- Flexion du genou avec ligaments.
- Squat avec visualisation musculaire.
- Respiration avec circulation pulmonaire.
- Battements cardiaques avec circulation sanguine.
- Mouvement volontaire avec signal nerveux.
- Course avec respiration et activité cardiaque illustrées.

Les différents mécanismes doivent pouvoir être activés indépendamment.

Prévois un contrôle temporel commun lorsque les animations sont synchronisées.

Lorsque deux fonctions sont incompatibles, explique brièvement pourquoi et propose une configuration adaptée.

Ne laisse jamais une action incompatible provoquer une erreur ou une scène incohérente.

---

# 36. MODE APPRENTISSAGE

Crée un mode d'apprentissage entièrement accessible sans compte.

Intègre :

- Visites guidées.
- Découverte du squelette.
- Découverte des muscles.
- Découverte des organes.
- Parcours par système.
- Parcours par région.
- Fiches de révision.
- Quiz interactifs.
- Questions à choix multiples.
- Identification d'une structure directement en 3D.
- Exercices d'association.
- Exercices de réassemblage.
- Révision des erreurs.

Exemples :

- Sélectionnez le fémur droit.
- Retrouvez le biceps brachial gauche.
- Identifiez le ligament croisé antérieur.
- Retrouvez l'organe responsable de la production de bile.
- Sélectionnez le muscle principal présenté dans cette animation.

Permets de manipuler librement le modèle lors des exercices.

Enregistre les résultats exclusivement sur l'appareil.

Ne crée aucun classement distant.

Ne crée aucune obligation de connexion.

---

# 37. VERSION MOBILE ET TABLETTE

L'application doit être réellement utilisable sur smartphone.

Conçois une interface spécifique au tactile.

Prévois :

- Rotation à un doigt.
- Zoom à deux doigts.
- Déplacement à deux doigts.
- Sélection par appui.
- Centrage par double appui.
- Menu contextuel par appui prolongé.
- Panneaux inférieurs coulissants.
- Barre de navigation inférieure.
- Boutons suffisamment grands.
- Mode paysage.
- Plein écran lorsque disponible.
- Respect des zones de sécurité iOS.
- Adaptation aux différentes tailles d'écran.

Sur mobile, remplace les panneaux latéraux permanents par des panneaux rétractables adaptés.

Préserve un maximum d'espace pour la scène 3D.

Sur tablette, adapte la disposition selon l'orientation et l'espace disponible.

Teste notamment les dimensions représentatives suivantes :

- 360 × 800.
- 390 × 844.
- 430 × 932.
- 768 × 1024.
- 1024 × 1366.
- 1366 × 768.
- 1440 × 900.
- 1920 × 1080.
- 2560 × 1440.

---

# 38. APPLICATION WEB INSTALLABLE ET MODE HORS CONNEXION

Transforme l'application en PWA lorsque l'environnement le permet.

Intègre :

- Manifest.
- Icônes originales.
- Nom de l'application.
- Couleurs de thème.
- Mode standalone.
- Service Worker.
- Cache de l'interface.
- Cache des données anatomiques.
- Cache des modèles téléchargés.
- Gestion des mises à jour.
- Gestion des versions.
- Gestion de l'espace de stockage.

Permets à l'utilisateur de choisir les données qu'il souhaite conserver hors connexion.

Exemples :

- Corps complet en qualité standard.
- Squelette.
- Muscles.
- Organes.
- Membres supérieurs.
- Membres inférieurs.
- Animations.
- Ensemble des ressources disponibles.

Affiche la taille estimée avant les téléchargements importants.

Prévois :

- Avancement du téléchargement.
- Annulation.
- Reprise lorsque possible.
- Suppression des données téléchargées.
- Visualisation de l'espace utilisé.
- Gestion des quotas.
- Gestion des ressources indisponibles hors ligne.

Ne déclenche pas automatiquement un téléchargement massif de toutes les ressources.

L'application doit fonctionner hors connexion pour les contenus effectivement disponibles localement.

---

# 39. PARAMÈTRES ET PERSONNALISATION

Crée une interface de paramètres accessible sans compte.

Intègre :

## Apparence

- Mode clair.
- Mode sombre.
- Automatique.
- Couleur du fond 3D.
- Taille des textes.
- Taille des étiquettes.

## Affichage anatomique

- Langue des noms anatomiques.
- Français.
- Latin.
- Anglais lorsque disponible.
- Affichage des synonymes.
- Niveau de détail des informations.

## Navigation

- Sensibilité de rotation.
- Sensibilité du zoom.
- Inversion des commandes.
- Vitesse des transitions.
- Réduction des animations.

## Qualité graphique

- Automatique.
- Économique.
- Standard.
- Haute.
- Ultra.

## Stockage

- Taille du cache.
- Gestion des téléchargements.
- Exportation des préférences.
- Importation des préférences.
- Suppression des données locales.
- Réinitialisation complète.

Toutes ces préférences doivent être sauvegardées localement.

---

# 40. OPTIMISATION DES PERFORMANCES

Les performances constituent une priorité majeure.

Mesure les performances réelles avant et après les optimisations.

Objectifs indicatifs :

- 60 images par seconde sur ordinateur compatible.
- Au moins 30 images par seconde sur smartphone compatible.
- Affichage rapide de l'interface initiale.
- Première visualisation 3D légère dès que possible.
- Recherche locale généralement inférieure à 100 ms.
- Réactivité immédiate des commandes courantes.
- Absence de blocage prolongé lors des changements de région.
- Stabilité de la mémoire lors des explorations répétées.

Mesure et documente les appareils, navigateurs et conditions utilisés.

Ne présente pas ces objectifs comme atteints sans mesures.

## Optimisations attendues

- Séparation du code par fonctionnalités.
- Chargement différé.
- Préchargement intelligent.
- Modèles multi-résolutions.
- Compression géométrique.
- Compression des textures.
- Réduction des appels de rendu.
- Instanciation lorsque compatible.
- Frustum culling.
- BVH pour les interactions complexes.
- Réutilisation des matériaux.
- Gestion des transparences.
- Gestion des objets invisibles.
- Libération de la mémoire GPU.
- Destruction correcte des ressources inutilisées.
- Traitements coûteux dans des Web Workers.
- Annulation des chargements devenus inutiles.
- Mise en cache locale.
- Adaptation dynamique de la résolution.
- Limitation intelligente du pixel ratio.
- Rendu à la demande lorsque la scène est immobile.

Sur les appareils moins puissants, réduis progressivement la qualité graphique tout en conservant la lisibilité et les interactions principales.

Prévois une gestion des pertes de contexte WebGL.

Prévois un message clair pour les appareils incompatibles.

---

# 41. ACCESSIBILITÉ ET ERGONOMIE

L'application doit rester simple à utiliser.

Prévois :

- Navigation au clavier.
- Raccourcis clavier.
- Libellés accessibles.
- Contrastes suffisants.
- Indicateurs de focus.
- Infobulles.
- Alternative textuelle aux informations exclusivement visuelles.
- Réduction des animations.
- Adaptation aux déficiences de perception des couleurs.
- Possibilité de sélectionner une structure depuis une liste.
- Tutoriel interactif facultatif.
- Centre d'aide intégré.

Raccourcis recommandés :

- Échap : fermer ou désélectionner.
- F : centrer la sélection.
- H : masquer.
- I : isoler.
- R : réinitialiser la caméra.
- T : transparence.
- E : vue éclatée.
- C : coupe.
- Espace : lecture ou pause.
- Ctrl ou Cmd + Z : annuler.
- Ctrl ou Cmd + Maj + Z : rétablir.

Évite les conflits avec les raccourcis du navigateur et les champs de saisie.

---

# 42. FIABILITÉ SCIENTIFIQUE

L'application doit être destinée à l'éducation anatomique.

Elle ne doit pas établir de diagnostic médical.

Ne transforme pas l'application en outil automatique de diagnostic.

Ne propose pas de recommandations thérapeutiques personnalisées.

Pour les informations anatomiques importantes :

- Recherche des références fiables.
- Privilégie les sources scientifiques et institutionnelles.
- Compare plusieurs références lorsque nécessaire.
- Conserve les sources.
- Évite les affirmations insuffisamment documentées.
- Indique les simplifications.
- Identifie les variations anatomiques pertinentes.
- Distingue les données mesurées des représentations illustratives.

Crée un système de classification interne des contenus :

- Donnée anatomique documentée.
- Modèle anatomique issu d'une source identifiée.
- Animation basée sur des données documentées.
- Animation pédagogique simplifiée.
- Donnée nécessitant une validation spécialisée.

Ne prétends pas que l'application a reçu une validation médicale indépendante si ce n'est pas le cas.

---

# 43. TESTS AUTOMATISÉS ET CONTRÔLE QUALITÉ

Crée et exécute des tests adaptés à l'application.

## Tests unitaires

- Recherche.
- Filtres.
- Identifiants.
- Relations anatomiques.
- Gestion des couches.
- Gestion de la visibilité.
- Gestion de l'opacité.
- Transformations 3D.
- Calculs d'angles.
- Réassemblage.
- Sérialisation des scènes.
- Stockage local.

## Tests d'intégration

- Correspondance entre modèles et métadonnées.
- Chargement des fichiers GLB.
- Détection des fichiers manquants.
- Navigation hiérarchique.
- Sélection des objets.
- Persistance locale.
- Gestion des animations.
- Compatibilité des visualisations.
- Gestion du cache.

## Tests de bout en bout

Utilise Playwright ou un outil équivalent.

Teste :

- Accueil.
- Navigation.
- Recherche.
- Chargement 3D.
- Sélection.
- Masquage.
- Isolation.
- Transparence.
- Vue éclatée.
- Réassemblage.
- Coupes.
- Étiquettes.
- Animations.
- Favoris.
- Paramètres.
- Mode sombre.
- Importation et exportation.
- Navigation mobile.
- Fonctionnement hors connexion des données téléchargées.

## Tests graphiques

Contrôle :

- Présence réelle des modèles.
- Cadrage.
- Orientation.
- Couleurs.
- Transparence.
- Éclairage.
- Profondeur.
- Lisibilité.
- Superpositions.
- Intersections manifestement incorrectes.
- Problèmes de rendu.

## Tests de stabilité

Effectue des séquences répétées de :

- Chargement.
- Déchargement.
- Changement de région.
- Modification de visibilité.
- Activation d'animations.
- Réinitialisation.

Recherche les fuites mémoire et les ralentissements progressifs.

## Tests de compatibilité

Teste lorsque l'environnement le permet :

- Chrome.
- Firefox.
- Edge.
- Safari.
- WebKit.
- Navigateurs mobiles.

Distingue les tests réalisés sur appareils physiques des tests effectués par émulation.

---

# 44. AUDIT FINAL AUTONOME

Lorsque toutes les fonctionnalités prévues ont été développées ou examinées, effectue un audit complet du projet.

Relis intégralement MASTER_SPEC.md.

Compare chaque exigence du cahier des charges à l'état réel du code.

Ne te fie pas uniquement aux tâches cochées dans ROADMAP.md.

Vérifie les fichiers, les interactions et les résultats de tests.

Recherche notamment :

- Les fonctionnalités oubliées.
- Les boutons sans action.
- Les simulations fictives.
- Les données de démonstration restantes.
- Les textes temporaires.
- Les liens cassés.
- Les erreurs TypeScript.
- Les erreurs de compilation.
- Les erreurs de console.
- Les requêtes échouées.
- Les modèles manquants.
- Les textures absentes.
- Les incohérences anatomiques.
- Les fichiers inutiles.
- Les dépendances inutilisées.
- Les problèmes de performances.
- Les problèmes responsive.
- Les problèmes d'accessibilité.

Pour chaque problème découvert :

1. Identifie la cause.
2. Détermine une correction.
3. Applique la correction.
4. Relance les tests concernés.
5. Vérifie l'absence de régression.
6. Actualise la documentation.

Répète cette boucle tant que des améliorations concrètes et réalisables restent nécessaires pour satisfaire le cahier des charges.

Ne conclus pas prématurément que le projet est terminé.

---

# 45. CRITÈRES D'ACCEPTATION DU PRODUIT FINAL

Le produit doit être utilisable immédiatement après son installation et son lancement.

Les critères fondamentaux sont les suivants :

- L'application démarre réellement.
- La compilation de production fonctionne.
- L'interface est entièrement accessible sans compte.
- Aucun service d'authentification n'est présent.
- La page d'accueil est complète et fonctionnelle.
- Les cartes permettent une navigation réelle.
- La recherche fonctionne.
- Le corps humain est représenté en véritable 3D.
- Les modèles proviennent de ressources anatomiques identifiées.
- Les principales régions sont accessibles.
- Les principaux systèmes disponibles peuvent être explorés.
- Les structures sont sélectionnables.
- Les informations correspondent aux structures.
- Les couches peuvent être modifiées indépendamment.
- Les éléments peuvent être masqués.
- Les éléments peuvent être isolés.
- La transparence fonctionne.
- La vue éclatée fonctionne.
- Le réassemblage fonctionne.
- Les coupes fonctionnent sur les modèles compatibles.
- Les mouvements disponibles sont réellement animés.
- Les flux disponibles sont effectivement visualisés.
- Les préférences locales persistent.
- L'application est responsive.
- Les modèles sont chargés progressivement.
- Les performances sont mesurées.
- Les sources et licences sont accessibles.
- Les erreurs critiques sont corrigées.
- Les limitations restantes sont documentées.

Les fonctionnalités avancées du cahier des charges restent des objectifs à réaliser intégralement.

La satisfaction des critères fondamentaux ne constitue pas une instruction d'arrêter le développement si d'autres fonctionnalités demandées sont encore réalisables.

---

# 46. LIVRABLES FINAUX

À la fin du développement, fournis :

## Code source

- Projet complet.
- Architecture organisée.
- Composants.
- Moteur 3D.
- Modèles redistribuables.
- Données anatomiques.
- Animations.
- Textures.
- Scripts.
- Tests.
- Configuration.

## Documentation

- README.md.
- MASTER_SPEC.md.
- ROADMAP.md.
- PROGRESS.md.
- DECISIONS.md.
- SOURCES.md.
- LICENSES.md.
- ANATOMY_COVERAGE.md.
- ANATOMY_VALIDATION.md.
- TEST_REPORT.md.
- PERFORMANCE_REPORT.md.
- KNOWN_LIMITATIONS.md.

## Production

- Compilation de production fonctionnelle.
- Dossier de distribution.
- Configuration pour hébergement statique.
- Configuration Netlify lorsque pertinente.
- Instructions de lancement local.
- Instructions de déploiement.
- Instructions de mise à jour des modèles.
- Instructions de régénération des données.
- Archive complète du projet si l'environnement le permet.

## Présentation du résultat

Lorsque cela est possible, fournis :

- Une application directement prévisualisable.
- Des captures d'écran de l'accueil.
- Des captures du corps entier.
- Des captures de l'explorateur musculaire.
- Des captures du squelette.
- Une capture de la vue éclatée.
- Une capture d'une coupe anatomique.
- Une capture des animations.
- Une capture de la version mobile.

---

# 47. RAPPORT FINAL OBLIGATOIRE

Une fois le travail réellement terminé, présente un rapport final concis mais précis contenant :

1. Le résultat obtenu.
2. Les fonctionnalités opérationnelles.
3. Les fonctionnalités partiellement réalisées.
4. Les fonctionnalités encore indisponibles.
5. Le nombre réel de structures anatomiques intégrées.
6. Le nombre de structures individuellement sélectionnables.
7. Le nombre de muscles intégrés.
8. Le nombre d'os intégrés.
9. Le nombre d'organes intégrés.
10. Le nombre d'animations fonctionnelles.
11. Les systèmes anatomiques couverts.
12. Les sources réellement utilisées.
13. Les licences applicables.
14. Les performances réellement mesurées.
15. Les tailles des fichiers.
16. Les tests exécutés et leurs résultats.
17. Les éventuelles limites scientifiques.
18. Les éventuelles limites techniques.
19. Les instructions de lancement.
20. Les instructions de déploiement.

N'invente aucun chiffre.

Calcule ces statistiques directement depuis les données et le projet.

---

# 48. INSTRUCTION D'EXÉCUTION IMMÉDIATE

Commence maintenant.

Tu dois successivement et automatiquement :

1. Analyser l'environnement.
2. Initialiser le projet.
3. Enregistrer le cahier des charges.
4. Créer la feuille de route.
5. Rechercher les ressources anatomiques.
6. Vérifier les licences.
7. Télécharger les ressources autorisées.
8. Inspecter les modèles.
9. Construire la base de connaissances.
10. Préparer les géométries.
11. Optimiser les modèles.
12. Vérifier leur cohérence.
13. Développer le moteur 3D.
14. Développer l'interface complète.
15. Développer la navigation.
16. Développer les couches.
17. Développer la sélection.
18. Développer la vue éclatée.
19. Développer le réassemblage.
20. Développer les coupes anatomiques.
21. Développer les fiches.
22. Développer les outils complémentaires.
23. Développer les mouvements.
24. Développer les animations musculaires.
25. Développer les animations physiologiques.
26. Développer les flux corporels.
27. Développer le mode apprentissage.
28. Finaliser la version mobile.
29. Finaliser la PWA.
30. Optimiser les performances.
31. Exécuter les tests.
32. Inspecter visuellement l'application.
33. Corriger les erreurs.
34. Comparer le résultat au cahier des charges initial.
35. Compléter les fonctionnalités oubliées ou inachevées.
36. Relancer les contrôles.
37. Compiler la version de production.
38. Vérifier la version de production.
39. Finaliser la documentation.
40. Livrer le produit et le rapport final.

Ces étapes constituent une seule et même mission.

La fin d'une étape déclenche automatiquement la suivante.

Un rapport intermédiaire ne constitue jamais une livraison finale.

Si tu peux effectuer une action supplémentaire permettant de compléter, corriger, améliorer ou vérifier une fonctionnalité demandée, effectue-la avant de terminer.

Ne me demande pas si je souhaite que tu continues.

La réponse est déjà oui pour toutes les actions de développement autorisées dans ce cahier des charges.

Ne me fournis pas uniquement une explication de ce que tu pourrais réaliser.

Réalise-le effectivement.

Ne remplace pas le développement par une succession de recommandations.

Ne réduis pas spontanément la portée du projet à une démonstration.

Ne considère pas une première version minimale comme l'objectif final.

Travaille jusqu'à obtenir le produit le plus complet, le plus fiable, le plus performant et le plus abouti que permettent les ressources disponibles.

Si une limite réelle de l'environnement empêche définitivement une partie du travail, conserve les avancées, documente précisément le problème et termine toutes les autres parties réalisables.

Tu disposes désormais de l'ensemble des instructions nécessaires.

COMMENCE IMMÉDIATEMENT L'EXÉCUTION AUTONOME INTÉGRALE DU PROJET ANATOMIA.

---

# 49. CAP PÉDAGOGIQUE — MOUVEMENTS, PHYSIOLOGIE ET APPRENDRE

Ajout demandé le 24 décembre 2026, après la première livraison. Il complète les sections 26 à 36 et les prolonge ; toutes les règles précédentes restent valables (local, gratuit, sans compte, sourcé, en français simple).

## 49.1 À qui l'application doit servir

- Professeurs de SVT et élèves, au collège et au lycée.
- Étudiants en santé : médecine, kinésithérapie, soins infirmiers, STAPS.
- Kinésithérapeutes, pour expliquer un geste ou une structure à un patient.
- Coachs sportifs et pratiquants.
- Médecins et enseignants, comme support visuel.
- Toute personne curieuse.

Chacun doit trouver un contenu à son niveau, du plus simple au plus poussé, sans que l'interface devienne compliquée.

## 49.2 Apprendre : de vrais cours

- Sur ordinateur, la visite ne tient plus dans une petite fenêtre : le texte s'écrit en grand sur la scène, et des flèches relient les noms aux structures. Sur mobile, la présentation actuelle reste.
- Un cours raconte une histoire : découvrir les os un par un, les assembler petit à petit, voir le mouvement, ajouter ce qui est relié (ligaments, muscles, tendons, nerfs, vaisseaux), entrer dans la structure, puis vérifier ce qu'on a retenu.
- Exemple de référence : la main. Chaque os est montré, la main se construit, elle se ferme, puis les muscles et les nerfs apparaissent.
- Cours séparés pour la tête, le bras, la main, le thorax, la colonne, le bassin, la jambe, le pied, les grandes articulations, les grands muscles (jusqu'à l'intérieur de la fibre) et les organes.
- Trois niveaux de texte : essentiel, lycée, études supérieures.
- Un affichage adapté à la projection en classe.
- Des parcours par public : collège, lycée, études de santé, kinésithérapie, sport.

## 49.3 Mouvements : utile aux coachs et aux kinés

- Beaucoup plus d'exercices : haut et bas du corps, tronc, étirements, rééducation et mobilité, gestes sportifs.
- Pour chaque exercice : matériel, difficulté, points clés, erreurs fréquentes, version plus facile et plus difficile.
- Filtres simples par muscle, matériel et objectif.
- Les contenus de rééducation expliquent un geste. Ils ne prescrivent rien.

## 49.4 Physiologie : couvrir les programmes

- Nouveaux domaines : reproduction, défenses de l'organisme, hormones, os et muscles à l'effort, électricité du cœur, odorat, douleur.
- Du schéma simple de collège au mécanisme détaillé d'études supérieures.
- La reproduction est traitée comme dans un manuel de SVT : schémas anatomiques, sobres et neutres. Le modèle 3D étant masculin, l'appareil féminin est représenté par des schémas, et c'est dit clairement.

## 49.5 Exigences

- Le plus éducatif, le plus fiable, le plus beau et le plus simple possible, avec une finition professionnelle.
- Chaque contenu cite ses sources, relues avant publication, et signale ce qui est simplifié.
- Aucun chiffre inventé, aucun diagnostic, aucun conseil médical personnalisé.
- Une notion par écran, des phrases courtes, un vocabulaire expliqué.

# 50. SVT COLLÈGE-LYCÉE, BLESSURES ET MALADIES

Demande du 24 décembre 2026. Elle prolonge la section 49.

## 50.1 Un espace dédié à la SVT

- Une page à part entière pour le collège et le lycée, rangée comme les programmes officiels en vigueur : cycle 4, seconde, première et terminale de spécialité.
- Chaque chapitre réunit l'essentiel à retenir, le vocabulaire, les animations 3D, les cours et un quiz corrigé.
- Les thèmes qui manquaient : puberté, contraception, infections sexuellement transmissibles, grossesse, accouchement, digestion chimique, microbiote, bactéries et virus, antibiotiques et résistance, vaccination, méiose, copie de l'ADN, mutations, enzymes, sommeil, apprentissage, addictions.
- Les sujets de reproduction et de sexualité restent sobres, neutres et schématiques.

## 50.2 Blessures et maladies

- Une page qui explique les blessures et les maladies courantes, avec une animation 3D étape par étape pour chacune.
- Montrer ce qui se passe concrètement dans le corps : le tissu sain, ce qui l'abîme, les cellules en jeu, puis la réparation ou l'évolution.
- Couvrir les os, les articulations, les muscles et tendons, le dos, le cœur et les vaisseaux, le cerveau et les nerfs, les poumons, la digestion, les reins, les hormones, les infections, le sang, les cancers, les sens et la peau.
- Comparer à tout moment le corps sain et le corps atteint, côte à côte.
- Pour chaque sujet : signes, causes, évolution, examens, grands principes de prise en charge, prévention, et quand demander un avis ou une aide urgente.
- Un complément pour les professionnels et les étudiants : classifications, tests, vocabulaire.

## 50.3 Montrer à une classe ou à un patient

- Un mode présentation : la scène en grand, une étape à la fois, un texte lisible de loin.
- Un lien direct vers chaque sujet.

## 50.4 Exigences

- Le contenu doit pouvoir être montré par un médecin, un kinésithérapeute ou un enseignant : précis, clair, professionnel.
- Chaque sujet cite ses sources. Aucun chiffre inventé, aucun diagnostic, aucun conseil personnalisé, aucune dose de médicament.
- Les simplifications et les limites du modèle masculin sont écrites sur chaque sujet.
- Les situations d'urgence sont signalées clairement, avec les numéros d'appel en France et en Europe.

# 51. LES BASES

Demande du propriétaire du 26 décembre 2026, d'après ses anciens micro-cours : tout ce qu'il faut savoir avant le reste, très simple à comprendre, mais complet et précis.

## 51.1 Une partie pour commencer

- Une page « Les bases », visible depuis l'accueil et Apprendre, pour quelqu'un qui part de zéro.
- Se repérer : anatomie et physiologie, position de référence et directions, plans de coupe, cavités, niveaux d'organisation, systèmes, formes des os.
- Les quatre tissus : épithélial et glandes, musculaire, nerveux et ses cellules de soutien, conjonctif sous toutes ses formes.
- De quoi c'est fait : muscle, os et os au microscope, peau, tube digestif, conduits, cœur, vaisseaux, nerf, cerveau, foie, poumon, rein, ganglion.
- L'équilibre du corps : homéostasie, milieu intérieur, équilibre acido-basique.
- Les sens : sensations générales, œil, oreille, nez et langue, vus de l'intérieur.
- Le même format guidé que les autres leçons, en 3D, avec questions et références.

## 51.2 Les tissus partout

- La fiche de chaque pièce du corps dit de quels tissus elle est faite et ouvre la leçon qui la montre de l'intérieur.
- Le corps entier peut se colorer par tissu.
- Les maladies, les animations et les chapitres de SVT renvoient aux bases utiles.

## 51.3 Exigences

- Les erreurs présentes dans les notes de départ ne sont pas reprises.
- Chaque leçon cite ses sources. Les simplifications sont écrites dans les limites connues.
