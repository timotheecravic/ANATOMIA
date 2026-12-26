# Décisions techniques

| Sujet | Choix | Pourquoi |
|---|---|---|
| Base anatomique | Z-Anatomy, complétée par HuBMAP et des formes originales | Le plus complet des atlas libres ; licence compatible avec une diffusion publique |
| Rendu | Three.js, shaders écrits pour le projet | 3 997 pièces indépendantes (3 269 structures et 728 zones d'attache) à 60 images par seconde : un matériau par pièce aurait été trop lent |
| Regroupement | 76 blocs (système × zone), état de chaque pièce dans une texture | Couleur, opacité, déplacement et sélection changent sans recréer la géométrie |
| Fichiers | glTF binaire compressé (meshopt), deux niveaux de détail | 4,3 Mo pour tout le corps au premier niveau ; le détail arrive ensuite, près de la caméra |
| Sélection | Rendu des identifiants hors écran | Exacte au pixel, y compris sur les pièces déplacées ou animées |
| Interface | React, TypeScript strict, Tailwind, Zustand | État sérialisable : annuler, exporter et partager utilisent le même objet |
| Une seule scène | Le même canevas suit l'utilisateur de page en page | Un seul contexte graphique, retour instantané |
| Miniatures | Rendues une fois depuis les vrais modèles | Planches de miniatures (4,3 Mo) et 20 grandes images pour toutes les cartes, aucune scène 3D par carte |
| Hébergement | Site statique, aucun serveur, aucun compte | Gratuit, durable, et rien de l'utilisateur ne quitte l'appareil |
| Code | MIT | Réutilisation la plus simple ; les modèles restent en CC BY-SA |
| React Three Fiber et Drei | Non retenus | Le moteur pilote lui-même 76 blocs et une texture d'état : une couche React par objet n'apportait rien |
| WebGPU, IndexedDB | Non retenus | WebGL 2 tient déjà 60 images par seconde ; Cache Storage et localStorage suffisent |
| Animations | Calculées dans l'application à partir d'angles articulaires | Réglables à la main, combinables, et bien plus légères que des animations enregistrées |
| Muscles en mouvement | Poids par contact avec les os, volume conservé dans le shader | Le muscle s'épaissit quand il se raccourcit, sans fichier par mouvement |
| Structures trop petites | Schémas 3D agrandis, annoncés comme tels | Capillaire, alvéole, néphron et cellules de la peau n'existent pas dans les modèles libres |
| Hors connexion | Service worker maison, empreinte par fichier | Une mise à jour ne retélécharge que ce qui a changé, et s'applique seule à la visite suivante |
| En-têtes de sécurité | Tout vient du site, aucun service extérieur autorisé | Garantit qu'aucune donnée ne part ailleurs |
| Structures absentes des modèles libres | Construites par le calcul à partir de leurs voisines | Un derme, un cartilage ou une cavité suit alors exactement le corps affiché, sans raccord avec un autre modèle |
| Peau en régions | Éclairage calculé sur l'enveloppe entière, bords communs verrouillés pendant la simplification | Aucune couture entre régions, et chacune reste sélectionnable |
| Couches entièrement couvertes | Non dessinées tant que la couche du dessus est opaque | Évite que le gras affleure à travers la peau, et allège le rendu |
| Milieux de l'œil | Cornée et corps vitré transparents, sauf choisis ou isolés | On voit l'iris et la pupille comme dans la réalité |
| Déformation du corps | Quaternions duaux, rotation autour de l'articulation, os repoussés des tissus par une carte de distances | Pas de muscle froissé au coude ou au poignet, presque plus de traversées |
| Pose à la main | Cinématique inverse maison, par petits pas, bornée par les amplitudes publiées | Réponse immédiate, et aucune position impossible |
| Premier affichage | Fichiers demandés dès la page d'accueil, catalogue compact, binaires compressés | Scène visible en 2,3 à 3,5 s en 4G simulée, cache vide |
| Logo | Un A dont le vide dessine une personne ; une moitié peau, une moitié muscle | Dit « Anatomia » et « corps humain » d'un coup, lisible à 16 pixels, sur fond clair comme sombre |
| Cours sur ordinateur | Texte en grand posé sur la scène, flèches vers les structures ; petite fenêtre gardée sur téléphone | Lisible au fond d'une classe, et le modèle reste visible |
| Niveaux des cours et des processus | Essentiel, Lycée, Supérieur pour les textes ; Collège, Lycée, Supérieur pour les processus | Un seul contenu sert plusieurs publics ; le niveau est un repère, pas un programme officiel |
| Parcours par public | Listes de liens vers les cours, films, mouvements et quiz existants | Aucun contenu en double, un lien à partager, progression gardée sur l'appareil |
| Appareil féminin | Schémas 3D originaux, annoncés comme tels | Le modèle libre est masculin ; aucun modèle féminin libre n'a été intégré |
| Rééducation | Le geste est expliqué, jamais prescrit : ni dose, ni durée | Ce choix revient au professionnel de santé |
| Blessures et maladies | Le lecteur de la physiologie, avec une vue dans le corps, une vue agrandie et une même chronologie | Un seul moteur à maintenir ; on passe du corps aux cellules sans perdre l'étape |
| Sain et atteint | Deux rendus du même film, l'un figé à l'état sain, caméra commune | La différence se voit d'un coup d'œil, sous le même angle |
| Fiches de maladies | Signes, causes, examens, grands principes de soin, quand demander un avis ; ni dose, ni diagnostic, ni conseil personnalisé | Reste un outil d'explication, utilisable par un soignant |
| Espace SVT | Rangé par niveau puis par thème, d'après les programmes en vigueur | Un professeur retrouve son chapitre ; les animations servent aussi au reste du site |
| Reproduction, contraception, IST | Schémas sobres et neutres | Conviennent à une classe de collège |
| Image de partage | Un même corps en trois couches, rendu depuis les vrais modèles | Montre ce que fait le site sans l'expliquer ; le script refuse une étiquette posée à côté de sa structure |
| Leçons guidées partout | Un seul lecteur pour les cours, les maladies, les processus, la SVT et les mouvements ; plus de panneau d'étapes à droite | Demande du propriétaire : on avance d'un bouton, en grand, et l'animation suit |
| Vidéo continue | Gardée, mais derrière un bouton | On comprend d'abord étape par étape, puis on revoit le tout |
| Texte des leçons | Une phrase, une idée ; mot nouveau défini sur place ; conséquence écrite à part | On part de zéro, et le lien entre les choses se voit |
| Rôle des muscles dans une phase | Relu à la main, jamais déduit du seul calcul de longueur ; absent pour la course et le sport | Mieux vaut ne rien dire que dire faux |
| Les bases | Une partie à part, avant le reste, écrite pour quelqu'un qui part de zéro | Les autres leçons supposent de savoir ce qu'est un tissu, un plan ou un équilibre |
| Tissus d'une pièce | Des règles par famille de pièces, relues une à une ; un test échoue si une pièce n'a pas sa réponse | Plus sûr et plus facile à corriger que 1 876 textes séparés |
| Corps par tissu | Une moitié garde ses muscles, l'autre montre ce qu'il y a dessous | Sinon les muscles cachent les trois autres tissus |
| Lecture à voix haute | Abandonnée | Jugée inutile par le propriétaire |
