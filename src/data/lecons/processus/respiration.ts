/** Leçons guidées de physiologie : respiration. Format décrit dans lire.ts. */
export default `
@respiration
I On respire environ quinze fois par minute sans y penser. Mais les poumons ne se gonflent pas tout seuls : ils suivent.
# D’abord, à quoi ça sert
0 .4 | Faire entrer l’oxygène | Nos cellules en ont besoin en permanence. Il est dans l’air, et les poumons le donnent au sang.
# Inspirer
0 .4 | 1. Le plancher descend | Sous les poumons, un grand muscle en forme de dôme s’aplatit. Les côtes, elles, se soulèvent.
> La cage devient plus grande.
= Diaphragme : grand muscle plat, sous les poumons, qui fait entrer l’air.
0 .4 | 2. L’air est aspiré | Les poumons, collés à la paroi, s’étirent avec elle. Plus de place, donc moins de pression à l’intérieur.
> L’air entre de lui-même, comme dans un soufflet que l’on ouvre.
+ Les poumons suivent grâce à la plèvre, dont le fin liquide les plaque contre la paroi.
# Expirer
.4 .86 | Tout revient en place | Le diaphragme se relâche et remonte. Les poumons, élastiques, se resserrent.
> L’air ressort, sans effort.
.86 1 | Une petite pause | Il reste toujours de l’air dans les poumons : on ne les vide jamais complètement.
# Quand on souffle fort
0 1 ~ | Tousser, chanter, courir | Pour chasser l’air plus vite, les abdominaux et d’autres muscles entre les côtes aident.
R Le diaphragme descend > La cage s’agrandit > La pression baisse > L’air entre > Le diaphragme remonte > L’air ressort
Q Qu’est-ce qui fait entrer l’air ? | La cage s’agrandit et la pression baisse | Les poumons se contractent | L’air est poussé par le nez | Les poumons n’ont pas de muscle pour se gonfler.
Q Expirer calmement demande-t-il un effort ? | Non, les poumons reviennent seuls | Oui, un gros effort | Oui, du cœur | Ils sont élastiques, comme un ballon que l’on lâche.
@alveoles
I Tout au bout des poumons, l’air et le sang se frôlent. L’oxygène passe de l’un à l’autre.
# D’abord, où sommes-nous ?
respiration 0 .4 | Au bout des bronches | L’air descend dans des tuyaux de plus en plus fins. Au bout, il arrive dans de minuscules sacs.
= Alvéole : minuscule sac d’air, au bout des bronches. On en a plusieurs centaines de millions.
# L’échange
alveoles 0 .3 | L’air frais arrive | L’alvéole se remplit d’air riche en oxygène. Autour, des vaisseaux très fins l’enveloppent.
> Entre l’air et le sang, une paroi plus de cent fois plus fine qu’une feuille de papier.
.3 .6 | L’oxygène passe | Il y en a beaucoup dans l’air, et peu dans le sang qui arrive. Il traverse donc tout seul.
> Il se fixe sur les globules rouges, qui deviennent rouge vif.
= Diffusion : déplacement naturel d’une substance, de là où il y en a beaucoup vers là où il y en a peu.
.6 .8 | Le déchet ressort | Le dioxyde de carbone, fabriqué par les cellules, fait le chemin inverse : du sang vers l’air.
.8 1 | On souffle | L’air usé repart vers les bronches, puis dehors.
+ Un liquide, le surfactant, empêche les alvéoles de se refermer. Les grands prématurés en manquent.
# Et si elles s’abîment ?
bpco .34 .56 m | Moins de paroi, moins d’oxygène | La fumée du tabac détruit les cloisons. La surface fond, et l’on s’essouffle.
R L’air arrive dans l’alvéole > L’oxygène traverse la paroi > Il se fixe sur les globules rouges > Le dioxyde de carbone passe dans l’air > On le rejette en expirant
Q Pourquoi l’oxygène passe-t-il dans le sang ? | Il y en a plus dans l’air que dans le sang | Une pompe le pousse | Le cœur l’aspire | Il va naturellement là où il en manque.
Q Qu’est-ce que l’on rejette en soufflant ? | Le dioxyde de carbone | L’oxygène pur | Du sucre | C’est le déchet produit par nos cellules.
@hemoglobine
I L’hémoglobine est le camion de l’oxygène. Elle le charge dans les poumons et le livre exactement là où il manque.
# D’abord, qu’est-ce que c’est ?
hemoglobine 0 .12 | Quatre places | C’est une protéine rouge, à l’intérieur des globules rouges. Elle a quatre places, chacune avec un atome de fer.
> Chaque fer accroche un oxygène.
= Hémoglobine : protéine rouge qui porte l’oxygène grâce au fer.
# Charger
.12 .36 | Dans les poumons | L’oxygène est partout. Une première place se remplit, et la protéine change un peu de forme.
> Les trois autres se remplissent alors plus facilement.
+ C’est la coopérativité : elle donne à la courbe sa forme en S.
.36 .55 | En route | Dans les artères, elle garde son chargement. Rien ne se perd.
# Livrer
.55 .78 | Au repos | Près des cellules, l’oxygène est plus rare. L’hémoglobine en lâche une partie, et garde une réserve.
.78 1 | Dans un muscle qui travaille | Il est chaud et acide. L’hémoglobine lâche beaucoup plus d’oxygène.
> Elle livre davantage à celui qui en a le plus besoin, sans qu’on le lui demande.
# Un danger
0 .36 | Le monoxyde de carbone | Ce gaz, sans odeur, prend la place de l’oxygène et s’y accroche beaucoup plus fort.
> Le sang ne transporte plus rien : c’est mortel. D’où l’entretien des chauffages.
R L’oxygène abonde dans les poumons > L’hémoglobine se remplit > Elle voyage dans le sang > L’oxygène manque dans les tissus > Elle le libère > Un muscle actif en reçoit davantage
Q Pourquoi le fer est-il indispensable ? | C’est lui qui accroche l’oxygène | Il donne de la force | Il épaissit le sang | Sans fer, pas de place pour l’oxygène.
Q Où l’hémoglobine lâche-t-elle le plus d’oxygène ? | Dans un muscle qui travaille | Dans les poumons | Dans les artères | La chaleur et l’acidité l’y aident.
`
