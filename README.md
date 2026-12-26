<img src="public/icone.svg" width="72" alt="Logo d'Anatomia" />

# Anatomia

Atlas 3D interactif, libre et gratuit du corps humain. Tout en français, sans compte, directement dans le navigateur : [learn-anatomia.netlify.app](https://learn-anatomia.netlify.app/).

![Corps entier, muscles](docs/captures/muscles-tous.webp)

## Ce qu'on peut faire

- **Explorer** 1 876 structures, couche par couche : peau, graisse, muscles, os, cartilages, organes, vaisseaux, nerfs.
- **Chercher** par nom courant ou savant, même avec une faute de frappe.
- **Manipuler** : isoler, masquer, rendre transparent, couper, éclater, mesurer, annoter, comparer deux vues.
- **Voir bouger** 160 mouvements, dont 115 exercices, étirements et gestes, avec le rôle de chaque muscle. Conseils, erreurs fréquentes, matériel et difficulté pour 106 d'entre eux.
- **Poser le corps à la main** : tirer une main ou un pied, les articulations suivent sans dépasser leurs limites.
- **Commencer par les bases** : 37 leçons en partant de zéro. Se repérer dans le corps, les quatre tissus, de quoi est fait chaque organe, l'équilibre du corps et les sens.
- **Voir de quoi c'est fait** : la fiche de chaque pièce du corps, de la peau au plus petit nerf, donne ses tissus et ouvre la leçon qui la montre de l'intérieur. Le corps entier peut aussi se colorer par tissu.
- **Comprendre** 78 processus animés, du collège aux études supérieures : cœur, respiration, digestion, hormones, défenses, reproduction, gènes, microbes, effort, douleur...
- **Voir une blessure ou une maladie** : 172 sujets animés étape par étape, comparés au corps sain : gestes d’urgence, fractures et entorses, maladies courantes, cancers et tumeurs, santé mentale. Avec signes, causes, examens, prise en charge et moment de demander un avis.
- **Enseigner la SVT** : 43 chapitres rangés du collège à la terminale, avec l'essentiel, le vocabulaire, les animations et 258 questions corrigées.
- **Suivre une leçon guidée** : chaque leçon de base, maladie, processus, chapitre de SVT et mouvement se lit en grand, étape par étape. L'animation avance avec « Continuer », les mots nouveaux sont définis, les conséquences sont écrites, et des questions terminent la leçon. 490 leçons en tout, aussi lisibles de loin pour une classe ou un patient.
- **Apprendre** avec 47 cours en grand format, écrits à trois niveaux, où le corps se construit pièce par pièce, avec un résumé à la fin ; puis des quiz et des reconstructions.
- **Suivre un parcours** : collège, lycée, études de santé, kinés, sport. Chacun a un lien à partager avec une classe ou un patient.
- **Emporter** : l'application s'installe et fonctionne hors connexion pour les parties téléchargées.

| Vue éclatée du genou | Coupe | Mouvement | Physiologie |
|---|---|---|---|
| ![Genou éclaté](docs/captures/vue-eclatee.webp) | ![Coupe sagittale](docs/captures/coupe.webp) | ![Squat](docs/captures/animation-squat.webp) | ![Cœur](docs/captures/physiologie-coeur.webp) |

| Les bases | Le corps par tissu | Un os au microscope | L'œil de l'intérieur |
|---|---|---|---|
| ![Page Les bases](docs/captures/bases.webp) | ![Corps coloré par tissu](docs/captures/tissus.webp) | ![Leçon sur l'os au microscope](docs/captures/base-os.webp) | ![Leçon sur l'œil](docs/captures/base-oeil.webp) |

| Leçon : l'arthrose | Leçon : l'AVC | Espace SVT | Leçon de SVT |
|---|---|---|---|
| ![Leçon sur l'arthrose](docs/captures/maladie-arthrose.webp) | ![Leçon sur l'AVC](docs/captures/maladie-avc.webp) | ![Chapitres de SVT](docs/captures/svt.webp) | ![Leçon sur la digestion](docs/captures/svt-lecon.webp) |

| Urgence : masser | Tumeur : bénigne ou cancer ? | Addictions | Fracture du scaphoïde |
|---|---|---|---|
| ![Leçon sur le massage cardiaque](docs/captures/lecon-urgence.webp) | ![Leçon sur les tumeurs](docs/captures/lecon-tumeur.webp) | ![Leçon sur les addictions](docs/captures/lecon-addictions.webp) | ![Leçon sur la fracture du scaphoïde](docs/captures/lecon-fracture.webp) |

| Peau et regard | Pose à la main | Cours : construire la main | Fécondation |
|---|---|---|---|
| ![Œil de près](docs/captures/oeil.webp) | ![Pose à la main](docs/captures/pose.webp) | ![Cours de la main](docs/captures/cours-main.webp) | ![Fécondation](docs/captures/physiologie-fecondation.webp) |

Toutes les captures : [docs/captures](docs/captures).

## Lancer en local

Il faut [Node 22](https://nodejs.org/) ou plus récent. Les modèles sont déjà dans le dépôt.

```bash
npm install
npm run dev
```

L'application s'ouvre sur http://localhost:5173.

## Mettre en ligne

```bash
npm run build
```

Le site complet se trouve dans `dist/` (47 Mo, 933 fichiers, aucun serveur nécessaire). Trois possibilités :

1. **Netlify relié à GitHub** : choisir ce dépôt. `netlify.toml` contient déjà les réglages.
2. **Netlify sans GitHub** : déposer le dossier `dist/` sur la page de dépôt manuel.
3. **Autre hébergeur statique** : servir `dist/` et renvoyer toute adresse inconnue vers `index.html`. Les en-têtes conseillés sont dans `public/_headers`.

Limites des offres gratuites, relevées le 24 décembre 2026 (à revérifier avant la mise en ligne) :

| Hébergeur | Trafic gratuit par mois | Au-delà |
|---|---|---|
| [Netlify](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) | environ 15 Go : 300 crédits, 20 par Go, 15 par publication | site en pause jusqu'au mois suivant |
| [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | 100 Go (limite souple) | GitHub peut limiter le site. Demande une adaptation : adresse en sous-dossier, pas d'en-têtes personnalisés |

Une première visite pèse de 1,6 Mo (accueil) à 10 Mo (corps entier détaillé). Avec Netlify relié à GitHub, chaque envoi sur `main` compte comme une publication.

Pour essayer la version compilée avec les mêmes en-têtes que l'hébergeur :

```bash
node scripts/servir.mjs
```

## Tester

```bash
npx vitest run
```

```bash
npx playwright test --project=chrome
```

Résultats : [docs/TEST_REPORT.md](docs/TEST_REPORT.md).

## Mettre à jour les modèles et les données

Inutile pour lancer l'application. Pour refaire les modèles à partir des sources :

1. Télécharger les fichiers listés dans [docs/SOURCES.md](docs/SOURCES.md) (environ 2 Go) dans `sources/`, et Blender dans `tools/`.
2. Créer l'environnement Python : `python3 -m venv .venv && .venv/bin/pip install numpy scipy pillow`.
3. Lancer la conversion. L'option `--blender` relit aussi le fichier Blender d'origine.

```bash
./scripts/tout-reconvertir.sh --blender && ./scripts/rig/tout.sh
```

| Pour changer | Modifier | Puis lancer |
|---|---|---|
| Un nom, un synonyme | `scripts/conversion/noms.py` | `scripts/suite-conversion.sh` |
| Une fiche | `scripts/conversion/contenu/` | `.venv/bin/python scripts/conversion/fiches.py` |
| Un mouvement | `src/data/mouvements/` | `node scripts/rig/largeurs.mjs`, puis `node scripts/optimization/vignettes-mouvements.mjs <id>` |
| Un processus | `src/features/physiologie/films/` et `src/data/processus/liste.ts` | `node scripts/optimization/vignettes-processus.mjs <id>` |
| Une blessure, une maladie | `src/features/physiologie/films/maladies/`, `src/data/maladies/liste.ts`, `src/data/maladies/dossiers/` et `src/data/lecons/maladies/` | `node scripts/optimization/vignettes-processus.mjs maladies <id>` |
| Un chapitre de SVT | `src/data/svt/` | – |
| Le texte d'une leçon guidée | `src/data/lecons/` (format expliqué dans `lire.ts`) | `npx vitest run tests/unit/lecons.test.ts` |
| Une définition ou une conséquence dans un cours | `src/data/apprendre/lexique.ts`, `src/data/apprendre/liens.ts` | `npx vitest run tests/unit/apprendre.test.ts` |
| Un cours, un parcours | `src/data/apprendre/` | `node scripts/optimization/vignettes-cours.mjs <id>` pour un nouveau cours |
| Une source scientifique | `src/data/mouvements/sources.ts`, `src/data/processus/sources.ts`, `src/data/processus/sources-sante.ts` | `node scripts/validation/sources.mjs "Études sur les mouvements"` |
| Le logo | `public/icone.svg` et `src/components/Logo.tsx` (même tracé) | `node scripts/optimization/icones.mjs` |
| L'image de partage | `scripts/optimization/partage.mjs` | ce script, serveur de développement lancé |
| L'adresse du site | `og:image` dans `index.html` | `npm run build` |
| La feuille de route | `docs/roadmap-status.json` | `python3 scripts/validation/roadmap.py` |
| La couverture anatomique | – | `python3 scripts/validation/couverture.py` |
| Les dimensions comparées | – | `.venv/bin/python scripts/validation/mesures.py` |

## Organisation

| Dossier | Contenu |
|---|---|
| `src/engine` | Moteur 3D : rendu, caméra, sélection, coupes, vue éclatée, squelette, fluides |
| `src/features` | Pages : accueil, explorateur, mouvements, physiologie, maladies, SVT, apprentissage |
| `src/data`, `src/state` | Contenus et état |
| `scripts` | Conversion des modèles, contrôles, miniatures |
| `public` | Modèles, données et images publiés |
| `docs` | Cahier des charges, décisions, sources, licences, rapports |

Documents utiles : [avancement](docs/PROGRESS.md), [couverture anatomique](docs/ANATOMY_COVERAGE.md), [validation](docs/ANATOMY_VALIDATION.md), [dimensions](docs/MESURES.md), [performances](docs/PERFORMANCE_REPORT.md), [limites connues](docs/KNOWN_LIMITATIONS.md).

## Avertissement

Anatomia est un outil éducatif. Les textes n'ont pas été validés par un professionnel de santé et ne remplacent pas un avis médical.

## Licences

Code en MIT. Modèles, données et textes en CC BY-SA 4.0, d'après [Z-Anatomy](https://www.z-anatomy.com/), [BodyParts3D](https://lifesciencedb.jp/bp3d/) et [HuBMAP](https://humanatlas.io/). Crédits complets : [docs/LICENSES.md](docs/LICENSES.md).
