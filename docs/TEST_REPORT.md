# Rapport de tests

Derniers lancements : 26 décembre 2026, version compilée, Mac M4 (macOS 27.2), Node 22.

## Résultats

| Série | Commande | Résultat |
|---|---|---|
| Types et compilation | `npm run build` | Aucune erreur |
| Tests unitaires et d'intégration | `npx vitest run` | 1 160 réussis sur 1 160 |
| Chrome (ordinateur) | `npx playwright test --project=chrome` | 147 réussis sur 147 |
| WebKit (moteur de Safari) | `npx playwright test --project=webkit` | 95 réussis, 1 ignoré (lecture du presse-papiers, essayée dans Chrome seulement) |
| Android simulé (Pixel 7) | `npx playwright test --project=mobile` | 9 réussis sur 9 |
| iPhone 15 simulé | `npx playwright test --project=iphone` | 6 réussis, 3 ignorés (gestes à plusieurs doigts simulables dans Chrome seulement) |
| Étiquettes, ordinateur et téléphone | `node scripts/validation/etiquettes.mjs tout` | 490 leçons, aucune alerte |
| Stabilité | `npx playwright test --project=stabilite` | 2 réussis sur 2 |
| Collisions | `./scripts/rig/controle.sh` | 1 530 poses mesurées, voir [ANATOMY_VALIDATION.md](ANATOMY_VALIDATION.md) |
| Dimensions | `.venv/bin/python scripts/validation/mesures.py` | 14 sur 15 dans les valeurs publiées |
| Peau | `.venv/bin/python scripts/validation/peau.py` | Symétrie, faces externes et triangles retournés : aucun défaut |
| Firefox | `npx playwright test --project=firefox` | **Non testé** : la version fournie par Playwright ne démarre pas sur macOS 27.2 |

Safari refuse plus de 100 changements d'adresse en 10 secondes : le test des leçons y avance donc plus lentement, à un rythme qu'aucun lecteur n'atteint.

Le 26 décembre, les séries ont été lancées par lots. Trop de navigateurs 3D à la fois saturent l'ordinateur et font dépasser les délais : cinq au plus pour Chrome, trois ou quatre pour WebKit. Les tests hors connexion remplacent un fichier de `dist` le temps d'un essai : ils se lancent seuls, sinon une page ouverte par un autre test peut se recharger.

Tous les parcours Chrome, WebKit et mobiles ont tourné avec les en-têtes de sécurité de l'hébergeur (`node scripts/servir.mjs`), sauf les six tests hors connexion, qui lancent leur propre serveur pour pouvoir le couper.

## Ce que couvrent les tests

- **Données** : chaque pièce a ses triangles, son nom, son système, sa fiche ; droite et gauche vont par deux et sont du bon côté ; les reliefs sont posés sur leur structure ; chaque identifiant cité dans les visites, quiz, mouvements et processus existe.
- **Contenu pédagogique** : chaque processus a ses étapes sans trou, ses sources, ses limites et son image ; chaque élément d'un parcours existe ; chaque cours a son groupe et son image ; chaque exercice tient dans l'écran d'un téléphone.
- **Blessures et maladies** : chacun des 172 sujets a sa fiche, ses sources, son film et son instant sain ; il s'ouvre, déroule toutes ses étapes dans toutes ses vues et reste dessiné ; il sort en premier quand on cherche son nom.
- **Leçons guidées** : les 490 leçons (37 bases, 172 maladies, 78 processus, 43 chapitres, 160 mouvements) sont lues de la première à la dernière étape dans Chrome et WebKit ; le modèle est dessiné et la leçon se termine. Un contrôle vérifie aussi les textes : mots savants définis, phrases courtes, réponses uniques, vouvoiement partout.
- **Étiquettes** : à chaque étape de chaque leçon, sur ordinateur et sur téléphone, aucun nom ne couvre le texte, n'en touche un autre, ne passe sous une barre ou ne sort de l'écran (`node scripts/validation/etiquettes.mjs`). Le contrôle attend l'arrêt de la caméra au lieu d'une durée fixe ; les deux méthodes, comparées sur 648 noms, donnent les mêmes résultats.
- **Les bases** : les 37 leçons ont leur texte, leurs questions, leurs références et leur image ; chaque pièce de l'atlas reçoit ses tissus et une leçon qui existe, et chaque règle sert au moins une fois ; la page, la recherche, la fiche d'un organe, le corps par tissu, le lien partagé et les renvois depuis une maladie, une animation ou un chapitre sont essayés dans le navigateur.
- **SVT** : chacun des 43 chapitres a son texte, son vocabulaire, ses liens valides et 6 questions à réponse unique.
- **Logique** : recherche (accents, fautes, synonymes), couches, visibilité, opacité, isolation, vue éclatée et retour exact à la place d'origine, coupes, rotations, annuler et rétablir, export et import d'une scène, stockage local, ensembles hors connexion.
- **Parcours** : accueil, navigation, recherche, sélection, fiches, masquage, isolation, transparence, éclatement, coupe, étiquettes, mesures, annotations, comparaison, 160 mouvements et leurs filtres, pose à la main, 78 processus et leurs niveaux, 172 blessures et maladies, comparaison sain et atteint, chapitres de SVT et leurs quiz, cours, parcours et progression, quiz, reconstruction, favoris, réglages, mode sombre, plein écran, hors connexion.
- **Pannes** : modèle absent, catalogue absent, WebGL 2 indisponible, perte du contexte graphique, stockage refusé, adresse inconnue.
- **Partage et logo** : balises d'aperçu, taille et poids de l'image, même tracé pour l'icône et l'en-tête, icônes toutes présentes.
- **Formats** : 17 contrôles, dont les neuf tailles d'écran du cahier des charges et le paysage.
- **Accessibilité** : axe-core (WCAG 2.2 A et AA) sur 31 écrans, en clair et en sombre, aucune anomalie.
- **À chaque parcours** : aucune erreur de console, aucune exception, aucune requête en échec.

## Défauts trouvés par les tests, puis corrigés

| Défaut | Correction |
|---|---|
| Au téléphone, le second appui touchait une autre structure, car la fiche décalait la vue | Le double appui garde la structure du premier |
| Le délai du double appui dépendait de la charge du téléphone | Heure réelle de l'événement |
| Reliefs osseux placés à côté de l'os, parfois de plusieurs centimètres | Points relus depuis les accroches du fichier d'origine |
| Bouton « Montrer en 3D » sans état annoncé aux lecteurs d'écran | État transmis |
| Écran vide si le navigateur interdit le stockage | L'application continue et prévient |
| Après une nouvelle mise en ligne, le bouton « Mettre à jour » pouvait rester sans effet et le message disparaissait vite | La nouvelle version s'applique seule à la visite suivante, avec une solution de secours |
| Bouton de vitesse qui dépassait de 3 pixels sur un écran de 360 pixels | Bouton resserré |
| Marche au-dessus du genou gauche, trait à l'aine, creux sur les cuisses et le thorax, arête aux chevilles | Faces internes de la peau mal étiquetées dans la source, reclassées ; petits triangles retournés redressés dans 487 pièces |
| Longueur des muscles faussée quand le corps se déplace | Poids ramenés à une somme exacte |
| Limite de l'épaule contournable en tirant longtemps | Le bras est ramené au bord de la zone permise |
| Nouveaux exercices dont les tissus traversaient les os (jambes très pliées, main sur le pied) | Poses corrigées, de 125 couples à 59 |
| Exercices allongés et huit films coupés sur téléphone | Vue élargie en portrait, contrôlée par un test |
| Deux tests hors connexion modifiaient le même fichier en même temps | Lancés l'un après l'autre |
| Revenir en arrière dans un film pouvait lever une erreur (crampe, rein, œil) | Le temps des particules avance toujours |
| « infarctus » proposait l'AVC avant l'infarctus, « rotule » un réflexe avant l'os | Un mot-clé pèse moins qu'un nom |
| Un double appui sur « Continuer » pouvait fermer la leçon à la dernière étape | « Terminer » ignore l'appui qui suit de trop près |
| Au téléphone, « Continuer » passait sous le bord de l'écran quand le texte était long | Le texte défile, les boutons restent fixes |
| Dans la leçon sur l'ouïe, revenir de l'étape 2 à l'étape 1 figeait l'animation ; dans d'autres, des particules pouvaient sortir de leur trajet | Le temps des animations ne devient plus jamais négatif ; les 250 leçons animées sont ouvertes au milieu puis remontées jusqu'au début |
| Noms posés sur les courbes, axes sans nom, noms coupés au bord du téléphone | Axes nommés, noms posés à côté, gardés dans l'écran et écartés les uns des autres |
| Vidéo sur les troubles alimentaires : la boucle des crises était vide à la première étape | Le chemin est dessiné dès le début, puis se colore |
| Phrases coupées par « … » sur les cartes, surtout au téléphone | Phrases raccourcies et affichées en entier |
| « cancer », « tumeur », « fracture », « alcool » ou « urgence » n'ouvraient pas le sujet attendu | Les mots généraux mènent au sujet général |
| Au téléphone, un texte long cachait le bas du modèle et ses noms | La vue se recentre au-dessus du texte, quelle que soit sa longueur |
| Au téléphone, deux noms repoussés vers le même bord se touchaient | Ils se rangent les uns après les autres |
| Dans Safari, changer d'adresse pendant le chargement d'une leçon rechargeait la page au lieu de la quitter | Le site reconnaît un départ et ne le prend plus pour une panne |
| Téléphone couché, rien ne montrait que le texte continuait plus bas | Fondu et flèche « Lire la suite » |
| « 40 °C » pouvait se couper en fin de ligne | Espace insécable posée à la compilation |
| Hors connexion, une leçon non téléchargée laissait une scène vide | Message clair et bouton « Réessayer » |
| Une animation ouverte depuis une fiche de SVT revenait à la leçon, et non à la fiche | Retour corrigé |
| Bouton du repère d'orientation à moitié caché, trop petit à toucher | Il s'efface dès qu'il passe derrière un autre |
| Le nouveau menu « Bases » faisait déborder l'en-tête sur tablette | En-tête resserré entre 768 et 1 024 pixels |
| Cartes « Les bases » trop larges de 5 pixels dans les chapitres de SVT sur un écran de 360 pixels | Cartes qui se resserrent, texte sur deux lignes |
| Leçon sur l'homéostasie : au téléphone, « Cœur » se posait sur un autre nom et la courbe sortait de l'écran | Vue recadrée |
| Dans Safari, une image dessinée juste avant le changement des noms pouvait lever une erreur, vue une fois sur 490 leçons | Les noms ne sont placés que s'ils correspondent à l'instant dessiné ; un test rejoue le cas |
| Contour du pavillon de l'oreille interrompu | Contour refermé |
| Tutoriel posé sur la tête du modèle, barres sous les panneaux | Marges recalculées |

## Non testé

Téléphones et tablettes physiques, simulateur iOS (non installé sur la machine de test), Safari et Edge eux-mêmes (leurs moteurs le sont), Firefox, lecteurs d'écran réels.
