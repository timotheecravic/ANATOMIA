# Décisions techniques

| Sujet | Choix | Pourquoi |
|---|---|---|
| Base anatomique | Z-Anatomy, complétée par HuBMAP et des formes originales | Le plus complet des atlas libres ; licence compatible avec une diffusion publique |
| Rendu | Three.js, shaders écrits pour le projet | 3 899 pièces indépendantes à 60 images par seconde : un matériau par pièce aurait été trop lent |
| Regroupement | 69 blocs (système × zone), état de chaque pièce dans une texture | Couleur, opacité, déplacement et sélection changent sans recréer la géométrie |
| Fichiers | glTF binaire compressé (meshopt), deux niveaux de détail | 3,6 Mo pour tout le corps au premier niveau ; le détail arrive ensuite, près de la caméra |
| Sélection | Rendu des identifiants hors écran | Exacte au pixel, y compris sur les pièces déplacées ou animées |
| Interface | React, TypeScript strict, Tailwind, Zustand | État sérialisable : annuler, exporter et partager utilisent le même objet |
| Une seule scène | Le même canevas suit l'utilisateur de page en page | Un seul contexte graphique, retour instantané |
| Miniatures | Rendues une fois depuis les vrais modèles | 2 042 vignettes pour 1 Mo, aucune scène 3D par carte |
| Hébergement | Site statique, aucun serveur, aucun compte | Gratuit, durable, et rien de l'utilisateur ne quitte l'appareil |
| Code | MIT | Réutilisation la plus simple ; les modèles restent en CC BY-SA |
