# Sources

## Fichiers utilisés

| Fichier | Origine | Rôle |
|---|---|---|
| `Z-Anatomy.zip` (fichier Blender) | github.com/Z-Anatomy | Géométrie, hiérarchie, attaches |
| `Z-Biomechanics.7z` | github.com/Z-Anatomy | Étude des articulations |
| `TA2.csv` | Z-Anatomy, d'après la Terminologia Anatomica 2 | Noms français, latins, anglais |
| `isa_BP3D_4.0_obj_99.zip` | dbarchive.biosciencedbc.jp | Contrôle des formes, preuve de licence |
| `VH_M_*.glb` | HuBMAP, Human Reference Atlas | Intérieur des reins |
| `myo_sim` | github.com/MyoHub | Couplages du genou |

Ces fichiers (environ 2 Go) ne sont pas dans le dépôt. `scripts/tout-reconvertir.sh` reconstruit toutes les données publiées à partir d'eux.

## Corrections apportées à la source

- Les étiquettes « Rectum » et « Côlon sigmoïde » étaient inversées ou incomplètes : elles ont été réattribuées et l'intestin grêle a été découpé en jéjunum et iléon.
- Un fragment égaré de l'hypothalamus, situé dans le thorax, a été retiré.
- Des noms illisibles (`?x`, `????????`) ont reçu un nom prudent.
- L'oreille interne, les osselets et le tympan sont des formes simplifiées originales.
- Le trapèze avait ses parties haute et basse échangées ; 52 attaches étaient du mauvais côté et 118 origines et terminaisons inversées.
- Testicules, thyroïde, vésicule biliaire et prostate étaient trop petits, les yeux trop grands : ramenés vers les valeurs publiées ([MESURES.md](MESURES.md)).
- Quelques régions de la peau (lèvres, philtrum, sillon du menton) étaient retournées vers l'intérieur. Aux cuisses, aux fesses, aux chevilles, aux avant-bras et autour des oreilles, une partie de la face interne était rangée avec la surface.
- 1 606 petits triangles retournés, dans 487 pièces, ont été redressés sans déplacer de point. Les bords des régions de la peau ont été recousus (1 mm au plus).

## Limites connues de la source

- 28 dents : les dents de sagesse ont été ajoutées à partir des deuxièmes molaires.
- Un seul sujet, un homme adulte de 1,71 m. Les variations entre personnes ne sont pas représentées.

## Reliefs, faces et parties

Les 1 088 points nommés viennent des légendes de Z-Anatomy. Dans le fichier Blender, chaque trait de légende est accroché à l'os par un modificateur ; `scripts/blender/export_reperes.py` l'évalue pour obtenir le point exact sur la surface. Six traits sans position fiable ont été écartés.

- Noms inversés dans la source, corrigés d'après la position : lignes supracondylaires latérale et médiale du fémur.
- Coquilles corrigées (« Throchlée », « Processsus », « diaphragmique »...).

## Noms français

- Base : table de Z-Anatomy, fondée sur la Terminologia Anatomica 2.
- Contrôle : 909 noms comparés à [Wikidata](https://www.wikidata.org/) (CC0) avec `scripts/validation/noms_wikidata.py`. 709 concordent, les 200 autres ont été relus : variantes d'écriture ou synonymes. Six noms ont été corrigés à cette occasion (« communicante », « diaphragmatique », « intercapitulaires »).

## Formes et trajets construits pour Anatomia

- Oreille interne, osselets, tympan : formes simplifiées.
- Derme et tissu sous-cutané, cartilages articulaires, cavités du corps et des articulations, péricarde, péritoine, bronchioles, dents de sagesse, papilles de la langue, tendon du quadriceps : calculés à partir des structures voisines (`scripts/conversion/complements.py`).
- Feuillets des valves en mouvement, trajets du sang dans le cœur, de la lymphe, du liquide cérébro-spinal, des petits canaux : reconstruits à partir des structures voisines et signalés dans l'application.
- Nerf optique : extrémité ramenée au contact de l'œil.

## Dimensions de référence

Taille et volume des organes comparés à 15 valeurs publiées, avec un lien pour chacune : [MESURES.md](MESURES.md).

## Études sur les mouvements

- Soucie JM et al., Haemophilia, 2011 ([PubMed 21070485](https://pubmed.ncbi.nlm.nih.gov/21070485/))
- Chen J et al., Spine, 1999 ([PubMed 10457577](https://pubmed.ncbi.nlm.nih.gov/10457577/))
- Mapelli A et al., Clinical Anatomy, 2009 ([PubMed 19173245](https://pubmed.ncbi.nlm.nih.gov/19173245/))
- Lindauer SJ et al., Am J Orthod Dentofacial Orthop, 1995 ([PubMed 7771361](https://pubmed.ncbi.nlm.nih.gov/7771361/))
- Berthonnaud E et al., Surgical and Radiologic Anatomy, 2005 ([PubMed 15789137](https://pubmed.ncbi.nlm.nih.gov/15789137/))
- Escamilla RF et al., Sports Medicine, 2009 ([PubMed 19769415](https://pubmed.ncbi.nlm.nih.gov/19769415/))
- Reinold MM et al., J Orthop Sports Phys Ther, 2004 ([PubMed 15296366](https://pubmed.ncbi.nlm.nih.gov/15296366/))
- Ryu JY et al., J Hand Surg Am, 1991 ([PubMed 1861019](https://pubmed.ncbi.nlm.nih.gov/1861019/))
- Kerkhof FD et al., J Biomech, 2016 ([PubMed 27198890](https://pubmed.ncbi.nlm.nih.gov/27198890/))
- Kondi S et al., Cureus, 2026 ([PubMed 41674760](https://pubmed.ncbi.nlm.nih.gov/41674760/))
- Asano T et al., Clin Orthop Relat Res, 2001 ([PubMed 11451115](https://pubmed.ncbi.nlm.nih.gov/11451115/))
- Chen et al., BMC Sports Sci Med Rehabil, 2025 ([PubMed 40604986](https://pubmed.ncbi.nlm.nih.gov/40604986/))
- Oliveira LF et al., J Sports Sci Med, 2009 ([PubMed 24150552](https://pubmed.ncbi.nlm.nih.gov/24150552/))
- Kholinne E et al., Acta Orthop Traumatol Turc, 2018 ([PubMed 29503079](https://pubmed.ncbi.nlm.nih.gov/29503079/))
- Stastny P et al., PLoS One, 2017 ([PubMed 28170449](https://pubmed.ncbi.nlm.nih.gov/28170449/))
- Trebs AA et al., J Strength Cond Res, 2010 ([PubMed 20512064](https://pubmed.ncbi.nlm.nih.gov/20512064/))
- Saeterbakken AH, Fimland MS, J Strength Cond Res, 2013 ([PubMed 23096062](https://pubmed.ncbi.nlm.nih.gov/23096062/))
- Jakobsen MD et al., J Strength Cond Res, 2012 ([PubMed 22067242](https://pubmed.ncbi.nlm.nih.gov/22067242/))
- Schoenfeld B et al., J Strength Cond Res, 2013 ([PubMed 23302754](https://pubmed.ncbi.nlm.nih.gov/23302754/))
- Youdas JW et al., J Strength Cond Res, 2010 ([PubMed 21068680](https://pubmed.ncbi.nlm.nih.gov/21068680/))
- Andersen V et al., J Strength Cond Res, 2014 ([PubMed 24662157](https://pubmed.ncbi.nlm.nih.gov/24662157/))
- Di Fonza et al., J Funct Morphol Kinesiol, 2026 ([PubMed 42647355](https://pubmed.ncbi.nlm.nih.gov/42647355/))
- Kowalski KL et al., Shoulder & Elbow, 2022 ([PubMed 35599715](https://pubmed.ncbi.nlm.nih.gov/35599715/))
- McKenzie A et al., Int J Environ Res Public Health, 2022 ([PubMed 36293792](https://pubmed.ncbi.nlm.nih.gov/36293792/))
- Delgado J et al., J Strength Cond Res, 2019 ([PubMed 31356511](https://pubmed.ncbi.nlm.nih.gov/31356511/))
- Neto WK et al., J Sports Sci Med, 2020 ([PubMed 32132843](https://pubmed.ncbi.nlm.nih.gov/32132843/))
- Martín-Fuentes I et al., PLoS One, 2020 ([PubMed 32107499](https://pubmed.ncbi.nlm.nih.gov/32107499/))
- Martín-Fuentes I et al., Int J Environ Res Public Health, 2020 ([PubMed 32605065](https://pubmed.ncbi.nlm.nih.gov/32605065/))
- Andersen V et al., J Sports Sci Med, 2021 ([PubMed 33948095](https://pubmed.ncbi.nlm.nih.gov/33948095/))
- Muyor JM et al., PLoS One, 2020 ([PubMed 32236133](https://pubmed.ncbi.nlm.nih.gov/32236133/))
- Aygun-Polat E et al., BMC Sports Sci Med Rehabil, 2025 ([PubMed 40867012](https://pubmed.ncbi.nlm.nih.gov/40867012/))
- Stensdotter AK et al., Med Sci Sports Exerc, 2003 ([PubMed 14652500](https://pubmed.ncbi.nlm.nih.gov/14652500/))
- Maeo S et al., Med Sci Sports Exerc, 2021 ([PubMed 33009197](https://pubmed.ncbi.nlm.nih.gov/33009197/))
- de Almeida Paz et al., J Bodyw Mov Ther, 2022 ([PubMed 35500965](https://pubmed.ncbi.nlm.nih.gov/35500965/))
- Collings TJ et al., Med Sci Sports Exerc, 2026 ([PubMed 41931009](https://pubmed.ncbi.nlm.nih.gov/41931009/))
- Serner A et al., Br J Sports Med, 2014 ([PubMed 23511698](https://pubmed.ncbi.nlm.nih.gov/23511698/))
- Escamilla RF et al., Sports Health, 2016 ([PubMed 27302152](https://pubmed.ncbi.nlm.nih.gov/27302152/))
- Schoffstall JE et al., J Strength Cond Res, 2010 ([PubMed 21088553](https://pubmed.ncbi.nlm.nih.gov/21088553/))
- Kim K, Lee T, J Phys Ther Sci, 2016 ([PubMed 27065536](https://pubmed.ncbi.nlm.nih.gov/27065536/))
- Okubo Y et al., J Electromyogr Kinesiol, 2021 ([PubMed 34455371](https://pubmed.ncbi.nlm.nih.gov/34455371/))
- Lawrence MA et al., J Strength Cond Res, 2019 ([PubMed 30946266](https://pubmed.ncbi.nlm.nih.gov/30946266/))
- Liu MQ et al., J Biomech, 2008 ([PubMed 18822415](https://pubmed.ncbi.nlm.nih.gov/18822415/))
- Simonsen EB, Dan Med J, 2014 ([PubMed 24814597](https://pubmed.ncbi.nlm.nih.gov/24814597/))
- Hamner SR et al., J Biomech, 2010 ([PubMed 20691972](https://pubmed.ncbi.nlm.nih.gov/20691972/))
- McFadyen BJ, Winter DA, J Biomech, 1988 ([PubMed 3182877](https://pubmed.ncbi.nlm.nih.gov/3182877/))
- Tebbache N, Hamaoui A, Motor Control, 2020 ([PubMed 32755973](https://pubmed.ncbi.nlm.nih.gov/32755973/))
- Pandy MG, Zajac FE, J Biomech, 1991 ([PubMed 2026629](https://pubmed.ncbi.nlm.nih.gov/2026629/))
- Zhang SN et al., Med Sci Sports Exerc, 2000 ([PubMed 10776901](https://pubmed.ncbi.nlm.nih.gov/10776901/))

## Physiologie

Chapitres de StatPearls (NCBI Bookshelf), références relevées sur PubMed le 24 décembre 2026. Aucun texte n'est recopié.

- Pollock JD et al. Physiology, Cardiac Cycle ([PubMed 29083687](https://pubmed.ncbi.nlm.nih.gov/29083687/))
- Chaudhry R et al. Physiology, Cardiovascular ([PubMed 29630249](https://pubmed.ncbi.nlm.nih.gov/29630249/))
- Pollock JD et al. Physiology, Cardiovascular Hemodynamics ([PubMed 29261894](https://pubmed.ncbi.nlm.nih.gov/29261894/))
- King J et al. Physiology, Cardiac Output ([PubMed 29262215](https://pubmed.ncbi.nlm.nih.gov/29262215/))
- Boyette LC et al. Physiology, Pulmonary Circulation ([PubMed 30085539](https://pubmed.ncbi.nlm.nih.gov/30085539/))
- Goodwill A et al. Physiology, Coronary Circulation ([PubMed 29494020](https://pubmed.ncbi.nlm.nih.gov/29494020/))
- Satish M et al. Physiology, Vascular ([PubMed 31194409](https://pubmed.ncbi.nlm.nih.gov/31194409/))
- Haddad M et al. Physiology, Lung ([PubMed 31424761](https://pubmed.ncbi.nlm.nih.gov/31424761/))
- Powers KA et al. Physiology, Pulmonary Ventilation and Perfusion ([PubMed 30969729](https://pubmed.ncbi.nlm.nih.gov/30969729/))
- Dua A et al. Physiology, Alveolar Tension ([PubMed 30969647](https://pubmed.ncbi.nlm.nih.gov/30969647/))
- Ozdowski L et al. Physiology, Lymphatic System ([PubMed 32491765](https://pubmed.ncbi.nlm.nih.gov/32491765/))
- Margetis K et al. Physiology, Cerebral Spinal Fluid ([PubMed 30085549](https://pubmed.ncbi.nlm.nih.gov/30085549/))
- Margetis K et al. Neuroanatomy, Cerebrospinal Fluid ([PubMed 29262203](https://pubmed.ncbi.nlm.nih.gov/29262203/))
- Hundt M et al. Physiology, Bile Secretion ([PubMed 29262229](https://pubmed.ncbi.nlm.nih.gov/29262229/))
- Alhajj M et al. Physiology, Salivation ([PubMed 31194408](https://pubmed.ncbi.nlm.nih.gov/31194408/))
- Hsu M et al. Physiology, Stomach ([PubMed 30571046](https://pubmed.ncbi.nlm.nih.gov/30571046/))
- Kamel-ElSayed SA et al. Physiology, Pancreas ([PubMed 29083590](https://pubmed.ncbi.nlm.nih.gov/29083590/))
- Panara K et al. Physiology, Swallowing ([PubMed 31082115](https://pubmed.ncbi.nlm.nih.gov/31082115/))
- Patricia JJ et al. Physiology, Digestion ([PubMed 31334962](https://pubmed.ncbi.nlm.nih.gov/31334962/))
- Fish EM et al. Physiology, Small Bowel ([PubMed 30335296](https://pubmed.ncbi.nlm.nih.gov/30335296/))
- Patel KS et al. Physiology, Peristalsis ([PubMed 32310597](https://pubmed.ncbi.nlm.nih.gov/32310597/))
- Azzouz LL et al. Physiology, Large Intestine ([PubMed 29939634](https://pubmed.ncbi.nlm.nih.gov/29939634/))
- Ogobuiro I et al. Physiology, Renal ([PubMed 30855923](https://pubmed.ncbi.nlm.nih.gov/30855923/))
- Dalal R et al. Physiology, Renal Blood Flow and Filtration ([PubMed 29489242](https://pubmed.ncbi.nlm.nih.gov/29489242/))
- Kaufman DP et al. Physiology, Glomerular Filtration Rate ([PubMed 29763208](https://pubmed.ncbi.nlm.nih.gov/29763208/))
- Flores JL et al. Physiology, Urination ([PubMed 32965852](https://pubmed.ncbi.nlm.nih.gov/32965852/))
- Grider MH et al. Physiology, Action Potential ([PubMed 30844170](https://pubmed.ncbi.nlm.nih.gov/30844170/))
- Caire MJ et al. Physiology, Synapse ([PubMed 30252303](https://pubmed.ncbi.nlm.nih.gov/30252303/))
- Khalil B et al. Physiology, Neuromuscular Junction ([PubMed 29261907](https://pubmed.ncbi.nlm.nih.gov/29261907/))
- Pham S et al. Physiology, Skeletal Muscle Contraction ([PubMed 32644432](https://pubmed.ncbi.nlm.nih.gov/32644432/))
- Munakomi S et al. Neuroanatomy, Corticospinal Cord Tract ([PubMed 30571044](https://pubmed.ncbi.nlm.nih.gov/30571044/))
- Al-Chalabi M et al. Neuroanatomy, Posterior Column (Dorsal Column) ([PubMed 29939665](https://pubmed.ncbi.nlm.nih.gov/29939665/))
- Rodriguez-Beato FY et al. Physiology, Deep Tendon Reflexes ([PubMed 32965909](https://pubmed.ncbi.nlm.nih.gov/32965909/))
- Sánchez López de Nava A et al. Physiology, Vision ([PubMed 30860728](https://pubmed.ncbi.nlm.nih.gov/30860728/))
- Motlagh M et al. Physiology, Accommodation ([PubMed 31194346](https://pubmed.ncbi.nlm.nih.gov/31194346/))
- Sánchez López de Nava A et al. Physiology, Ear ([PubMed 31082036](https://pubmed.ncbi.nlm.nih.gov/31082036/))
- Casale J et al. Physiology, Cochlear Function ([PubMed 30285378](https://pubmed.ncbi.nlm.nih.gov/30285378/))
- Casale J et al. Physiology, Vestibular System ([PubMed 30422573](https://pubmed.ncbi.nlm.nih.gov/30422573/))
- Sunderland DK et al. Physiology, Aqueous Humor Circulation ([PubMed 31985990](https://pubmed.ncbi.nlm.nih.gov/31985990/))
- D'Agostino HP et al. Physiology, Pleural Fluid ([PubMed 30020725](https://pubmed.ncbi.nlm.nih.gov/30020725/))
- Yousef H et al. Anatomy, Skin (Integument), Epidermis ([PubMed 29262154](https://pubmed.ncbi.nlm.nih.gov/29262154/))
- Agarwal S et al. Histology, Skin ([PubMed 30726010](https://pubmed.ncbi.nlm.nih.gov/30726010/))
- Osilla EV et al. Physiology, Temperature Regulation ([PubMed 29939615](https://pubmed.ncbi.nlm.nih.gov/29939615/))
- Seidman AJ et al. Synovial Fluid Analysis ([PubMed 30725799](https://pubmed.ncbi.nlm.nih.gov/30725799/))
- Brinkman JE et al. Physiology, Body Fluids ([PubMed 29494054](https://pubmed.ncbi.nlm.nih.gov/29494054/))
