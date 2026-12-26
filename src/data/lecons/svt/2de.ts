/** Cours guidés de SVT, seconde. Format décrit dans ../lire.ts. Les questions viennent du chapitre. */
export default `
@2-cellules
I Un neurone et un muscle ont le même ADN, mais ni la même forme, ni le même travail. Voyons pourquoi, du plus grand au plus petit.
# D’abord, on zoome
* femur ; squelette=.14 ; .5 1.5 | Un organe | Le fémur est un organe : une partie du corps avec un rôle précis. Il porte notre poids.
= Organe : partie du corps qui assure une fonction.
os-vivant 0 .54 | Un tissu | De près, l’os est plein de cellules, entourées d’une matière dure. Des cellules semblables, réunies, forment un tissu.
= Tissu : ensemble de cellules spécialisées dans le même travail.
.54 .86 | Ce qui les fait tenir | Entre les cellules, il y a une sorte de ciment qu’elles fabriquent elles-mêmes. Dans l’os, il est durci par du calcium.
= Matrice extracellulaire : réseau de molécules, entre les cellules, qui les fait tenir ensemble.
# La forme suit le travail
muscle .42 .8 | Longue, pour tirer | Une cellule musculaire est remplie de petits moteurs. Elle peut se raccourcir.
influx 0 .85 | Avec un fil, pour transmettre | Un neurone a un long prolongement, qui porte un signal.
hemoglobine 0 .36 | Pleine d’hémoglobine, pour transporter | Le globule rouge n’a même plus de noyau : toute la place est pour le dioxygène.
> Chaque cellule est spécialisée.
# Pourtant, le même mode d’emploi
replication 0 .12 | L’ADN | Une double hélice, avec quatre lettres : A, T, C et G. Leur ordre est l’information.
= Nucléotide : élément de base de l’ADN. Il en existe quatre : A, T, C et G.
division .05 1 | Copié à chaque division | Presque toutes nos cellules viennent d’une seule cellule-œuf. À chaque division, l’ADN est copié en entier.
> Elles ont donc pratiquement toutes le même.
# Alors, d’où vient la différence ?
proteine 0 .54 | On ne lit pas les mêmes pages | Une cellule n’utilise qu’une partie de ses gènes. Une cellule musculaire lit ceux du muscle, pas ceux de l’hémoglobine.
= Expression d’un gène : utilisation de ce gène pour fabriquer une protéine.
.54 1 | Des protéines différentes | Gènes lus différents, donc protéines différentes, donc forme et travail différents.
R Un organe est fait de tissus > Un tissu est fait de cellules > Elles ont presque toutes le même ADN > Chacune n’en lit qu’une partie > Elle fabrique ses propres protéines > Elle se spécialise
@2-metabolisme
I Une cellule travaille sans arrêt. D’où tire-t-elle son énergie ? D’une suite de réactions chimiques que l’on appelle le métabolisme.
# D’abord, ce qui doit entrer
capillaires 0 .5 | Deux livraisons | Le sang apporte du glucose, venu des repas, et du dioxygène, venu des poumons.
= Métabolisme : ensemble des réactions chimiques d’une cellule.
= Hétérotrophe : qui a besoin de matière organique déjà fabriquée, comme le glucose. C’est notre cas.
# Avec du dioxygène : la respiration
energie-muscle .4 1 | Brûler le glucose, doucement | Dans la cellule, de petites centrales dégradent complètement le glucose. L’énergie est récupérée étape par étape.
= Mitochondrie : organite où se déroule l’essentiel de la respiration cellulaire.
= ATP : molécule qui transporte l’énergie dans la cellule.
> Il reste du dioxyde de carbone et de l’eau.
+ Bilan : C₆H₁₂O₆ + 6 O₂ + 6 H₂O → 6 CO₂ + 12 H₂O.
capillaires .5 .75 | Le déchet repart | Le dioxyde de carbone passe dans le sang.
alveoles .6 1 | Et sort par les poumons | On l’expire. Respirer sert donc à deux choses : apporter le dioxygène et évacuer ce déchet.
> Attention : la ventilation se passe dans les poumons, la respiration cellulaire dans presque toutes les cellules.
# Sans assez de dioxygène : la fermentation
energie-muscle .12 .4 | Un plan B | Pendant un effort bref et intense, le glucose est seulement coupé en deux. C’est rapide, mais cela rapporte très peu.
= Fermentation : dégradation incomplète du glucose, sans dioxygène.
# Qui fait marcher tout cela ?
enzymes 0 .66 | Une enzyme par réaction | Sans elles, ces réactions seraient bien trop lentes.
= Enzyme : protéine qui accélère une réaction chimique précise.
> Les enzymes d’une cellule dépendent des gènes qu’elle utilise : chaque cellule a donc son propre métabolisme.
# Tous reliés
circulation .54 1 | Le sang fait le lien | L’intestin fournit le glucose, le foie le stocke, les poumons donnent le dioxygène, le muscle consomme.
R Le sang apporte glucose et dioxygène > La cellule dégrade le glucose > Des enzymes accélèrent chaque étape > L’énergie devient de l’ATP > Le dioxyde de carbone repart > Les poumons l’évacuent
@2-sexe
I Pendant sept semaines, rien ne distingue un embryon fille d’un embryon garçon. Que se passe-t-il ensuite ?
# D’abord, à la fécondation
sexe-chromosomes 0 .44 | Un X, ou un Y | L’ovule apporte un X. Le spermatozoïde apporte un X ou un Y.
= Sexe chromosomique : XX ou XY dans la grande majorité des cas.
# Des ébauches identiques
.44 .5 | Les mêmes pour tous | L’embryon a deux glandes encore neutres, et deux sortes de conduits : ceux qui donneraient un appareil féminin, et ceux qui donneraient un appareil masculin.
= Gonade : glande sexuelle, ovaire ou testicule.
# L’aiguillage
.5 .62 | Un gène s’allume | Sur le chromosome Y se trouve le gène SRY. Vers la septième semaine, il oriente la glande.
.62 .82 | Testicule ou ovaire | Avec SRY, elle devient un testicule. Sans lui, d’autres gènes en font un ovaire.
> C’est la glande, ensuite, qui commande la suite.
# Les hormones construisent
.82 1 | Deux messages, ou aucun | Le testicule libère deux hormones : l’une garde les conduits masculins, l’autre fait disparaître les conduits féminins. En leur absence, l’appareil féminin se forme.
= Testostérone : hormone produite surtout par le testicule.
= Hormone anti-müllérienne : hormone qui fait régresser les conduits féminins.
# Le réveil, à la puberté
puberte .14 .32 c | Le cerveau relance | Pendant l’enfance, tout est au repos. Puis l’hypothalamus et l’hypophyse réactivent les glandes.
.52 .74 c | Chez le garçon | Voix, muscles, poils, croissance : ce sont les caractères sexuels secondaires.
.52 .74 m | Chez la fille | Seins, hanches, poils, croissance, puis les premières règles.
> Le corps devient fertile.
# Pas toujours aussi simple
sexe-chromosomes .44 .82 | Des variations existent | Un gène SRY absent d’un Y, ou présent sur un X : chromosomes, glandes et anatomie ne vont pas toujours ensemble.
+ L’identité de genre et l’orientation sexuelle sont encore d’autres choses.
R XX ou XY à la fécondation > Les ébauches sont d’abord identiques > SRY oriente la glande en testicule, sinon c’est un ovaire > Ses hormones forment l’appareil > À la puberté, le cerveau relance les glandes
@2-plaisir
I Pourquoi avons-nous envie de recommencer ce qui nous fait du bien ? La réponse est dans un petit circuit du cerveau.
# D’abord, un circuit
recompense 0 .08 c | Des régions reliées | Des neurones partent de la base du cerveau et rejoignent son centre, puis l’avant.
= Système de récompense : ensemble de régions du cerveau qui poussent à rechercher et à répéter une expérience.
# Comment il fonctionne
.08 .2 m | Un messager | Quand une expérience est agréable, ces neurones libèrent de la dopamine.
= Dopamine : messager chimique du système de récompense.
> Elle ne dit pas « je suis heureux », mais « cela vaut la peine d’être refait ».
synapse .2 .72 | D’une cellule à l’autre | Le messager traverse un vide minuscule et se fixe sur la cellule suivante, comme une clé dans une serrure.
= Synapse : zone de contact où un message passe d’une cellule à l’autre.
# Et la sexualité ?
recompense 0 .08 c | Le cerveau au premier plan | Le plaisir sexuel active ce même circuit. Mais il dépend aussi des sentiments, des pensées, des souvenirs et de la culture.
puberte .14 .52 c | Les hormones ne décident pas | Elles influencent le désir. Mais chez l’être humain, elles ne suffisent pas à expliquer les comportements.
> Nous ne sommes pas commandés par nos hormones.
# Quand le circuit est détourné
recompense .2 .78 m | Les drogues | Elles déclenchent un signal bien plus fort que la normale. Le cerveau se défend en devenant moins sensible.
> Il en faut toujours plus : c’est l’addiction.
# Avec l’autre
contraception 0 .02 | Le respect | L’orientation et l’identité de chacun relèvent de l’intimité. Et toute relation demande un accord libre et clair.
= Consentement : accord donné librement, que l’on peut retirer.
R Une expérience est agréable > Des neurones libèrent de la dopamine > Le cerveau pousse à recommencer > Chez l’humain, sentiments et culture comptent autant que les hormones > Une drogue détourne le circuit
@2-hormones
I Le cerveau et les glandes sexuelles se parlent par le sang. Si l’on comprend leur conversation, on comprend la pilule et l’aide à la procréation.
# D’abord, qui commande ?
puberte .14 .32 c | Deux étages dans le cerveau | L’hypothalamus libère une première hormone. L’hypophyse, juste dessous, répond par deux autres : la LH et la FSH.
= Hypothalamus : zone du cerveau qui commande l’hypophyse. Son hormone est ici la GnRH.
= Hypophyse : petite glande sous le cerveau, qui commande les autres.
# Chez l’homme
spermatozoides 0 .38 | Un débit régulier | La LH fait produire la testostérone. Avec la FSH, elle entretient la fabrication des spermatozoïdes.
# Chez la femme, un cycle
cycle-menstruel .17 .44 | Un follicule grandit | La FSH fait grossir une petite bulle de l’ovaire. Elle produit des œstrogènes, qui épaississent la paroi de l’utérus.
= Follicule : petite bulle de l’ovaire qui contient un ovule.
.44 .54 | Le pic de LH | Quand les œstrogènes sont assez hauts, l’hypophyse envoie une grande vague de LH.
> L’ovule est libéré : c’est l’ovulation.
.54 .82 | La progestérone | Le follicule vidé devient le corps jaune. Son hormone rend la paroi prête à accueillir un embryon.
.82 1 | La chute | Sans embryon, les hormones tombent. La paroi se détache : ce sont les règles.
# Le cerveau écoute la réponse
.54 .82 | Un frein | Les hormones de l’ovaire et du testicule reviennent au cerveau et freinent en général la commande.
= Rétrocontrôle : effet d’une hormone sur la glande qui la commande.
> Comme un thermostat : quand il y en a assez, on arrête d’en demander.
contraception .36 .54 | La pilule s’en sert | Elle apporte des hormones proches de celles de l’ovaire. Le cerveau se croit après l’ovulation et ne la déclenche pas.
.72 .88 | L’urgence | Le comprimé retarde l’ovulation. Il n’a pas d’effet sur une grossesse déjà commencée.
# Quand un bébé tarde
sopk .24 .58 | Un cycle déréglé | Sans ovulation, pas de grossesse. On peut stimuler l’ovaire avec des hormones.
fecondation .2 .83 | Aider la rencontre | On peut déposer les spermatozoïdes dans l’utérus, ou réaliser la fécondation au laboratoire, puis y placer l’embryon.
= FIV : fécondation in vitro, réalisée au laboratoire.
R L’hypothalamus commande l’hypophyse > LH et FSH agissent sur les ovaires ou les testicules > Ceux-ci fabriquent leurs hormones > Elles préparent le corps > Et freinent le cerveau > La pilule utilise ce frein
@2-maladies
I Pour arrêter une maladie, il faut connaître son voyage : d’où elle part, comment elle passe, où elle se cache.
# D’abord, qui rend malade ?
microbes 0 .18 | Des agents très différents | Virus, bactérie, champignon ou parasite : chacun a besoin de nous pour se multiplier.
= Agent pathogène : microbe ou parasite qui provoque une maladie.
= Hôte : être vivant dans lequel il se multiplie.
# Premier voyage : direct
epidemie 0 .34 | D’une personne à l’autre | Par une toux, un contact ou un rapport sexuel.
vih .12 .44 m | L’exemple du VIH | Ce virus passe par les rapports sexuels, le sang, et de la mère à l’enfant. Il s’attaque aux cellules qui dirigent nos défenses.
> Le préservatif et les traitements coupent sa route.
# Deuxième voyage : avec un transporteur
paludisme .05 .14 c | Une piqûre | Un moustique, l’anophèle, dépose un parasite en piquant.
= Vecteur : être vivant qui transporte un agent pathogène sans être la cause de la maladie.
.14 .34 c | Il se cache dans le foie | Il s’y multiplie pendant une à deux semaines, sans aucun signe.
.34 .68 m | Puis dans le sang | Il entre dans les globules rouges et les fait éclater tous ensemble.
> À chaque vague, un accès de fièvre.
.05 .14 c | Et la boucle se ferme | Un autre moustique pique le malade, avale le parasite, et le transporte plus loin.
= Réservoir : milieu ou être vivant où un pathogène survit et d’où il peut repartir.
# Couper la route
.84 1 m | Chaque maillon compte | Moustiquaire, élimination des eaux stagnantes, traitement rapide des malades, vaccin pour les enfants exposés.
> Un seul maillon coupé, et la chaîne s’arrête.
epidemie .62 1 | Contre les maladies directes | Vaccin, hygiène, préservatif, masque. Le principe est toujours le même : couper la route entre deux personnes.
+ Le réchauffement, les voyages et les villes étendent la zone de vecteurs comme le moustique tigre.
R Un pathogène a besoin d’un hôte > Il passe directement, ou par un vecteur > Il se multiplie > Il repart vers un autre hôte > Connaître ce cycle permet de le couper
@2-microbiote
I Vous hébergez autant de bactéries que vous avez de cellules. Et sans elles, vous iriez moins bien.
# D’abord, qui sont-elles ?
microbiote 0 .2 c | Un peuple dans l’intestin | Elles vivent sur la peau, dans la bouche, et surtout dans le gros intestin.
= Microbiote : ensemble des microbes qui vivent sur nous et en nous.
.0 .2 m | Un mélange unique | Des centaines d’espèces, qui s’installent dès la naissance. Personne n’a exactement le même.
# Un échange de services
.2 .42 m | Elles nous nourrissent | On leur donne des fibres. Elles les digèrent, nourrissent notre intestin et fabriquent des vitamines.
.42 .6 m | Elles nous protègent | Elles occupent la place. Un microbe dangereux a du mal à s’installer.
= Symbiose : vie en commun, utile aux deux partenaires.
> Une bonne hygiène, ce n’est donc pas « zéro microbe ».
# Un équilibre fragile
antibiotiques .34 .54 | Un antibiotique ne trie pas | Il tue la bactérie qui rend malade, et beaucoup d’alliées.
microbiote .6 1 m | Elle revient, en général | En quelques semaines, l’équilibre se refait. Les fibres l’y aident.
# Est-ce que cela rend malade ?
crohn .09 .56 m | Un lien, oui | Dans certaines maladies de l’intestin, le microbiote est appauvri et les défenses s’emballent.
obesite .2 .58 m | Une cause ? Prudence | On trouve aussi un microbiote différent dans l’obésité. Mais est-ce la cause, ou la conséquence ?
= Corrélation : deux choses qui varient ensemble, sans que l’une cause forcément l’autre.
> Il faut des expériences pour trancher.
# En pratique
microbiote .78 1 m | En prendre soin | Légumes, fruits, légumes secs, céréales complètes. Et des antibiotiques seulement quand il le faut.
R Des milliards de bactéries vivent en nous > On les nourrit de fibres > Elles digèrent, fabriquent et protègent > Un antibiotique les dérange > Un déséquilibre est lié à des maladies, sans que l’on sache toujours s’il en est la cause
`
