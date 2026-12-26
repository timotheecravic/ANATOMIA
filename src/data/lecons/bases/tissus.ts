/** Leçons « Les bases » : les quatre tissus et le système nerveux. Format décrit dans ../lire.ts. */
export default `
@quatre-tissus
I Un os, un muscle, un cerveau et la peau semblent n’avoir rien en commun. Pourtant, ils sont tous faits avec seulement quatre tissus.
# Qu’est-ce qu’un tissu ?
epithelium .16 .32 | Des cellules en équipe | Des cellules qui se ressemblent se regroupent pour faire le même travail. C’est un tissu.
= Tissu : ensemble de cellules spécialisées, avec la matière qui les entoure.
= Histologie : étude des tissus au microscope.
# Les quatre familles
.32 .5 | 1. L’épithélial couvre | Ses cellules sont collées les unes aux autres. Il recouvre la peau, tapisse les tubes et les poches, et forme les glandes.
conjonctif 0 .36 | 2. Le conjonctif relie | Ses cellules sont espacées, dans un gel plein de fibres. Il soutient, remplit et nourrit. L’os, la graisse et le sang en font partie.
trois-muscles 0 .34 | 3. Le musculaire se contracte | Ses cellules se raccourcissent. Il bouge les os, fait battre le cœur et pousse les aliments.
neurone 0 .36 | 4. Le nerveux communique | Ses cellules reçoivent et envoient des messages. Il forme le cerveau, la moelle épinière et les nerfs.
* s:squelette+articulations+snc+nerfs+coeur+respiratoire+digestif+urinaire+muscles@r+tendons@r ; tissus=1 ; 0 1.52 | Le corps entier, par tissu | D’un côté, les muscles sont en place ; de l’autre, on les a retirés. Rouge : musculaire. Jaune : conjonctif. Bleu : nerveux. Rose : épithélial.
> Couvrir, relier, bouger, communiquer : tout le corps est fait avec ces quatre métiers.
# Un organe les mélange tous
paroi-oesophage 0 .2 | Ouvrons l’œsophage | C’est le tube qui descend les aliments vers l’estomac. Regardez sa paroi, du dedans vers le dehors.
.2 .4 | L’épithélial, en surface | Il touche les aliments et protège le reste.
.4 .6 | Le conjonctif, dessous | Il porte les vaisseaux.
> L’épithélium n’en a pas : c’est lui qui le nourrit.
.6 .8 | Le musculaire, autour | Il se serre derrière la bouchée et la pousse.
.8 1 | Le nerveux, entre les muscles | De petits réseaux de nerfs règlent la vague. Un dernier tissu conjonctif attache le tube à ses voisins.
> Quatre tissus, un seul geste : avaler.
muscle 0 .42 | Et dans un muscle ? | On y trouve aussi les quatre : des fibres musculaires, des enveloppes conjonctives, un nerf, et des vaisseaux tapissés d’épithélium.
R L’épithélial couvre > Le conjonctif relie et nourrit > Le musculaire bouge > Le nerveux commande > Ensemble, ils forment un organe
Q Quel tissu a des cellules serrées les unes contre les autres et couvre les surfaces ? | L’épithélial | Le conjonctif | Le nerveux | Ses cellules se touchent : elles font barrière.
Q L’os et le sang appartiennent au tissu… | Conjonctif | Musculaire | Épithélial | Ce sont des cellules dispersées dans une matière : dure pour l’os, liquide pour le sang.
Q Combien de familles de tissus forment nos organes ? | Quatre | Deux | Douze | Épithélial, conjonctif, musculaire et nerveux.
@epithelium
I L’épithélium est le tissu des surfaces. Il couvre le dehors du corps et tapisse le dedans. Rien n’entre ni ne sort sans le traverser.
# À quoi le reconnaître
.16 .32 | Des cellules collées | Les cellules se touchent, presque sans espace. Des attaches solides les tiennent ensemble.
> Elles forment une barrière continue.
.32 .5 | Un dessus et un dessous | Le dessus regarde le vide : l’air, les aliments, l’urine. Le dessous repose sur une fine couche d’appui.
= Membrane basale : fine couche qui attache l’épithélium au tissu du dessous.
paroi-intestin .4 .6 | Pas de vaisseau dedans | Le sang passe dans le tissu conjonctif, juste en dessous. Oxygène et nutriments font le reste du chemin à travers la matière.
> Une éraflure très superficielle ne saigne donc pas.
# Deux grands métiers
epithelium 0 .16 | L’épithélium de revêtement | Il couvre et tapisse : la peau, la bouche, l’intestin, les bronches, les vaisseaux.
glandes .36 .66 | L’épithélium glandulaire | Il fabrique et libère un produit : sueur, salive, mucus, hormones.
= Glande : cellules épithéliales spécialisées dans la fabrication d’un produit.
# Lui donner un nom : d’abord la forme
epithelium 0 .16 | Des cellules plates | On dit pavimenteux, comme un pavage. Très fin, il laisse passer les gaz, comme dans les alvéoles des poumons.
.16 .32 | Des cellules en cube | On dit cubique. Dans les tubes du rein et dans les glandes, il fabrique et trie.
.32 .5 | Des cellules hautes | On dit cylindrique, ou prismatique. Dans l’intestin, il absorbe les nutriments.
# Puis le nombre de couches
.5 .68 | Une seule ou plusieurs | Une seule couche : simple. Plusieurs couches : stratifié. La peau est stratifiée, car elle s’use sans arrêt.
> Simple pour laisser passer, stratifié pour protéger.
+ On nomme un épithélium stratifié d’après la forme de ses cellules du dessus.
# Deux cas à part
.68 .84 | Le faux stratifié | Dans la trachée, les noyaux sont à des hauteurs différentes, mais chaque cellule touche le bas. Il n’y a donc qu’une couche.
= Pseudostratifié : qui semble avoir plusieurs couches, mais n’en a qu’une.
.84 1 | Celui qui s’étire | Dans la vessie, les cellules bombées s’aplatissent quand l’urine arrive.
> La poche se remplit sans fuir.
= Épithélium de transition : épithélium extensible des voies urinaires. On dit aussi urothélium.
R Les cellules sont collées > Elles forment une barrière > Fine, elle laisse passer > Épaisse, elle protège > La forme de la cellule dit son travail
Q Un épithélium à plusieurs couches s’appelle… | Stratifié | Simple | Cubique | Simple veut dire une seule couche. La peau est stratifiée.
Q Pourquoi l’épithélium des alvéoles est-il si plat ? | Pour laisser passer les gaz | Pour résister aux frottements | Pour fabriquer du mucus | Plus la barrière est fine, plus l’oxygène passe vite.
Q Comment l’épithélium est-il nourri ? | Par les vaisseaux du tissu du dessous | Par ses propres vaisseaux | Par l’air | Il n’a pas de vaisseau : tout vient du tissu conjonctif.
@glandes
I La sueur, la salive, le mucus et les hormones sortent tous de la même sorte de tissu : l’épithélium glandulaire.
# Comment naît une glande
0 .36 | La surface s’enfonce | Avant la naissance, des cellules de surface s’enfoncent dans le tissu du dessous et se mettent à fabriquer un produit.
= Sécrétion : produit fabriqué puis libéré par une cellule.
> Deux chemins s’ouvrent alors : garder un canal, ou le perdre.
# Avec un canal
.36 .66 | La glande exocrine | Son canal mène vers l’extérieur du corps, ou dans un tube comme la bouche ou l’intestin.
= Exocrine : qui verse son produit à une surface, par un canal.
* parotid-gland submandibular-gland sublingual-gland ; digestif=1 squelette=.35 ; .9 1.5 | Les glandes salivaires | Trois paires de grandes glandes versent la salive dans la bouche.
epithelium .32 .5 | La plus petite glande | Une seule cellule suffit : la cellule caliciforme, en forme de coupe, fabrique du mucus.
= Cellule caliciforme : cellule isolée qui fabrique du mucus. On l’appelle aussi cellule à gobelet.
# Sans canal
glandes .66 1 | La glande endocrine | Elle verse ses hormones directement dans le sang.
> Le message voyage donc dans tout le corps, et agit loin de la glande.
= Endocrine : qui verse son produit dans le sang, sans canal.
* thyroid-gland suprarenal-gland adenohypophysis ; endocrinien=1 squelette=.14 peau=.07 ; .2 1.5 | Trois exemples | La thyroïde règle le rythme du corps, les surrénales aident à réagir au stress, l’hypophyse commande plusieurs autres glandes.
# Les deux à la fois
* pancreas duodenum ; digestif=1 squelette=.12 ; .2 1.5 | Le pancréas | Il verse un suc digestif dans l’intestin par un canal. Il verse aussi l’insuline dans le sang.
> C’est une glande mixte : exocrine et endocrine.
R Un épithélium s’enfonce > Il fabrique un produit > Avec un canal, le produit va à la surface > Sans canal, il passe dans le sang > Il agit tout près ou très loin
Q Une glande qui garde son canal est… | Exocrine | Endocrine | Nerveuse | Comme les glandes de la sueur ou de la salive.
Q Où une glande endocrine verse-t-elle ses hormones ? | Dans le sang | Sur la peau | Dans l’intestin | Le sang les emporte partout dans le corps.
Q Pourquoi dit-on que le pancréas est mixte ? | Il a les deux sortes de sécrétion | Il est fait de muscle | Il change de place | Un suc par un canal, et de l’insuline dans le sang.
@trois-muscles
I Le tissu musculaire sait faire une chose : se raccourcir. Il existe en trois modèles, selon qu’il bouge un os, le cœur ou un organe creux.
# Un même métier
contraction .3 .68 | Se raccourcir | Dans la cellule, des filaments glissent les uns entre les autres. La cellule se raccourcit et tire.
= Contraction : raccourcissement ou mise en tension d’une cellule musculaire.
capillaires 0 .5 | Beaucoup de sang | Se contracter coûte de l’énergie. Le muscle est donc très riche en vaisseaux, au contraire de l’épithélium.
# 1. Le muscle squelettique
trois-muscles .1 .34 | De longues fibres rayées | Chaque cellule est un long fil, avec beaucoup de noyaux sur les bords. Ses rayures viennent de l’alignement des filaments.
= Fibre musculaire : cellule du muscle squelettique, très longue.
= Strié : qui présente des rayures au microscope.
* s:muscles ; muscles=1 squelette=1 ; .35 1.5 | On le commande | Il est attaché aux os et obéit à la volonté. Il bouge le corps et maintient la posture.
temperature .68 .84 c | Il chauffe aussi | Un muscle qui travaille produit de la chaleur. Quand on a froid, il tremble : c’est le frisson.
# 2. Le muscle du cœur
trois-muscles .34 .58 | Des cellules en réseau | Elles sont rayées, courtes et ramifiées. Des jonctions les soudent bout à bout.
= Disque intercalaire : jonction qui attache deux cellules du cœur et laisse passer le signal.
> Le signal passe de l’une à l’autre : toutes se contractent ensemble.
paroi-coeur .6 .8 | Il bat tout seul | Il forme le myocarde, la partie épaisse de la paroi du cœur. On ne le commande pas.
= Myocarde : muscle du cœur.
# 3. Le muscle lisse
trois-muscles .58 .8 | Des cellules en fuseau | Petites, pointues aux deux bouts, un seul noyau, aucune rayure. Elles sont serrées les unes contre les autres.
paroi-intestin .6 .8 | Dans les organes creux | Il entoure l’intestin, la vessie, les bronches et les vaisseaux. Il travaille lentement, sans que l’on y pense.
> Il peut rester serré longtemps en dépensant peu.
# Les trois côte à côte
trois-muscles .8 1 | Comparer | Squelettique : rapide et volontaire. Cardiaque : régulier et automatique. Lisse : lent et automatique.
R Des filaments glissent > La cellule se raccourcit > Attachée à un os, elle le bouge > Dans le cœur, elle pousse le sang > Autour d’un tube, elle le serre
Q Quel muscle obéit à la volonté ? | Le squelettique | Le lisse | Celui du cœur | Les deux autres travaillent sans que l’on y pense.
Q Quel muscle n’a pas de rayures ? | Le lisse | Le squelettique | Celui du cœur | Ses filaments ne sont pas alignés, d’où son nom.
Q Pourquoi les cellules du cœur battent-elles ensemble ? | Le signal passe de l’une à l’autre | On y pense | Elles n’ont qu’un seul noyau pour toutes | Les disques intercalaires relient les cellules et laissent passer le signal.
@tissu-nerveux
I Le tissu nerveux reçoit des informations et envoie des ordres. Son ouvrière principale est une cellule très particulière : le neurone.
# Un neurone, de bout en bout
neurone 0 .16 | Une cellule à fils | Un corps avec un noyau, des branches d’un côté et un long fil de l’autre.
= Neurone : cellule nerveuse, spécialisée dans la transmission de messages.
.16 .36 | Les branches reçoivent | Les dendrites captent les messages des autres cellules et les mènent au corps du neurone.
= Dendrite : branche courte du neurone, qui reçoit les messages.
.36 .7 | Le fil conduit | Si le message est assez fort, un signal électrique part dans l’axone. Les plus longs mesurent près d’un mètre.
= Axone : long prolongement du neurone, qui emporte le signal.
.7 1 | Le bout transmet | L’axone se termine par de petits boutons, tout près de la cellule suivante.
= Bouton synaptique : extrémité de l’axone, d’où part le message chimique.
# D’une cellule à l’autre
synapse 0 .72 | Un saut chimique | Les deux cellules ne se touchent pas. Le bouton libère des molécules, qui traversent un espace minuscule et relancent le signal.
= Synapse : zone de contact entre un neurone et une autre cellule.
> Le signal est électrique dans le neurone, puis chimique entre deux neurones.
# Aller plus vite
myeline .44 1 | Une gaine isolante | De la myéline entoure beaucoup d’axones, avec de petits trous réguliers. Le signal saute d’un trou au suivant.
= Myéline : gaine riche en graisses, qui isole l’axone.
= Nœud de Ranvier : petit espace sans myéline entre deux morceaux de gaine.
> Le message arrive beaucoup plus vite.
# Une forme pour chaque travail
formes-neurones 0 .4 | Trois silhouettes | Plusieurs branches et un axone : multipolaire. Deux prolongements : bipolaire. Un seul, qui se divise en deux : pseudo-unipolaire.
.4 1 | Trois métiers | Le multipolaire commande les muscles. Le pseudo-unipolaire apporte le toucher et la douleur : son corps loge dans un ganglion. Le bipolaire sert à la vue et à l’odorat.
= Ganglion nerveux : petit amas de corps de neurones, hors du cerveau et de la moelle.
> Un neurone sensitif apporte une information, un neurone moteur porte un ordre.
+ Le cerveau humain compte en moyenne 86 milliards de neurones, et à peu près autant d’autres cellules.
R Les dendrites reçoivent > Le corps du neurone réunit les messages > L’axone conduit le signal > Le bouton libère un messager > La cellule suivante répond
Q Quelle partie du neurone reçoit les messages ? | Les dendrites | L’axone | La myéline | L’axone, lui, emporte le signal vers la suite.
Q À quoi sert la myéline ? | À accélérer le signal | À nourrir le sang | À fabriquer les os | Le signal saute d’un nœud de Ranvier à l’autre.
Q Comment le message passe-t-il d’un neurone au suivant ? | Par des molécules | Par un fil continu | Par le sang | À la synapse, le signal électrique devient chimique.
@glie
I Les neurones ne travaillent jamais seuls. Autour d’eux, d’autres cellules les nourrissent, les isolent et les défendent : les cellules gliales.
# Une équipe de soutien
0 .18 | Autour des neurones | Elles ne transmettent pas les messages rapides, mais sans elles, les neurones ne pourraient pas vivre.
= Cellule gliale : cellule du tissu nerveux qui soutient et protège les neurones.
> Dans le cerveau, elles tiennent le rôle que le tissu conjonctif joue ailleurs.
# Dans le cerveau et la moelle
.18 .36 | L’astrocyte nourrit | En forme d’étoile, il touche d’un côté les vaisseaux, de l’autre les neurones. Il garde autour d’eux un milieu stable.
= Astrocyte : cellule gliale en étoile, entre les vaisseaux et les neurones.
.36 .54 | L’oligodendrocyte isole | Il enroule de la myéline autour de plusieurs axones à la fois.
= Oligodendrocyte : cellule qui fabrique la myéline du cerveau et de la moelle.
> Les signaux accélèrent.
.54 .72 | La microglie défend | Ces petites cellules patrouillent. Elles avalent les déchets et les microbes.
= Microglie : cellules de défense du cerveau et de la moelle.
.72 .86 | L’épendyme tapisse | Des cellules à cils bordent les cavités du cerveau et font circuler le liquide.
= Épendyme : couche de cellules qui borde les cavités du cerveau et de la moelle.
# Dans les nerfs
myeline 0 .44 | La cellule de Schwann | Dans les nerfs, c’est elle qui fait la myéline. Elle s’enroule autour d’un seul morceau d’axone.
= Cellule de Schwann : cellule qui fabrique la myéline des nerfs.
> Une seule cellule ne suffit pas : il en faut toute une file le long de l’axone.
+ On regroupe les astrocytes, les oligodendrocytes, l’épendyme et les cellules de Schwann sous le nom de macroglie.
# Quand la gaine s’abîme
sclerose-en-plaques 0 1 m | Un exemple | Dans la sclérose en plaques, la défense du corps attaque la myéline du cerveau et de la moelle.
> Le signal ralentit ou se perd.
R L’astrocyte nourrit > L’oligodendrocyte et la cellule de Schwann isolent > La microglie défend > L’épendyme fait circuler le liquide > Le neurone peut transmettre
Q Quelle cellule fabrique la myéline dans les nerfs ? | La cellule de Schwann | L’astrocyte | La microglie | Dans le cerveau et la moelle, c’est l’oligodendrocyte.
Q Que fait la microglie ? | Elle défend le tissu nerveux | Elle commande les muscles | Elle fabrique des hormones | Elle avale les microbes et les débris.
Q Que relie l’astrocyte ? | Les vaisseaux et les neurones | Les muscles et les os | Deux os | Il participe à l’équilibre du milieu autour des neurones.
@systeme-nerveux
I Le système nerveux a deux parties : un centre qui décide, et des câbles qui relient ce centre à tout le corps.
# Le centre
* g:encephale white-matter-of-spinal-cord ; snc=1 squelette=.12 peau=.06 ; .5 1.5 | Le système nerveux central | L’encéphale, dans le crâne, et la moelle épinière, dans la colonne. Il reçoit, compare et décide.
= Système nerveux central : encéphale et moelle épinière. On écrit SNC.
= Encéphale : cerveau, cervelet et tronc cérébral.
lcs .2 .85 | Bien protégé | Des os, des enveloppes et un liquide entourent le centre et amortissent les chocs.
= Méninges : trois enveloppes qui entourent l’encéphale et la moelle.
# Les câbles
* s:nerfs ; nerfs=1 snc=.3 squelette=.1 peau=.06 ; .35 1.5 | Le système nerveux périphérique | Les nerfs et les ganglions. Douze paires de nerfs partent de l’encéphale, trente et une paires partent de la moelle.
= Système nerveux périphérique : nerfs et ganglions. On écrit SNP.
nerf-coupe 0 1 | Dans un nerf | Des centaines ou des milliers d’axones, emballés ensemble comme les fils d’un câble.
# Deux sens de circulation
voie-sensitive 0 .55 | Du corps vers le centre | Un doigt touche un objet. L’information remonte le nerf jusqu’à la moelle, puis au cerveau.
= Voie sensitive : chemin des informations, du corps vers le centre. On dit aussi afférente.
commande-motrice .43 1 | Du centre vers le corps | L’ordre descend la moelle, prend le nerf et fait contracter le muscle.
= Voie motrice : chemin des ordres, du centre vers les muscles. On dit aussi efférente.
> Un même nerf contient souvent les deux sens, chacun sur ses propres fibres.
# Volontaire ou automatique
commande-motrice 0 .33 | Ce que l’on décide | Bouger un bras, parler, marcher : la partie volontaire commande les muscles du squelette.
* ganglia-of-sympathetic-trunk vagus-nerve-x ; nerfs=1 squelette=.14 peau=.06 ; .5 1.5 | Ce qui se fait tout seul | Le cœur, l’intestin et les vaisseaux sont réglés sans que l’on y pense.
= Système nerveux végétatif : partie automatique du système nerveux. On dit aussi autonome.
+ Il a deux grands réglages : le sympathique prépare à l’action, le parasympathique favorise le repos et la digestion. L’intestin a aussi son propre réseau de neurones.
stress .14 .48 | Un exemple : la peur | Le cœur accélère et les pupilles s’ouvrent avant même d’avoir réfléchi.
# Le chemin le plus court
reflexe .2 1 | Le réflexe | Le médecin tape sous le genou. Le message va seulement jusqu’à la moelle, et l’ordre revient aussitôt.
> La jambe bouge avant que le cerveau ne le sache.
R Un capteur sent > Le nerf sensitif apporte l’information > Le centre compare et décide > Le nerf moteur porte l’ordre > Le muscle répond
Q De quoi est fait le système nerveux central ? | De l’encéphale et de la moelle épinière | Des nerfs | Du cerveau seulement | Les nerfs et les ganglions forment le système périphérique.
Q Une fibre sensitive porte le message… | Du corps vers le centre | Du centre vers le muscle | Du cœur vers les poumons | Les ordres, eux, suivent les fibres motrices.
Q Qui règle le rythme du cœur sans que l’on y pense ? | Le système végétatif | Le système volontaire | Le squelette | On l’appelle aussi système nerveux autonome.
@conjonctif
I Le tissu conjonctif est partout : sous la peau, autour des muscles, dans les os. Il relie, soutient et nourrit les autres tissus.
# Sa recette
0 .18 | Trois ingrédients | Des cellules espacées, des fibres et un gel. L’inverse de l’épithélium, où les cellules se touchent.
= Substance fondamentale : gel riche en eau qui remplit l’espace entre les cellules et les fibres.
= Matrice extracellulaire : tout ce qui entoure les cellules, c’est-à-dire les fibres et le gel.
.18 .36 | Les fibres | Le collagène est solide comme une corde. L’élastine s’étire comme un élastique. Les fibres réticulaires forment un filet très fin.
= Collagène : protéine en forme de corde, très résistante quand on tire dessus.
# Ses habitants
.36 .5 | Ceux qui restent | Le fibroblaste fabrique les fibres et le gel. L’adipocyte garde la graisse.
= Fibroblaste : cellule qui fabrique et entretient le tissu conjonctif.
.5 .72 | Ceux qui voyagent | Les macrophages avalent les microbes, les mastocytes donnent l’alerte, les globules blancs arrivent en renfort.
= Macrophage : cellule qui avale les microbes et les débris.
> Le tissu conjonctif est aussi un champ de bataille contre les microbes.
# Ses cinq rôles
.84 1 | Soutenir | Il donne leur forme aux organes. On tire : l’élastine cède un peu, le collagène retient.
> Le tissu résiste, puis reprend sa place.
conjonctifs .28 .42 | Relier | Un tendon attache le muscle à l’os. Un ligament attache deux os.
.14 .28 | Remplir | Le tissu lâche occupe les espaces entre les organes et les laisse bouger.
conjonctif .72 .84 | Nourrir | L’oxygène et les nutriments quittent les vaisseaux et traversent le gel jusqu’aux cellules voisines.
> C’est ainsi que vit l’épithélium, qui n’a pas de vaisseau.
immunite .16 .72 | Défendre | Une écharde perce la peau : c’est dans le tissu conjonctif que la défense s’organise.
# Une seule exception
glie 0 .18 | Dans le cerveau et la moelle | Il y a très peu de tissu conjonctif : seulement les méninges et le tour des vaisseaux. Les cellules gliales prennent le relais.
R Le fibroblaste fabrique les fibres et le gel > Les fibres soutiennent > Le gel laisse passer les nutriments > Les cellules mobiles défendent > Les organes tiennent et vivent
Q Qu’est-ce qui distingue le conjonctif de l’épithélium ? | Ses cellules sont espacées | Ses cellules se touchent | Il n’a pas de fibres | Entre ses cellules, il y a beaucoup de matière : fibres et gel.
Q Quelle fibre résiste le mieux quand on tire ? | Le collagène | L’élastine | La fibre nerveuse | L’élastine s’étire et revient, le collagène retient.
Q Quelle cellule fabrique les fibres ? | Le fibroblaste | Le macrophage | L’adipocyte | Le macrophage défend, l’adipocyte garde la graisse.
@conjonctifs
I La graisse, un tendon, l’os et même le sang sont des cousins. Ils ont la même recette : des cellules dans une matière. Seule la matière change.
# Le conjonctif ordinaire
0 .14 | Une grande famille | Regardez ce qui sépare les cellules : c’est là que tout se joue.
= Matrice : matière qui entoure les cellules. Molle, élastique, dure ou liquide, elle donne ses qualités au tissu.
.14 .28 | Lâche | Peu de fibres, beaucoup de gel. Il emballe les organes, sous la peau et autour des vaisseaux.
.28 .42 | Dense | Beaucoup de collagène, bien rangé. Il forme les tendons et les ligaments.
> Fibres dans un seul sens, donc très forte résistance dans ce sens.
* calcaneal-tendon patellar-ligament ; tendons=1 squelette=.5 muscles=.1 ; 2.6 1.5 | Un exemple | Le tendon d’Achille transmet la force du mollet au talon.
# La graisse
.42 .56 | Le tissu adipeux | Chaque cellule est gonflée par une goutte de graisse. C’est une réserve d’énergie, un isolant et un coussin.
= Adipocyte : cellule qui met la graisse en réserve.
# Ceux qui portent
.56 .7 | Le cartilage | Une matière ferme et souple. Il n’a ni vaisseau ni nerf.
> Il se répare donc très mal.
= Chondrocyte : cellule du cartilage.
+ Trois sortes : hyalin (articulations, trachée), élastique (pavillon de l’oreille), fibreux (disques entre les vertèbres).
.7 .85 | L’os | Une matière durcie par des minéraux, dont le calcium. Le collagène lui évite de casser comme du verre.
= Ostéocyte : cellule de l’os, enfermée dans sa matière dure.
# Celui qui coule
.85 1 | Le sang | Ici, la matière est un liquide : le plasma. Il transporte globules rouges, globules blancs et plaquettes.
= Plasma : partie liquide du sang. Elle représente un peu plus de la moitié de son volume.
> Relier les organes entre eux : c’est bien un travail de tissu conjonctif.
R Des cellules vivent dans une matrice > Molle, elle remplit > Serrée, elle attache > Durcie, elle porte > Liquide, elle transporte
Q Quel tissu conjonctif a une matrice liquide ? | Le sang | L’os | Le cartilage | Le plasma joue le rôle de matrice.
Q Pourquoi le cartilage guérit-il mal ? | Il n’a pas de vaisseaux | Il est trop mou | Il est trop loin du cœur | Sans vaisseau, les réparateurs et les nutriments arrivent difficilement.
Q De quoi est surtout fait un tendon ? | De collagène bien rangé | De graisse | De cellules serrées | Des fibres alignées résistent très bien quand le muscle tire.
`
