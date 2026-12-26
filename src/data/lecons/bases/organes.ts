/** Leçons « Les bases » : de quoi chaque partie du corps est faite. Format décrit dans ../lire.ts. */
export default `
@fait-muscle
I Un muscle ressemble à une corde faite de cordes plus petites. Ouvrons-le, du plus gros au plus fin.
# Du muscle à la fibre
muscle 0 .2 | Le muscle entier | Une enveloppe solide l’entoure et le sépare de ses voisins.
= Épimysium : enveloppe de tissu conjonctif autour du muscle entier.
.2 .42 @-.02,0,0,.92 | Des paquets | Dedans, les fibres sont rangées en faisceaux. Chaque faisceau a aussi son enveloppe.
= Faisceau : paquet de fibres musculaires.
= Périmysium : enveloppe de tissu conjonctif autour d’un faisceau.
.42 .62 @.12,0,.02,.62,1.15 | Des fibres | Chaque fibre est une seule cellule, très longue, avec beaucoup de noyaux.
+ Une dernière enveloppe très fine, l’endomysium, entoure chaque fibre et porte les capillaires.
.62 .8 @.22,.012,.02,.42,1.2 | Des filaments | La fibre est remplie de fils, les myofibrilles, qui font le vrai travail.
= Myofibrille : fil contractile à l’intérieur de la fibre musculaire.
contraction .3 .68 | Le raccourcissement | Des milliers de petits moteurs, mis bout à bout, se raccourcissent en même temps.
= Sarcomère : plus petite unité qui se contracte. Il est limité par deux stries.
> Le muscle entier tire.
# Les quatre tissus sont là
trois-muscles .1 .34 | Musculaire : pour tirer | Les fibres font presque tout le volume du muscle.
conjonctifs .28 .42 | Conjonctif : pour transmettre | Les enveloppes se rejoignent au bout du muscle et forment le tendon, accroché à l’os.
> La force de chaque fibre arrive donc jusqu’à l’os.
commande-motrice .57 1 | Nerveux : pour commander | Un nerf entre dans le muscle et se divise pour toucher chaque fibre. D’autres fibres nerveuses renseignent sur l’étirement.
capillaires 0 .5 | Épithélial : pour échanger | La paroi des capillaires est un épithélium très fin. L’oxygène la traverse pour rejoindre les fibres.
R Le nerf donne l’ordre > Les sarcomères se raccourcissent > La fibre tire > Les enveloppes transmettent > Le tendon tire l’os
Q Une fibre musculaire, c’est… | Une cellule | Un nerf | Un os | Une seule cellule, très longue, avec beaucoup de noyaux.
Q Qu’est-ce qui transmet la force du muscle à l’os ? | Le tendon | Le nerf | La graisse | Les enveloppes du muscle se prolongent en un tendon.
Q Dans quel ordre, du plus gros au plus fin ? | Muscle, faisceau, fibre | Fibre, muscle, faisceau | Faisceau, fibre, muscle | Un muscle contient des faisceaux, un faisceau contient des fibres.
@fait-os
I Un os n’est ni sec ni plein. C’est un organe vivant, solide au-dehors, léger au-dedans. Ouvrons un os long.
# Trois parties
os-long 0 .14 | Deux bouts et un tube | Les bouts s’appellent épiphyses, le tube s’appelle diaphyse. Entre les deux, une zone plus large : la métaphyse.
= Épiphyse : extrémité d’un os long.
= Diaphyse : partie centrale, en forme de tube.
= Métaphyse : zone entre l’épiphyse et la diaphyse.
# Solide et léger
.14 .3 | Au bout : l’os spongieux | Un réseau de petites poutres, plein de trous. Il est léger et répartit les chocs. Ses trous abritent la moelle rouge.
= Os spongieux : os fait de fines travées. On dit aussi trabéculaire.
= Moelle rouge : tissu qui fabrique les cellules du sang.
.3 .44 | Au milieu : l’os compact | Un mur épais et dense, autour d’un canal. Chez l’adulte, ce canal contient surtout de la moelle jaune, faite de graisse.
= Canal médullaire : canal au centre de la diaphyse.
> Un tube creux résiste presque autant qu’une barre pleine, en étant bien plus léger.
# Des enveloppes et du sang
.44 .58 | Le périoste et l’endoste | Le périoste couvre l’os au-dehors, sauf sur le cartilage. L’endoste tapisse l’intérieur. Tous deux portent des cellules qui réparent l’os.
= Périoste : enveloppe de l’os, riche en vaisseaux et en nerfs.
> C’est surtout le périoste qui fait mal quand on se cogne le tibia.
.58 .7 | L’artère nourricière | Elle traverse le mur de l’os et se partage dans la moelle.
# Le bout qui glisse, le bout qui grandit
.14 .3 | Le cartilage articulaire | Une couche lisse couvre chaque extrémité. Elle laisse les os glisser l’un sur l’autre.
.7 1 | Grandir | Chez l’enfant, une bande de cartilage fabrique de l’os et allonge le membre. À la fin de la croissance, elle devient une simple ligne.
= Ligne épiphysaire : trace laissée par le cartilage de croissance.
> Après cela, l’os ne s’allonge plus. Il continue pourtant à se renouveler.
R L’os compact porte > L’os spongieux allège et amortit > La moelle rouge fabrique le sang > Le périoste nourrit et répare > Le cartilage laisse glisser
Q Comment s’appelle le tube d’un os long ? | La diaphyse | L’épiphyse | Le périoste | Les épiphyses sont les deux bouts.
Q Où trouve-t-on la moelle rouge ? | Dans l’os spongieux | Dans le périoste | Dans le cartilage | Elle remplit les trous de l’os spongieux et fabrique le sang.
Q Qu’est-ce qui permet à un enfant de grandir ? | Une bande de cartilage près des bouts des os | La moelle jaune | Le périoste seul | Ce cartilage de croissance fabrique de l’os, puis disparaît.
@fait-os-micro
I À l’œil nu, l’os compact paraît plein. Au microscope, c’est une ville : des colonnes, des canaux et des habitants.
# Des colonnes
osteon 0 .2 | Un bloc d’os compact | Il est fait de colonnes serrées, posées dans le sens de la longueur.
= Ostéon : petite colonne d’os, faite de cercles emboîtés. On dit aussi système de Havers.
.2 .4 | Une colonne | Des couches en cercles, les lamelles, entourent un canal. Une artère, une veine et un nerf y passent.
= Lamelle : fine couche d’os.
= Canal de Havers : canal au centre de l’ostéon.
> Les fibres changent de sens d’une lamelle à l’autre : l’os résiste alors dans plusieurs directions.
.4 .6 | Des rues de travers | Les canaux de Volkmann relient les colonnes entre elles, et les relient au périoste et à la moelle.
= Canal de Volkmann : canal transversal entre deux ostéons.
# Des habitants
.6 .84 | Les ostéocytes | Enfermés entre les lamelles, ils surveillent l’os. De très fins canaux les relient et leur apportent de quoi vivre.
= Ostéocyte : cellule de l’os adulte.
os-vivant .12 .42 | Ceux qui creusent | Les ostéoclastes retirent l’os ancien ou abîmé.
= Ostéoclaste : cellule qui détruit l’os ancien.
.54 .86 | Ceux qui construisent | Les ostéoblastes déposent de l’os neuf à la place.
= Ostéoblaste : cellule qui fabrique l’os.
> L’os se renouvelle toute la vie et se renforce là où il travaille.
# Des attaches
osteon .84 1 | Les fibres de Sharpey | Ces fibres de collagène plongent dans l’os. Elles y ancrent le périoste, et aident à fixer les tendons et les ligaments.
> Même un muscle puissant ne décolle pas l’enveloppe de l’os.
# De quoi est faite cette matière ?
conjonctifs .7 .85 | Dur et souple à la fois | Des minéraux, riches en calcium, rendent l’os dur. Le collagène le rend un peu souple.
> Sans minéraux il plierait, sans collagène il casserait.
+ L’os contient environ 60 % de minéraux, 30 % de matière organique et 10 % d’eau.
R Le sang arrive par les canaux > Il nourrit les ostéocytes > Les ostéoclastes creusent > Les ostéoblastes reconstruisent > L’os reste solide
Q Que trouve-t-on au centre d’un ostéon ? | Un canal avec des vaisseaux et un nerf | De la graisse | Un muscle | C’est le canal de Havers.
Q Quelle cellule construit l’os ? | L’ostéoblaste | L’ostéoclaste | Le globule rouge | L’ostéoclaste creuse, l’ostéoblaste bâtit.
Q À quoi sert le collagène dans l’os ? | À éviter qu’il casse net | À le rendre dur | À fabriquer le sang | Les minéraux donnent la dureté, le collagène un peu de souplesse.
@fait-peau
I La peau paraît simple. C’est pourtant un organe complet, fait de trois couches, avec des glandes, des nerfs et des vaisseaux.
# Trois couches
* s:peau ; peau=1 ; .3 1.5 | L’organe que l’on voit | Elle couvre tout le corps. Selon l’endroit, elle est très fine, comme sur la paupière, ou épaisse, comme sous le pied.
peau 0 .26 @-.03,.08,.03,.7 | L’épiderme, en surface | Un épithélium à plusieurs couches. Les cellules naissent en bas, montent, durcissent, puis tombent.
= Épiderme : couche superficielle de la peau, sans vaisseau.
= Kératine : protéine dure qui remplit les cellules de surface.
> La surface s’use sans jamais disparaître.
conjonctif 0 .36 | Le derme, au milieu | Un tissu conjonctif riche en collagène et en élastine. Il rend la peau solide et souple.
= Derme : couche profonde de la peau, avec les vaisseaux, les nerfs, les glandes et les poils.
conjonctifs .42 .56 | L’hypoderme, dessous | Un tissu plein de graisse. Il isole du froid et amortit les chocs.
= Hypoderme : couche de graisse sous la peau.
# Ce qu’elle sait faire
peau .26 .52 @.02,.06,.04,.74 | Refroidir | Quand il fait chaud, les vaisseaux du derme s’élargissent et les glandes versent la sueur.
> En séchant, la sueur emporte la chaleur.
.52 .76 @.02,.06,.04,.74 | Garder la chaleur | Quand il fait froid, les vaisseaux se serrent. Le sang reste au chaud, au centre du corps.
.76 1 @.1,.02,.04,.7 | Sentir | Des capteurs répondent au toucher, à la pression, au chaud, au froid et à la douleur.
immunite 0 .36 | Protéger | L’épiderme arrête les microbes et retient l’eau. S’il est percé, le derme donne l’alerte.
# Les quatre tissus sont là
peau 0 1 | Faites le compte | Épithélial : l’épiderme et les glandes. Conjonctif : le derme et la graisse. Nerveux : les capteurs. Musculaire : les petits muscles des poils et des vaisseaux.
+ L’épiderme contient aussi des mélanocytes, qui fabriquent le pigment, et des cellules de défense.
R L’épiderme fait barrière > Le derme soutient et nourrit > La graisse isole > Les glandes refroidissent > Les capteurs préviennent
Q Quelle couche de la peau n’a pas de vaisseau ? | L’épiderme | Le derme | L’hypoderme | C’est un épithélium : il est nourri par le derme.
Q Où se trouvent les racines des poils et les glandes ? | Surtout dans le derme | À la surface | Dans l’os | Elles partent de la surface mais plongent dans le derme, parfois plus bas.
Q Que fait la peau quand il fait froid ? | Elle serre ses vaisseaux | Elle élargit ses vaisseaux | Elle verse de la sueur | Moins de sang en surface, donc moins de chaleur perdue.
@fait-digestif
I L’œsophage, l’estomac et l’intestin sont trois parties d’un même tube. Leur paroi suit le même plan, adapté à chaque métier.
# Un plan commun
* oesophagus stomach g:intestin-grele ; digestif=1 squelette=.12 peau=.06 ; .3 1.5 | Un seul long tube | De la bouche à l’anus, les aliments ne quittent jamais ce tube. Seuls les nutriments en sortent.
paroi-oesophage 0 .2 | Quatre couches | Du dedans vers le dehors : une surface, un soutien, un muscle, une enveloppe.
= Muqueuse : couche la plus interne, faite d’un épithélium et d’un peu de tissu conjonctif.
= Sous-muqueuse : tissu conjonctif sous la muqueuse, avec les gros vaisseaux.
= Musculeuse : couches de muscle de la paroi.
= Séreuse : enveloppe extérieure, lisse et glissante.
# L’œsophage : descendre
.2 .4 | Une surface qui résiste | Plusieurs couches de cellules plates. Les aliments les râpent, les cellules du dessous les remplacent.
.6 .8 | Un muscle qui pousse | Une couche serre, l’autre raccourcit. La bouchée descend, même la tête en bas.
= Péristaltisme : vague de contraction qui fait avancer le contenu d’un tube.
+ En haut, le muscle de l’œsophage est strié ; en bas, il est lisse ; au milieu, les deux se mélangent.
# L’estomac : brasser et attaquer
paroi-estomac .2 .4 | Une surface qui fabrique | Une seule couche de cellules, creusée de glandes. Elles font l’acide et les enzymes. Le mucus protège la paroi.
> Sans mucus, l’acide attaquerait l’estomac lui-même.
.6 .8 | Trois couches de muscle | Dans trois directions, pour pétrir.
# L’intestin grêle : absorber
paroi-intestin .2 .4 | Une surface immense | Des plis, des villosités, puis de minuscules poils sur chaque cellule.
= Villosité : petit doigt de la paroi de l’intestin.
= Microvillosités : très petits replis à la surface d’une cellule.
.4 .6 | Le sang tout près | Dans chaque villosité, des capillaires attendent les nutriments.
> Une seule couche de cellules à traverser.
.8 1 | Une enveloppe qui glisse | Les anses de l’intestin bougent les unes contre les autres sans frotter.
R Une surface touche les aliments > Un tissu la soutient et la nourrit > Un muscle fait avancer > Une enveloppe laisse glisser > Chaque organe adapte ce plan à son métier
Q Pourquoi l’œsophage a-t-il plusieurs couches de cellules ? | Pour résister au frottement | Pour absorber | Pour faire de l’acide | Les cellules du dessus s’usent, celles du dessous les remplacent.
Q À quoi servent les villosités ? | À agrandir la surface | À avaler | À faire du bruit | Plus la surface est grande, plus on absorbe de nutriments.
Q Quel organe a trois couches de muscle ? | L’estomac | L’œsophage | L’intestin grêle | La troisième couche, oblique, l’aide à pétrir.
@fait-conduits
I Tous les tuyaux du corps ne font pas le même travail. La trachée doit rester ouverte. La vessie doit savoir gonfler.
# La trachée : toujours ouverte
* trachea g:poumons ; respiratoire=1 squelette=.14 peau=.06 ; .3 1.5 | Le tuyau de l’air | Elle relie la gorge aux deux poumons. L’air y passe à chaque respiration.
paroi-trachee .6 .8 | Des anneaux de cartilage | En forme de fer à cheval, ils empêchent le tube de s’écraser. À l’arrière, un muscle lisse ferme l’anneau.
> L’œsophage, juste derrière, peut donc se gonfler quand on avale.
.2 .4 | Un tapis roulant | Du mucus piège les poussières. Des cils battent et le remontent vers la gorge.
= Cil : petit poil mobile à la surface d’une cellule.
> L’air qui arrive aux poumons est plus propre.
.4 .6 | Un tissu qui réchauffe | Des vaisseaux et des glandes réchauffent et humidifient l’air.
# La vessie : gonfler, puis vider
* urinary-bladder ureter kidney ; urinaire=1 squelette=.14 peau=.06 ; .3 1.5 | La poche de l’urine | L’urine arrive des reins, goutte à goutte, par deux longs tubes.
paroi-vessie .2 .4 | Une surface qui s’étire | Quand la vessie est vide, les cellules du dessus sont bombées. Quand elle se remplit, elles s’aplatissent.
> La vessie gonfle sans fuir.
= Urothélium : épithélium extensible des voies urinaires.
.4 .6 | Un tissu qui prévient | Des nerfs sentent l’étirement et préviennent le cerveau.
.6 .8 | Un muscle qui attend | Le muscle lisse reste détendu pendant des heures, puis se serre d’un coup.
= Détrusor : muscle lisse de la vessie.
R La trachée reste ouverte grâce au cartilage > Les cils remontent les poussières > La vessie s’étire > Les nerfs préviennent > Le muscle se serre et vide
Q Pourquoi la trachée a-t-elle des anneaux de cartilage ? | Pour rester ouverte | Pour avaler | Pour fabriquer du sang | Sans eux, elle s’écraserait quand on inspire.
Q Que font les cils de la trachée ? | Ils remontent le mucus | Ils absorbent l’oxygène | Ils ferment le tube | Les poussières prises dans le mucus repartent vers la gorge.
Q Que font les cellules de la vessie quand elle se remplit ? | Elles s’aplatissent | Elles meurent | Elles deviennent du cartilage | C’est ce qui permet à la paroi de s’étirer sans fuir.
@fait-coeur
I Le cœur est un muscle creux, gros comme un poing. Sa paroi a trois couches, et chacune a son travail.
# Un muscle creux
* g:coeur ; coeur=1 squelette=.14 arteres=.2 veines=.2 ; .3 1.5 | Quatre cavités | Deux en haut, qui reçoivent. Deux en bas, qui éjectent.
paroi-coeur 0 .2 | Trois couches | Du dedans vers le dehors : l’endocarde, le myocarde et l’épicarde.
# Couche par couche
.2 .4 | L’endocarde, très lisse | Un épithélium fin tapisse l’intérieur. Le sang y glisse.
= Endocarde : couche interne du cœur.
= Endothélium : épithélium qui tapisse le cœur et les vaisseaux.
> Une surface lisse évite que le sang forme des caillots.
.6 .8 | Le myocarde, très épais | Il fait presque toute la paroi. C’est lui qui pousse le sang.
= Myocarde : muscle du cœur.
.8 1 | L’épicarde, nourricier | À la surface, il porte les artères coronaires et un peu de graisse.
= Épicarde : couche externe du cœur.
= Artères coronaires : artères qui nourrissent le cœur lui-même.
sereuses 0 .86 | Un sac glissant | Autour, le péricarde contient un peu de liquide. Le cœur bat donc sans frotter.
= Péricarde : enveloppe à deux feuillets autour du cœur.
# Le muscle le plus régulier du corps
trois-muscles .34 .58 | Des cellules soudées | Elles forment un réseau. Le signal passe de l’une à l’autre.
electricite-coeur 0 .58 | Son propre chef | Certaines cellules donnent le rythme sans attendre d’ordre. Le signal descend des oreillettes aux ventricules.
> Les nerfs ne lancent pas le battement : ils l’accélèrent ou le ralentissent.
* left-ventricle right-ventricle ; coeur=.25 squelette=.12 ; .2 1.5 | Deux épaisseurs | Le ventricule gauche a une paroi bien plus épaisse que le droit.
> Il envoie le sang dans tout le corps ; le droit l’envoie seulement aux poumons, juste à côté.
R L’endocarde laisse glisser le sang > Le signal parcourt le myocarde > Les cellules se contractent ensemble > Le sang est éjecté > Les coronaires nourrissent le muscle
Q Quelle couche du cœur se contracte ? | Le myocarde | L’endocarde | L’épicarde | C’est la couche musculaire, de loin la plus épaisse.
Q Pourquoi le ventricule gauche est-il plus épais ? | Il pousse le sang dans tout le corps | Il est plus vieux | Il contient de la graisse | Plus la pression à fournir est forte, plus le muscle est épais.
Q Qui donne le rythme du cœur ? | Des cellules du cœur | La volonté | Les poumons | Le cœur a son propre générateur ; les nerfs ne font que l’ajuster.
@fait-vaisseaux
I Le sang circule dans trois sortes de tuyaux. Leur paroi raconte leur métier : résister, échanger ou ramener.
# Trois tuyaux
* s:arteres+veines ; arteres=1 veines=1 coeur=1 squelette=.08 peau=.05 ; .35 1.5 | Un seul grand réseau | Les artères partent du cœur, les veines y reviennent. Entre les deux, des capillaires trop fins pour être vus ici.
vaisseaux-coupe 0 .2 | Vus en coupe | L’artère est ronde et épaisse, la veine large et mince, le capillaire minuscule.
# L’artère : résister
.2 .55 | Trois couches | Une surface lisse, une couche épaisse de muscle, une enveloppe solide.
= Intima : couche interne d’un vaisseau, tapissée par l’endothélium.
= Média : couche moyenne, faite de muscle lisse et de fibres élastiques.
= Adventice : couche externe, faite de tissu conjonctif.
> Elle supporte la pression de chaque battement.
tension .54 .78 | Un tuyau qui se règle | En se serrant ou en s’ouvrant, le muscle des petites artères règle la pression et partage le sang.
# Le capillaire : échanger
vaisseaux-coupe .55 .8 | Une seule couche | Sa paroi n’est faite que de cellules plates. Un globule rouge passe tout juste.
capillaires .2 .75 | Tout traverse là | L’oxygène et les nutriments sortent, les déchets entrent.
> Un mur aussi fin laisse passer, mais ne supporterait pas une forte pression.
# La veine : ramener
vaisseaux-coupe .55 .8 | Une paroi mince | Le sang y coule doucement, avec peu de pression. La veine n’a pas besoin d’un muscle épais.
retour-veineux 0 .45 | Des portes à sens unique | Dans les jambes, des valvules empêchent le sang de redescendre. Le muscle du mollet le pousse vers le haut.
= Valvule : petit clapet d’une veine, qui ne s’ouvre que dans un sens.
R Le cœur pousse fort > L’artère épaisse résiste > Le capillaire fin échange > La veine mince ramène > Les valvules empêchent le retour
Q Quel vaisseau n’a qu’une seule couche de cellules ? | Le capillaire | L’artère | La veine | C’est ce qui permet les échanges.
Q Pourquoi la paroi de l’artère est-elle épaisse ? | Elle supporte une forte pression | Elle garde la graisse | Elle fabrique le sang | Le sang y arrive poussé par le cœur.
Q À quoi servent les valvules ? | À empêcher le sang de redescendre | À digérer | À faire battre le cœur | Elles ne s’ouvrent que vers le cœur.
@fait-nerf
I Un nerf ressemble à un câble électrique : beaucoup de fils, des gaines et une enveloppe solide.
# Le câble
* sciatic-nerve median-nerve ; nerfs=.5 squelette=.25 peau=.06 ; 2.8 1.5 | Un cordon blanc | Le nerf sciatique, le plus gros du corps, descend derrière la cuisse. Il est à peu près large comme un doigt.
nerf-coupe 0 .5 | En coupe | Des paquets de fils, serrés dans une enveloppe, avec de petits vaisseaux pour les nourrir.
= Nerf : paquet d’axones, hors du cerveau et de la moelle.
# Trois emballages
0 .5 | Du plus gros au plus fin | Une enveloppe autour du nerf, une autour de chaque paquet, une autour de chaque fil.
= Épinèvre : enveloppe du nerf entier.
= Périnèvre : enveloppe d’un faisceau d’axones.
= Endonèvre : fine enveloppe autour de chaque axone.
> Le nerf peut plier et s’étirer un peu sans casser.
# Les fils
.5 1 | Fibre par fibre | Chaque fil est un axone. Les uns portent des ordres vers les muscles, les autres rapportent les sensations.
myeline 0 .44 | La gaine | Autour des axones rapides, des cellules de Schwann enroulent la myéline.
.44 1 | Le signal saute | Il passe d’un nœud de Ranvier à l’autre.
> La réponse est presque immédiate.
# Où sont les corps des neurones ?
formes-neurones .4 1 | Pas dans le nerf | Le nerf ne contient que les fils. Les corps des neurones sont dans la moelle, ou dans de petits ganglions juste à côté.
> Un fil coupé peut parfois repousser, lentement, si le corps du neurone est intact.
R Des axones conduisent > La myéline accélère > Les enveloppes protègent > Les vaisseaux nourrissent > Le message circule dans les deux sens
Q Que contient surtout un nerf ? | Des axones | Des os | Des corps de neurones | Les corps des neurones sont dans la moelle ou les ganglions.
Q À quoi sert le tissu conjonctif d’un nerf ? | À emballer et protéger les fibres | À envoyer les messages | À fabriquer la myéline | La myéline, elle, vient des cellules de Schwann.
Q Un même nerf peut-il porter des ordres et des sensations ? | Oui, sur des fibres différentes | Non, jamais | Oui, sur la même fibre | On l’appelle alors un nerf mixte.
@fait-cerveau
I Le cerveau est mou, plissé et très actif. Regardons de quoi il est fait, de la surface vers le centre.
# Vu de l’extérieur
* g:encephale ; snc=1 squelette=.12 ; .6 1.45 | Trois grandes parties | Le cerveau, plissé, tout en haut. Le cervelet, à l’arrière. Le tronc cérébral, qui rejoint la moelle.
= Encéphale : cerveau, cervelet et tronc cérébral réunis.
* precentral-gyrus postcentral-gyrus middle-frontal-gyrus ; snc=.35 squelette=.08 ; .9 1.3 | Des plis | Chaque pli augmente la surface.
> Plus de surface dans le même crâne, donc plus de neurones.
= Gyrus : pli du cerveau. Le creux entre deux plis s’appelle un sillon.
# Vu de l’intérieur
cerveau-coupe .28 .52 | Gris dehors, blanc dedans | Un ruban gris, plissé, contient les corps des neurones. Le blanc contient leurs longs fils.
= Substance grise : zone riche en corps de neurones, où le message se traite.
= Substance blanche : zone riche en axones entourés de myéline, où le message voyage.
.52 .76 | Des ponts et des noyaux | Le corps calleux relie les deux moitiés. Au centre, des noyaux gris aident à régler les gestes.
* corpus-callosum caudate-nucleus lentiform-nucleus ; snc=.12 squelette=.06 ; .8 1.45 | Leur vraie place | Tout au fond, bien à l’abri, sous le ruban gris.
cerveau-coupe .76 1 | La moelle, c’est l’inverse | Dans la moelle épinière, le gris est au centre et le blanc autour.
> Un message entre par l’arrière, un ordre sort par l’avant.
# Au microscope
neurone 0 .36 | Des neurones | Environ 86 milliards, reliés entre eux par un nombre immense de synapses.
glie 0 .36 | Des cellules de soutien | À peu près aussi nombreuses. Elles nourrissent et isolent les neurones.
> Le cerveau ne stocke presque pas d’énergie : il dépend du sang à chaque instant.
lcs 0 .65 | Un bain protecteur | Un liquide clair remplit ses cavités et l’entoure. Il l’allège et amortit les chocs.
= Liquide cérébro-spinal : liquide clair autour du cerveau et de la moelle.
# Très peu de tissu conjonctif
* cranial-cavity ; cavites=1 squelette=.25 ; .7 1.5 | Un organe à part | Le tissu conjonctif se limite aux méninges et au tour des vaisseaux. C’est pourquoi le cerveau est si mou, et le crâne si utile.
R Le sang apporte l’énergie > Les astrocytes la relaient > Les neurones de la substance grise traitent > Les axones de la substance blanche relient > Le liquide protège
Q Où sont surtout les corps des neurones ? | Dans la substance grise | Dans la substance blanche | Dans le crâne | La substance blanche contient surtout des axones.
Q Pourquoi la substance blanche est-elle blanche ? | À cause de la myéline | À cause de l’eau | À cause du calcium | La myéline est riche en graisses, donc claire.
Q Que relie le corps calleux ? | Les deux moitiés du cerveau | Le cerveau et le cœur | Les deux yeux | C’est un large pont d’axones.
@fait-foie
I Le foie est l’usine du corps. Il est fait d’un petit motif à six côtés, répété un très grand nombre de fois.
# Un gros organe
* g:foie gallbladder stomach ; digestif=1 squelette=.16 peau=.06 ; .2 1.5 | Sous les côtes, à droite | Il reçoit tout le sang qui revient de l’intestin, chargé de nutriments.
> Il est le premier à trier ce que l’on a mangé.
# Le motif
foie-lobule 0 .3 | Le lobule | Des rangées de cellules partent du centre comme les rayons d’une roue.
= Lobule : petite unité de foie, à six côtés environ.
= Hépatocyte : cellule du foie.
.3 .6 | Le sang va vers le centre | Il arrive par les coins, coule lentement entre les cellules, puis repart par la veine du centre.
= Sinusoïde : capillaire large, à la paroi pleine de petits trous.
> Chaque cellule touche le sang et peut y puiser ou y verser.
.6 1 | La bile va vers les bords | Les cellules la fabriquent et la versent dans de tout petits canaux.
> Sang et bile circulent en sens inverse, sans se mélanger.
# Ce que fait une cellule du foie
glycemie .2 .58 | Ranger le sucre | Après un repas, elle met le glucose en réserve. Entre les repas, elle le rend au sang.
bile 0 .8 | Fabriquer la bile | La vésicule la garde, puis la verse dans l’intestin pour aider à digérer les graisses.
foie-lobule .3 .6 | Nettoyer et fabriquer | Elle transforme les médicaments et l’alcool. Elle fabrique aussi beaucoup de protéines du sang.
# Les tissus du foie
foie-lobule 0 1 | Presque tout épithélial | Les hépatocytes sont des cellules épithéliales, comme dans une grande glande. Un peu de tissu conjonctif entoure les lobules et porte les vaisseaux.
R Le sang quitte l’intestin > Il entre par les bords du lobule > Les cellules trient et transforment > Il ressort par le centre > La bile part vers l’intestin
Q Comment s’appelle une cellule du foie ? | Un hépatocyte | Un ostéocyte | Un astrocyte | « Hépato » veut dire foie.
Q Dans un lobule, où va le sang ? | Vers le centre | Vers les bords | Il ne bouge pas | La bile, elle, va dans l’autre sens.
Q D’où vient une grande partie du sang du foie ? | De l’intestin | Du cerveau | De la jambe | Il arrive chargé de nutriments, par la veine porte.
@fait-poumon
I Un poumon n’est pas un ballon vide. C’est une éponge très légère, faite de tubes et de millions de petites bulles.
# Des tubes de plus en plus fins
* g:poumons trachea ; respiratoire=1 squelette=.14 peau=.06 ; .3 1.5 | Vu de l’extérieur | Le poumon droit a trois lobes. Le gauche n’en a que deux : le cœur prend un peu de place.
* g:bronches trachea ; respiratoire=.08 squelette=.12 peau=.06 ; .3 1.5 | Un arbre à l’envers | La trachée se divise en bronches, puis en bronchioles, de plus en plus fines.
= Bronchiole : petit conduit d’air, sans cartilage.
paroi-trachee .2 .8 | Les gros tubes | Du cartilage les tient ouverts. Du mucus et des cils les nettoient.
> Plus on avance, plus le cartilage disparaît et plus la paroi s’amincit.
# Des bulles
alveoles 0 .3 | Les alvéoles | Au bout des tubes, l’air arrive dans de petites bulles entourées de capillaires.
= Alvéole : petite bulle du poumon où se font les échanges.
.3 .8 | Une paroi presque invisible | Une cellule plate côté air, une cellule plate côté sang. L’oxygène entre, le dioxyde de carbone sort.
> Très fine et très étendue : la surface idéale pour échanger.
epithelium 0 .16 | Le bon tissu au bon endroit | C’est un épithélium pavimenteux simple. Plus épais, il freinerait les gaz.
+ D’autres cellules de l’alvéole fabriquent le surfactant, un produit qui l’empêche de se refermer.
# Un organe élastique
respiration 0 .86 | Il suit la poitrine | Le poumon n’a pas de muscle pour se gonfler. Le diaphragme et les côtes agrandissent la poitrine, et il suit.
> Ses fibres élastiques le ramènent ensuite à sa taille.
sereuses 0 .4 | Il glisse | La plèvre, une enveloppe à deux feuillets, le laisse bouger sans frotter.
= Plèvre : séreuse qui entoure chaque poumon.
R L’air suit les bronches > Il arrive aux alvéoles > L’oxygène traverse une paroi très fine > Le sang l’emporte > Les fibres élastiques font sortir l’air
Q Où se font les échanges avec le sang ? | Dans les alvéoles | Dans la trachée | Dans la plèvre | Leur paroi est assez fine pour laisser passer les gaz.
Q Qu’est-ce qui gonfle le poumon ? | Le diaphragme et les côtes | Son propre muscle | Le cœur | Le poumon suit la poitrine qui s’agrandit.
Q Quel épithélium forme l’alvéole ? | Pavimenteux simple | Stratifié | Cylindrique | Une seule couche de cellules plates.
@fait-rein
I Un rein est un filtre fait d’environ un million de petits tubes. Chacun nettoie un peu de sang et fabrique un peu d’urine.
# Le rein ouvert
* kidney ureter urinary-bladder ; urinaire=1 squelette=.16 peau=.06 ; 2.8 1.5 | Deux reins, dans le dos | Ils sont de chaque côté de la colonne, en partie sous les dernières côtes.
* renal-pyramids renal-pelvis renal-columns ; urinaire=.25 squelette=.06 ; .3 1.5 | Dedans, trois zones | Une écorce, des pyramides, et un entonnoir qui recueille l’urine.
= Cortex rénal : zone externe du rein, où le sang est filtré.
= Bassinet : entonnoir qui recueille l’urine et la mène à l’uretère.
# Le petit tube
nephron 0 .22 | Filtrer | Le sang arrive dans une pelote de capillaires. L’eau et les petites molécules passent. Les cellules et les grosses protéines restent.
= Néphron : unité de travail du rein.
= Glomérule : pelote de capillaires où le sang est filtré.
.22 .65 | Reprendre | Le long du tube, le corps récupère presque toute l’eau, le sucre et les sels utiles.
> On filtre beaucoup, mais on n’urine que très peu.
.65 1 | Régler | Le tube ajoute les derniers déchets et ajuste l’eau et l’acidité.
> Ce qui reste est l’urine.
# Les tissus du rein
epithelium .16 .32 | Un épithélium qui trie | La paroi du tube est faite d’une couche de cellules en cube, très actives.
urine .15 .65 | Un tissu qui soutient | Un peu de tissu conjonctif entoure les tubes et les vaisseaux. Du muscle lisse pousse l’urine vers la vessie.
R Le sang arrive > Le glomérule filtre > Le tube reprend l’utile > Il ajoute les déchets > L’urine part vers la vessie
Q Que retient le filtre du rein ? | Les cellules et les grosses protéines | L’eau | Le sucre | Elles sont trop grosses pour passer.
Q Que devient la plus grande partie de l’eau filtrée ? | Elle retourne dans le sang | Elle part dans l’urine | Elle reste dans le rein | Le tube la reprend presque en entier.
Q Quel épithélium borde les tubes du rein ? | Une couche de cellules en cube | Plusieurs couches de cellules plates | Un épithélium à cils | Ces cellules trient ce qu’il faut garder.
@fait-ganglion
I Un ganglion lymphatique est une petite gare de contrôle, de la taille d’un haricot. Les microbes y sont arrêtés et reconnus.
# Où sont-ils ?
* s:lymphatique ; lymphatique=1 squelette=.14 peau=.07 ; .35 1.5 1.25 | Des centaines de relais | Beaucoup se trouvent dans le cou, sous les bras, dans l’aine et dans le ventre.
= Ganglion lymphatique : petit organe qui filtre la lymphe. On dit aussi nœud lymphatique.
lymphe 0 .5 | Sur le trajet de la lymphe | Un liquide clair quitte les tissus et traverse plusieurs ganglions avant de rejoindre le sang.
= Lymphe : liquide clair, récupéré entre les cellules, qui retourne au sang.
# À l’intérieur
ganglion 0 .42 | Un filtre | La lymphe entre par le bord, passe à travers un filet de fibres et ressort par le creux.
> Un microbe a peu de chances de passer sans être vu.
.42 .68 | Une alerte | Les lymphocytes capables de reconnaître ce microbe se multiplient.
= Lymphocyte : globule blanc qui reconnaît un microbe précis.
> Le ganglion gonfle et devient parfois sensible, par exemple pendant une angine.
.68 1 | Une réponse | Des anticorps et des cellules de défense partent vers la zone infectée.
= Anticorps : protéine qui se fixe sur un microbe précis.
# De quoi est-il fait ?
conjonctif .18 .36 | Un tissu conjonctif particulier | Une enveloppe et un filet de fibres réticulaires, remplis de globules blancs.
* spleen g:thymus ; lymphatique=.12 squelette=.14 peau=.06 ; .3 1.5 | Ses cousins | La rate surveille le sang. Le thymus forme des lymphocytes, surtout pendant l’enfance.
R La lymphe entre > Le filet retient le microbe > Un lymphocyte le reconnaît > Il se multiplie > Les anticorps partent
Q Que filtre un ganglion lymphatique ? | La lymphe | L’urine | L’air | Le sang, lui, est surveillé par la rate.
Q Pourquoi un ganglion gonfle-t-il pendant une infection ? | Ses cellules se multiplient | Il se remplit de graisse | Il devient un os | C’est le signe que la défense travaille.
Q Quelles cellules reconnaissent un microbe précis ? | Les lymphocytes | Les globules rouges | Les adipocytes | Chaque lymphocyte reconnaît une forme particulière.
`
