# Décisions techniques

| Sujet | Choix | Pourquoi |
|---|---|---|
| Base anatomique | Z-Anatomy, complétée par HuBMAP et des formes originales | Le plus complet des atlas libres ; licence compatible avec une diffusion publique |
| Rendu | Three.js, shaders écrits pour le projet | 3 901 pièces indépendantes (3 196 structures et 705 zones d'attache) à 60 images par seconde : un matériau par pièce aurait été trop lent |
| Regroupement | 69 blocs (système × zone), état de chaque pièce dans une texture | Couleur, opacité, déplacement et sélection changent sans recréer la géométrie |
| Fichiers | glTF binaire compressé (meshopt), deux niveaux de détail | 3,8 Mo pour tout le corps au premier niveau ; le détail arrive ensuite, près de la caméra |
| Sélection | Rendu des identifiants hors écran | Exacte au pixel, y compris sur les pièces déplacées ou animées |
| Interface | React, TypeScript strict, Tailwind, Zustand | État sérialisable : annuler, exporter et partager utilisent le même objet |
| Une seule scène | Le même canevas suit l'utilisateur de page en page | Un seul contexte graphique, retour instantané |
| Miniatures | Rendues une fois depuis les vrais modèles | 134 images (4,3 Mo) pour toutes les cartes, aucune scène 3D par carte |
| Hébergement | Site statique, aucun serveur, aucun compte | Gratuit, durable, et rien de l'utilisateur ne quitte l'appareil |
| Code | MIT | Réutilisation la plus simple ; les modèles restent en CC BY-SA |
| React Three Fiber et Drei | Non retenus | Le moteur pilote lui-même 69 blocs et une texture d'état : une couche React par objet n'apportait rien |
| WebGPU, IndexedDB | Non retenus | WebGL 2 tient déjà 60 images par seconde ; Cache Storage et localStorage suffisent |
| Animations | Calculées dans l'application à partir d'angles articulaires | Réglables à la main, combinables, et bien plus légères que des animations enregistrées |
| Muscles en mouvement | Poids par contact avec les os, volume conservé dans le shader | Le muscle s'épaissit quand il se raccourcit, sans fichier par mouvement |
| Structures trop petites | Schémas 3D agrandis, annoncés comme tels | Capillaire, alvéole, néphron et couches de la peau n'existent pas dans les modèles libres |
| Hors connexion | Service worker maison, empreinte par fichier | Une mise à jour ne retélécharge que ce qui a changé |
| En-têtes de sécurité | Tout vient du site, aucun service extérieur autorisé | Garantit qu'aucune donnée ne part ailleurs |
