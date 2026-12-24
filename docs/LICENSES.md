# Licences et crédits

Chaque source a été vérifiée avant d'être utilisée. Rien ne vient d'un service payant ni d'une source sans licence claire.

## Modèles 3D

| Source | Licence | Usage dans Anatomia |
|---|---|---|
| [Z-Anatomy](https://www.z-anatomy.com/) (Gauthier Kervyn, Marcin Zielinski, Lluis Vinent et contributeurs) | CC BY-SA 4.0 | Presque toutes les structures |
| [BodyParts3D 4.0](https://lifesciencedb.jp/bp3d/), The Database Center for Life Science (Kousaku Okubo et coll.) | CC BY 4.0 | Origine de Z-Anatomy ; contrôle des formes |
| [Human Reference Atlas 3D](https://humanatlas.io/3d-reference-library), HuBMAP (modèles tirés du Visible Human de la National Library of Medicine) | CC BY 4.0 | Intérieur des reins |
| Cranial Nerves and Foramina, University of Dundee, CAHID (inclus dans Z-Anatomy) | CC BY 4.0 | Nerfs crâniens |
| « Brainder » et « White matter », University of Washington (inclus dans Z-Anatomy) | Redistribués par Z-Anatomy en CC BY-SA 4.0 ; Z-Anatomy ne précise pas leur licence d'origine | Surface du cortex, substance blanche |
| [MyoSim](https://github.com/MyoHub/myo_sim) | Apache 2.0 | Couplages mécaniques du genou |

## Modèles écartés

- **Oreille interne et osselets** (University of Dundee) : licence CC BY-NC-SA 4.0, non commerciale, incompatible avec une diffusion libre. Remplacés par des formes originales d'Anatomia (cochlée, vestibule, canaux, osselets, tympan).
- **Bassinet du rein** (Lissie Cowley, CC BY-NC 4.0) : même raison. La forme externe du rein, identique à celle de BodyParts3D, a été conservée ; l'intérieur est remplacé par le modèle HuBMAP.

## Modifications apportées

Les modèles ont été nettoyés, renommés, simplifiés en deux niveaux de détail et compressés. Des étiquettes erronées ont été corrigées, certaines pièces ont été découpées ou complétées. Le détail figure dans [SOURCES.md](SOURCES.md) et [ANATOMY_VALIDATION.md](ANATOMY_VALIDATION.md).

Le résultat est publié en **CC BY-SA 4.0**, comme l'exige Z-Anatomy.

Les images tirées de ces modèles (miniatures, captures, image de partage `public/partage.jpg`) suivent la même licence. Le logo est un dessin original.

## Textes et nomenclature

- Noms français, latins et anglais : table de Z-Anatomy et [Terminologia Anatomica 2](https://fipat.library.dal.ca/ta2/) (FIPAT).
- Wikidata (CC0) : contrôle des noms français.
- Les fiches ont été rédigées pour ce projet, en CC BY-SA 4.0. Aucun texte n'est copié d'un manuel.

## Logiciels

React, React Router, Three.js, Zustand, Motion, Vite, Tailwind CSS, meshoptimizer : MIT. Lucide : ISC. TypeScript, Playwright : Apache 2.0. Vitest : MIT. Police Inter : SIL Open Font License 1.1.

axe-core (MPL 2.0) sert uniquement aux tests : il n'est pas publié avec le site.

## Code d'Anatomia

Licence MIT.
