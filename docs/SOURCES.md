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
- Alfredson H et al., Am J Sports Med, 1998 ([PubMed 9617396](https://pubmed.ncbi.nlm.nih.gov/9617396/))
- Alfuth M et Gomoll M, Physical Therapy in Sport, 2018 ([PubMed 29573984](https://pubmed.ncbi.nlm.nih.gov/29573984/))
- Andersen CH et al., J Strength Cond Res, 2012 ([PubMed 22076101](https://pubmed.ncbi.nlm.nih.gov/22076101/))
- Bandy WD et Reese NB, Arch Phys Med Rehabil, 2004 ([PubMed 14970976](https://pubmed.ncbi.nlm.nih.gov/14970976/))
- Beattie PF et al., J Orthop Sports Phys Ther, 2010 ([PubMed 20436236](https://pubmed.ncbi.nlm.nih.gov/20436236/))
- Beyer R et al., Am J Sports Med, 2015 ([PubMed 26018970](https://pubmed.ncbi.nlm.nih.gov/26018970/))
- Bourne MN et al., Br J Sports Med, 2017 ([PubMed 27467123](https://pubmed.ncbi.nlm.nih.gov/27467123/))
- Bruce OL et al., Sports Biomechanics, 2023 ([PubMed 32857016](https://pubmed.ncbi.nlm.nih.gov/32857016/))
- Cagnie B et al., J Manipulative Physiol Ther, 2010 ([PubMed 20534315](https://pubmed.ncbi.nlm.nih.gov/20534315/))
- Chen S et al., Medicine, 2018 ([PubMed 29995792](https://pubmed.ncbi.nlm.nih.gov/29995792/))
- Collings TJ et al., Med Sci Sports Exerc, 2023 ([PubMed 36918403](https://pubmed.ncbi.nlm.nih.gov/36918403/))
- Collins KS et al., J Strength Cond Res, 2021 ([PubMed 34341315](https://pubmed.ncbi.nlm.nih.gov/34341315/))
- Colomar J et al., Int J Sports Physiol Perform, 2022 ([PubMed 35894981](https://pubmed.ncbi.nlm.nih.gov/35894981/))
- Coratella G et al., Int J Environ Res Public Health, 2021 ([PubMed 33477561](https://pubmed.ncbi.nlm.nih.gov/33477561/))
- Czajkowska U et al., Acta Bioeng Biomech, 2023 ([PubMed 38314566](https://pubmed.ncbi.nlm.nih.gov/38314566/))
- Del Monte MJ et al., J Strength Cond Res, 2020 ([PubMed 28930870](https://pubmed.ncbi.nlm.nih.gov/28930870/))
- Distefano LJ et al., J Orthop Sports Phys Ther, 2009 ([PubMed 19574661](https://pubmed.ncbi.nlm.nih.gov/19574661/))
- Edwards JJ et al., Br J Sports Med, 2023 ([PubMed 37491419](https://pubmed.ncbi.nlm.nih.gov/37491419/))
- Ekstrom RA et al., J Orthop Sports Phys Ther, 2003 ([PubMed 12774999](https://pubmed.ncbi.nlm.nih.gov/12774999/))
- Ekstrom RA et al., J Orthop Sports Phys Ther, 2007 ([PubMed 18560185](https://pubmed.ncbi.nlm.nih.gov/18560185/))
- Ellsworth AA et al., N Am J Sports Phys Ther, 2006 ([PubMed 21522217](https://pubmed.ncbi.nlm.nih.gov/21522217/))
- Escamilla RF et al., Physical Therapy, 2006 ([PubMed 16649890](https://pubmed.ncbi.nlm.nih.gov/16649890/))
- Escamilla RF et Andrews JR, Sports Medicine, 2009 ([PubMed 19530752](https://pubmed.ncbi.nlm.nih.gov/19530752/))
- Falla D et al., Physical Therapy, 2003 ([PubMed 14519061](https://pubmed.ncbi.nlm.nih.gov/14519061/))
- Fenwick CM et al., J Strength Cond Res, 2009 ([PubMed 19620925](https://pubmed.ncbi.nlm.nih.gov/19620925/))
- Fjerstad BM et al., Int J Exercise Science, 2018 ([PubMed 30338021](https://pubmed.ncbi.nlm.nih.gov/30338021/))
- Garcia JF et al., J Electromyogr Kinesiol, 2023 ([PubMed 37159974](https://pubmed.ncbi.nlm.nih.gov/37159974/))
- Gillet B et al., Med Sci Sports Exerc, 2019 ([PubMed 31269005](https://pubmed.ncbi.nlm.nih.gov/31269005/))
- González-de-la-Flor Á, J Funct Morphol Kinesiol, 2025 ([PubMed 40843825](https://pubmed.ncbi.nlm.nih.gov/40843825/))
- González-de-la-Flor Á et al., BMC Musculoskelet Disord, 2024 ([PubMed 39462416](https://pubmed.ncbi.nlm.nih.gov/39462416/))
- Gullett JC et al., J Strength Cond Res, 2009 ([PubMed 19002072](https://pubmed.ncbi.nlm.nih.gov/19002072/))
- Hardwick DH et al., J Orthop Sports Phys Ther, 2006 ([PubMed 17193867](https://pubmed.ncbi.nlm.nih.gov/17193867/))
- Higuchi T et al., JSES International, 2021 ([PubMed 34766072](https://pubmed.ncbi.nlm.nih.gov/34766072/))
- Hirono T et al., Scand J Med Sci Sports, 2025 ([PubMed 40012478](https://pubmed.ncbi.nlm.nih.gov/40012478/))
- Ikeda Y et al., J Strength Cond Res, 2009 ([PubMed 19826303](https://pubmed.ncbi.nlm.nih.gov/19826303/))
- Kellis E et Katis A, J Sports Sci Med, 2007 ([PubMed 24149324](https://pubmed.ncbi.nlm.nih.gov/24149324/))
- Kennedy D et al., Sports Biomechanics, 2024 ([PubMed 35586943](https://pubmed.ncbi.nlm.nih.gov/35586943/))
- Kibler WB et al., Br J Sports Med, 2007 ([PubMed 17957010](https://pubmed.ncbi.nlm.nih.gov/17957010/))
- Kim CR et al., PM&R, 2016 ([PubMed 27317910](https://pubmed.ncbi.nlm.nih.gov/27317910/))
- Kinoshita M et al., Frontiers in Physiology, 2023 ([PubMed 38156065](https://pubmed.ncbi.nlm.nih.gov/38156065/))
- Kobayashi Y et al., J Sports Sciences, 2026 ([PubMed 42829982](https://pubmed.ncbi.nlm.nih.gov/42829982/))
- Konrad A et al., J Sport Health Sci, 2024 ([PubMed 37301370](https://pubmed.ncbi.nlm.nih.gov/37301370/))
- Kwok WY et al., J Sports Sci Med, 2023 ([PubMed 36876189](https://pubmed.ncbi.nlm.nih.gov/36876189/))
- Lee JH et al., J Sport Rehabil, 2013 ([PubMed 23921296](https://pubmed.ncbi.nlm.nih.gov/23921296/))
- Llurda-Almuzara L et al., Int J Environ Res Public Health, 2021 ([PubMed 34444481](https://pubmed.ncbi.nlm.nih.gov/34444481/))
- Maeo S et al., Eur J Sport Sci, 2023 ([PubMed 35819335](https://pubmed.ncbi.nlm.nih.gov/35819335/))
- McAllister MJ et al., J Strength Cond Res, 2014 ([PubMed 24149748](https://pubmed.ncbi.nlm.nih.gov/24149748/))
- McGill S et al., J Sports Sciences, 2015 ([PubMed 25111163](https://pubmed.ncbi.nlm.nih.gov/25111163/))
- McGill SM et al., J Strength Cond Res, 2009 ([PubMed 19528856](https://pubmed.ncbi.nlm.nih.gov/19528856/))
- McGovern RP et al., Int J Sports Phys Ther, 2017 ([PubMed 29234558](https://pubmed.ncbi.nlm.nih.gov/29234558/))
- Medeiros DM et al., Physiother Theory Pract, 2016 ([PubMed 27458757](https://pubmed.ncbi.nlm.nih.gov/27458757/))
- Okazaki VH et al., Sports Biomechanics, 2015 ([PubMed 26102462](https://pubmed.ncbi.nlm.nih.gov/26102462/))
- Park S et Caldwell GE, J Sport Health Sci, 2021 ([PubMed 33518019](https://pubmed.ncbi.nlm.nih.gov/33518019/))
- Pizzari T et al., Clinical Biomechanics, 2014 ([PubMed 24342452](https://pubmed.ncbi.nlm.nih.gov/24342452/))
- Radford JA et al., Br J Sports Med, 2006 ([PubMed 16926259](https://pubmed.ncbi.nlm.nih.gov/16926259/))
- Reinold MM et al., J Athletic Training, 2007 ([PubMed 18174934](https://pubmed.ncbi.nlm.nih.gov/18174934/))
- Sakita K et al., J Sport Rehabil, 2015 ([PubMed 25611493](https://pubmed.ncbi.nlm.nih.gov/25611493/))
- Selkowitz DM et al., J Orthop Sports Phys Ther, 2013 ([PubMed 23160432](https://pubmed.ncbi.nlm.nih.gov/23160432/))
- Stevens VK et al., European Spine Journal, 2007 ([PubMed 16896840](https://pubmed.ncbi.nlm.nih.gov/16896840/))
- Takeuchi K et al., Scand J Med Sci Sports, 2023 ([PubMed 37231582](https://pubmed.ncbi.nlm.nih.gov/37231582/))
- van Dieën JH et al., Clinical Biomechanics, 1999 ([PubMed 10545622](https://pubmed.ncbi.nlm.nih.gov/10545622/))
- Vigotsky AD et al., PeerJ, 2015 ([PubMed 25653899](https://pubmed.ncbi.nlm.nih.gov/25653899/))
- von Arx M et al., Front Bioeng Biotechnol, 2021 ([PubMed 34805121](https://pubmed.ncbi.nlm.nih.gov/34805121/))
- Warneke K et al., J Sport Health Sci, 2025 ([PubMed 40513717](https://pubmed.ncbi.nlm.nih.gov/40513717/))
- Welsch EA et al., J Strength Cond Res, 2005 ([PubMed 15903389](https://pubmed.ncbi.nlm.nih.gov/15903389/))
- Yagi M et al., J Biomechanics, 2025 ([PubMed 40850150](https://pubmed.ncbi.nlm.nih.gov/40850150/))
- Yanase K et al., J Electromyogr Kinesiol, 2021 ([PubMed 34298283](https://pubmed.ncbi.nlm.nih.gov/34298283/))
- Yoon SY et al., J Clinical Medicine, 2021 ([PubMed 34501416](https://pubmed.ncbi.nlm.nih.gov/34501416/))
- Youdas JW et al., Physiother Theory Pract, 2020 ([PubMed 29944029](https://pubmed.ncbi.nlm.nih.gov/29944029/))
- Yu IY et Kang MH, J Back Musculoskelet Rehabil, 2023 ([PubMed 37458020](https://pubmed.ncbi.nlm.nih.gov/37458020/))
- Zebis MK et al., Br J Sports Med, 2013 ([PubMed 22736206](https://pubmed.ncbi.nlm.nih.gov/22736206/))

## Physiologie

Chapitres de StatPearls (NCBI Bookshelf), références relevées sur PubMed le 24 décembre 2026. Aucun texte n'est recopié.

- Pollock JD et al. Physiology, Cardiac Cycle. StatPearls ([PubMed 29083687](https://pubmed.ncbi.nlm.nih.gov/29083687/))
- Chaudhry R et al. Physiology, Cardiovascular. StatPearls ([PubMed 29630249](https://pubmed.ncbi.nlm.nih.gov/29630249/))
- Pollock JD et al. Physiology, Cardiovascular Hemodynamics. StatPearls ([PubMed 29261894](https://pubmed.ncbi.nlm.nih.gov/29261894/))
- King J et al. Physiology, Cardiac Output. StatPearls ([PubMed 29262215](https://pubmed.ncbi.nlm.nih.gov/29262215/))
- Boyette LC et al. Physiology, Pulmonary Circulation. StatPearls ([PubMed 30085539](https://pubmed.ncbi.nlm.nih.gov/30085539/))
- Goodwill A et al. Physiology, Coronary Circulation. StatPearls ([PubMed 29494020](https://pubmed.ncbi.nlm.nih.gov/29494020/))
- Satish M et al. Physiology, Vascular. StatPearls ([PubMed 31194409](https://pubmed.ncbi.nlm.nih.gov/31194409/))
- Haddad M et al. Physiology, Lung. StatPearls ([PubMed 31424761](https://pubmed.ncbi.nlm.nih.gov/31424761/))
- Powers KA et al. Physiology, Pulmonary Ventilation and Perfusion. StatPearls ([PubMed 30969729](https://pubmed.ncbi.nlm.nih.gov/30969729/))
- Dua A et al. Physiology, Alveolar Tension. StatPearls ([PubMed 30969647](https://pubmed.ncbi.nlm.nih.gov/30969647/))
- Ozdowski L et al. Physiology, Lymphatic System. StatPearls ([PubMed 32491765](https://pubmed.ncbi.nlm.nih.gov/32491765/))
- Margetis K et al. Physiology, Cerebral Spinal Fluid. StatPearls ([PubMed 30085549](https://pubmed.ncbi.nlm.nih.gov/30085549/))
- Margetis K et al. Neuroanatomy, Cerebrospinal Fluid. StatPearls ([PubMed 29262203](https://pubmed.ncbi.nlm.nih.gov/29262203/))
- Hundt M et al. Physiology, Bile Secretion. StatPearls ([PubMed 29262229](https://pubmed.ncbi.nlm.nih.gov/29262229/))
- Alhajj M et al. Physiology, Salivation. StatPearls ([PubMed 31194408](https://pubmed.ncbi.nlm.nih.gov/31194408/))
- Hsu M et al. Physiology, Stomach. StatPearls ([PubMed 30571046](https://pubmed.ncbi.nlm.nih.gov/30571046/))
- Kamel-ElSayed SA et al. Physiology, Pancreas. StatPearls ([PubMed 29083590](https://pubmed.ncbi.nlm.nih.gov/29083590/))
- Panara K et al. Physiology, Swallowing. StatPearls ([PubMed 31082115](https://pubmed.ncbi.nlm.nih.gov/31082115/))
- Patricia JJ et al. Physiology, Digestion. StatPearls ([PubMed 31334962](https://pubmed.ncbi.nlm.nih.gov/31334962/))
- Fish EM et al. Physiology, Small Bowel. StatPearls ([PubMed 30335296](https://pubmed.ncbi.nlm.nih.gov/30335296/))
- Patel KS et al. Physiology, Peristalsis. StatPearls ([PubMed 32310597](https://pubmed.ncbi.nlm.nih.gov/32310597/))
- Azzouz LL et al. Physiology, Large Intestine. StatPearls ([PubMed 29939634](https://pubmed.ncbi.nlm.nih.gov/29939634/))
- Ogobuiro I et al. Physiology, Renal. StatPearls ([PubMed 30855923](https://pubmed.ncbi.nlm.nih.gov/30855923/))
- Dalal R et al. Physiology, Renal Blood Flow and Filtration. StatPearls ([PubMed 29489242](https://pubmed.ncbi.nlm.nih.gov/29489242/))
- Kaufman DP et al. Physiology, Glomerular Filtration Rate. StatPearls ([PubMed 29763208](https://pubmed.ncbi.nlm.nih.gov/29763208/))
- Flores JL et al. Physiology, Urination. StatPearls ([PubMed 32965852](https://pubmed.ncbi.nlm.nih.gov/32965852/))
- Grider MH et al. Physiology, Action Potential. StatPearls ([PubMed 30844170](https://pubmed.ncbi.nlm.nih.gov/30844170/))
- Caire MJ et al. Physiology, Synapse. StatPearls ([PubMed 30252303](https://pubmed.ncbi.nlm.nih.gov/30252303/))
- Khalil B et al. Physiology, Neuromuscular Junction. StatPearls ([PubMed 29261907](https://pubmed.ncbi.nlm.nih.gov/29261907/))
- Pham S et al. Physiology, Skeletal Muscle Contraction. StatPearls ([PubMed 32644432](https://pubmed.ncbi.nlm.nih.gov/32644432/))
- Munakomi S et al. Neuroanatomy, Corticospinal Cord Tract. StatPearls ([PubMed 30571044](https://pubmed.ncbi.nlm.nih.gov/30571044/))
- Al-Chalabi M et al. Neuroanatomy, Posterior Column (Dorsal Column). StatPearls ([PubMed 29939665](https://pubmed.ncbi.nlm.nih.gov/29939665/))
- Rodriguez-Beato FY et al. Physiology, Deep Tendon Reflexes. StatPearls ([PubMed 32965909](https://pubmed.ncbi.nlm.nih.gov/32965909/))
- Sánchez López de Nava A et al. Physiology, Vision. StatPearls ([PubMed 30860728](https://pubmed.ncbi.nlm.nih.gov/30860728/))
- Motlagh M et al. Physiology, Accommodation. StatPearls ([PubMed 31194346](https://pubmed.ncbi.nlm.nih.gov/31194346/))
- Sánchez López de Nava A et al. Physiology, Ear. StatPearls ([PubMed 31082036](https://pubmed.ncbi.nlm.nih.gov/31082036/))
- Casale J et al. Physiology, Cochlear Function. StatPearls ([PubMed 30285378](https://pubmed.ncbi.nlm.nih.gov/30285378/))
- Casale J et al. Physiology, Vestibular System. StatPearls ([PubMed 30422573](https://pubmed.ncbi.nlm.nih.gov/30422573/))
- Sunderland DK et al. Physiology, Aqueous Humor Circulation. StatPearls ([PubMed 31985990](https://pubmed.ncbi.nlm.nih.gov/31985990/))
- D'Agostino HP et al. Physiology, Pleural Fluid. StatPearls ([PubMed 30020725](https://pubmed.ncbi.nlm.nih.gov/30020725/))
- Shaikh FH et al. Physiology, Taste. StatPearls ([PubMed 32491700](https://pubmed.ncbi.nlm.nih.gov/32491700/))
- Garg DR et al. Anatomy, Head and Neck, Tongue Taste Buds. StatPearls ([PubMed 30969518](https://pubmed.ncbi.nlm.nih.gov/30969518/))
- Dave HD et al. Anatomy, Skeletal Muscle. StatPearls ([PubMed 30725921](https://pubmed.ncbi.nlm.nih.gov/30725921/))
- Yousef H et al. Anatomy, Skin (Integument), Epidermis. StatPearls ([PubMed 29262154](https://pubmed.ncbi.nlm.nih.gov/29262154/))
- Agarwal S et al. Histology, Skin. StatPearls ([PubMed 30726010](https://pubmed.ncbi.nlm.nih.gov/30726010/))
- Osilla EV et al. Physiology, Temperature Regulation. StatPearls ([PubMed 29939615](https://pubmed.ncbi.nlm.nih.gov/29939615/))
- Seidman AJ et al. Synovial Fluid Analysis. StatPearls ([PubMed 30725799](https://pubmed.ncbi.nlm.nih.gov/30725799/))
- Brinkman JE et al. Physiology, Body Fluids. StatPearls ([PubMed 29494054](https://pubmed.ncbi.nlm.nih.gov/29494054/))
- Rehman I et al. Genetics, Mitosis. StatPearls ([PubMed 29494056](https://pubmed.ncbi.nlm.nih.gov/29494056/))
- Mercadante AA et al. Genetics, Cancer Cell Cycle Phases. StatPearls ([PubMed 33085305](https://pubmed.ncbi.nlm.nih.gov/33085305/))
- Gottlieb SF et al. Genetics, Meiosis. StatPearls ([PubMed 29494069](https://pubmed.ncbi.nlm.nih.gov/29494069/))
- Mercadante AA et al. Biochemistry, Replication and Transcription. StatPearls ([PubMed 30986011](https://pubmed.ncbi.nlm.nih.gov/30986011/))
- Hoerter JE et al. Biochemistry, Protein Synthesis. StatPearls ([PubMed 31424745](https://pubmed.ncbi.nlm.nih.gov/31424745/))
- Dunn J et al. Physiology, Adenosine Triphosphate. StatPearls ([PubMed 31985968](https://pubmed.ncbi.nlm.nih.gov/31985968/))
- Naifeh N et al. Biochemistry, Aerobic Glycolysis. StatPearls ([PubMed 29262043](https://pubmed.ncbi.nlm.nih.gov/29262043/))
- Alabduladhem TO et al. Physiology, Krebs Cycle. StatPearls ([PubMed 32310492](https://pubmed.ncbi.nlm.nih.gov/32310492/))
- Deshpande OA et al. Biochemistry, Oxidative Phosphorylation. StatPearls ([PubMed 31985985](https://pubmed.ncbi.nlm.nih.gov/31985985/))
- Patel PN et al. Exercise Physiology. StatPearls ([PubMed 29489294](https://pubmed.ncbi.nlm.nih.gov/29489294/))
- Rhodes CE et al. Physiology, Oxygen Transport. StatPearls ([PubMed 30855920](https://pubmed.ncbi.nlm.nih.gov/30855920/))
- Patel S et al. Physiology, Oxygen Transport And Carbon Dioxide Dissociation Curve. StatPearls ([PubMed 30969637](https://pubmed.ncbi.nlm.nih.gov/30969637/))
- Thiyagarajan DK et al. Physiology, Menstrual Cycle. StatPearls ([PubMed 29763196](https://pubmed.ncbi.nlm.nih.gov/29763196/))
- Holesh JE et al. Physiology, Ovulation. StatPearls ([PubMed 28723025](https://pubmed.ncbi.nlm.nih.gov/28723025/))
- Orlowski M et al. Physiology, Follicle Stimulating Hormone. StatPearls ([PubMed 30571063](https://pubmed.ncbi.nlm.nih.gov/30571063/))
- Cable JK et al. Physiology, Progesterone. StatPearls ([PubMed 32644386](https://pubmed.ncbi.nlm.nih.gov/32644386/))
- Oliver R et al. Embryology, Fertilization. StatPearls ([PubMed 31194343](https://pubmed.ncbi.nlm.nih.gov/31194343/))
- Khan YS et al. Embryology, Week 1. StatPearls ([PubMed 32119449](https://pubmed.ncbi.nlm.nih.gov/32119449/))
- Rehman B et al. Embryology, Week 2-3. StatPearls ([PubMed 31536285](https://pubmed.ncbi.nlm.nih.gov/31536285/))
- Gurung P et al. Physiology, Male Reproductive System. StatPearls ([PubMed 30860700](https://pubmed.ncbi.nlm.nih.gov/30860700/))
- Hantzidiamantis PJ et al. Physiology, Glucose. StatPearls ([PubMed 31424785](https://pubmed.ncbi.nlm.nih.gov/31424785/))
- Vargas E et al. Physiology, Glucose Transporter Type 4. StatPearls ([PubMed 30726007](https://pubmed.ncbi.nlm.nih.gov/30726007/))
- Venugopal SK et al. Physiology, Glucagon. StatPearls ([PubMed 30725767](https://pubmed.ncbi.nlm.nih.gov/30725767/))
- Kashou AH et al. Physiology, Sinoatrial Node. StatPearls ([PubMed 29083608](https://pubmed.ncbi.nlm.nih.gov/29083608/))
- Hegde S et al. Electrocardiogram: Fundamentals, Interpretation, and Rhythm Analysis. StatPearls ([PubMed 31747210](https://pubmed.ncbi.nlm.nih.gov/31747210/))
- Denault D et al. Physiology, Baroreceptors. StatPearls ([PubMed 30844199](https://pubmed.ncbi.nlm.nih.gov/30844199/))
- LeBouef T et al. Physiology, Autonomic Nervous System. StatPearls ([PubMed 30860751](https://pubmed.ncbi.nlm.nih.gov/30860751/))
- Sabir S et al. Physiology, Immune Response. StatPearls ([PubMed 30969623](https://pubmed.ncbi.nlm.nih.gov/30969623/))
- Aziz M et al. Physiology, Antibody. StatPearls ([PubMed 31536276](https://pubmed.ncbi.nlm.nih.gov/31536276/))
- LaPelusa A et al. Physiology, Hemostasis. StatPearls ([PubMed 31424847](https://pubmed.ncbi.nlm.nih.gov/31424847/))
- Denault D et al. Physiology, Platelet. StatPearls ([PubMed 29262002](https://pubmed.ncbi.nlm.nih.gov/29262002/))
- Chaudhry R et al. Physiology, Coagulation Pathways. StatPearls ([PubMed 29489185](https://pubmed.ncbi.nlm.nih.gov/29489185/))
- Sheen JR et al. Fracture Healing Overview. StatPearls ([PubMed 31869142](https://pubmed.ncbi.nlm.nih.gov/31869142/))
- Rowe P et al. Physiology, Bone Remodeling. StatPearls ([PubMed 29763038](https://pubmed.ncbi.nlm.nih.gov/29763038/))
- Kamel-ElSayed SA et al. Physiology, Bone. StatPearls ([PubMed 28722997](https://pubmed.ncbi.nlm.nih.gov/28722997/))
- Branigan B et al. Physiology, Olfactory. StatPearls ([PubMed 31194396](https://pubmed.ncbi.nlm.nih.gov/31194396/))
- Chen J et al. Physiology, Pain. StatPearls ([PubMed 30969611](https://pubmed.ncbi.nlm.nih.gov/30969611/))
- Armstrong SA et al. Physiology, Nociception. StatPearls ([PubMed 31855389](https://pubmed.ncbi.nlm.nih.gov/31855389/))
- Al-Chalabi M et al. Neuroanatomy, Spinothalamic Tract. StatPearls ([PubMed 29939601](https://pubmed.ncbi.nlm.nih.gov/29939601/))
- Chu B et al. Physiology, Stress Reaction. StatPearls ([PubMed 31082164](https://pubmed.ncbi.nlm.nih.gov/31082164/))
- Kaur J et al. Physiology, Cortisol. StatPearls ([PubMed 30855827](https://pubmed.ncbi.nlm.nih.gov/30855827/))
- Khalil B et al. Physiology, Catecholamines. StatPearls ([PubMed 29939538](https://pubmed.ncbi.nlm.nih.gov/29939538/))
- Shahid Z et al. Physiology, Hypothalamus. StatPearls ([PubMed 30571001](https://pubmed.ncbi.nlm.nih.gov/30571001/))
- Riya F et al. Atherosclerosis. StatPearls ([PubMed 29939576](https://pubmed.ncbi.nlm.nih.gov/29939576/))
- Venugopal SK et al. Biochemistry, Low Density Lipoprotein. StatPearls ([PubMed 29763186](https://pubmed.ncbi.nlm.nih.gov/29763186/))
- Waxenbaum JA et al. Anatomy, Back, Intervertebral Discs. StatPearls ([PubMed 29262063](https://pubmed.ncbi.nlm.nih.gov/29262063/))
- Al Qaraghli MI et al. Lumbar Disc Herniation. StatPearls ([PubMed 32809713](https://pubmed.ncbi.nlm.nih.gov/32809713/))
- Derderian C et al. Physiology, Withdrawal Response. StatPearls ([PubMed 31335012](https://pubmed.ncbi.nlm.nih.gov/31335012/))
- Ringer M et al. Orthostatic Hypotension. StatPearls ([PubMed 28846238](https://pubmed.ncbi.nlm.nih.gov/28846238/))
- Roberts MD et al. Mechanisms of mechanical overload-induced skeletal muscle hypertrophy. Physiological Reviews, 2023 ([PubMed 37382939](https://pubmed.ncbi.nlm.nih.gov/37382939/))
- Schmidt H et al. Review of the fluid flow within intervertebral discs. J Biomech, 2016 ([PubMed 27651134](https://pubmed.ncbi.nlm.nih.gov/27651134/))
- Zou T et al. Incidence of Spontaneous Resorption of Lumbar Disc Herniation: A Meta-analysis. Clin Spine Surg, 2024 ([PubMed 37559207](https://pubmed.ncbi.nlm.nih.gov/37559207/))
- Betts JG et al. Anatomy and Physiology 2e, chapitre 20.4, tableau 20.3. OpenStax, 2022 ([lire](https://openstax.org/books/anatomy-and-physiology-2e/pages/20-4-homeostatic-regulation-of-the-vascular-system))
