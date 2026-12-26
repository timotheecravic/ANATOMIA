/** Leçons des bases utiles pour comprendre une animation, une maladie ou un chapitre : deux ou trois, la plus utile d'abord. */
import { MALADIES, type Famille } from '../maladies/liste'
import { baseDe, BASES, type Base } from './liste'
const table = (t: string) => Object.fromEntries(t.trim().split('\n').flatMap((l) => { const [ids, b] = l.split(' > '); return ids.split(' ').map((i) => [i, b.split(' ')]) })) as Record<string, string[]>
/** Animations de physiologie. */
const F = table(`
coeur electricite-coeur coronaires > fait-coeur trois-muscles
circulation tension capillaires retour-veineux atherosclerose > fait-vaisseaux fait-coeur
effort > homeostasie systemes acide-base
respiration alveoles > fait-poumon fait-conduits
hemoglobine > conjonctifs fait-poumon
lymphe > fait-ganglion milieu-interieur
lcs > glie fait-cerveau
bile > fait-foie glandes
salive sucs-digestifs > glandes fait-digestif
humeur-aqueuse lumiere > oeil-interieur
sereuses > cavites
synovie > conjonctifs cavites
contraction muscle energie-muscle hypertrophie dopage > fait-muscle trois-muscles
fracture os-vivant > fait-os-micro fait-os
disque > conjonctifs os-formes
digestion absorption estomac digestion-chimique microbiote > fait-digestif epithelium
deglutition > nez-langue fait-digestif
urine > fait-rein fait-conduits
nephron > fait-rein milieu-interieur
commande-motrice voie-sensitive reflexe > systeme-nerveux tissu-nerveux
influx synapse > tissu-nerveux glie
douleur > sens-generaux fait-nerf
recompense sommeil apprentissage > fait-cerveau tissu-nerveux
son equilibre > oreille-interieur
gout odorat > nez-langue
peau > fait-peau sens-generaux
division proteine enzymes meiose replication mutation sexe-chromosomes > niveaux
groupes-sanguins coagulation > conjonctifs niveaux
immunite anticorps vaccination epidemie > fait-ganglion conjonctif
microbes antibiotiques ist > epithelium fait-ganglion
temperature > homeostasie fait-peau
glycemie > homeostasie glandes
stress > glandes systeme-nerveux homeostasie
spermatozoides cycle-menstruel puberte contraception > glandes systemes
fecondation > niveaux
grossesse accouchement > trois-muscles systemes
placenta > milieu-interieur fait-vaisseaux
`)
/** Maladies et blessures qui demandent autre chose que le reste de leur famille. */
const B = table(`
arret-cardiaque > fait-coeur trois-muscles
etouffement > fait-conduits nez-langue
hemorragie > fait-vaisseaux conjonctifs
choc-allergique allergie > conjonctif epithelium
malaise > fait-vaisseaux homeostasie
coup-chaleur > homeostasie fait-peau
fracture-os > fait-os-micro fait-os
arthrose > conjonctifs os-formes
goutte > conjonctifs fait-rein
contusion > conjonctif fait-muscle
bursite aponevrosite tendinopathie rupture-achille > conjonctifs conjonctif
lombalgie torticolis > fait-muscle os-formes
coup-du-lapin > conjonctifs os-formes
sciatique nevralgie-cervicale > fait-nerf conjonctifs
canal-etroit > os-formes fait-nerf
canal-carpien > fait-nerf conjonctifs
hypertension atherosclerose phlebite varices anevrisme arterite embolie-pulmonaire > fait-vaisseaux trois-muscles
fibrillation > fait-coeur trois-muscles
avc-ischemique avc-hemorragique > fait-cerveau fait-vaisseaux
sclerose-en-plaques > glie fait-nerf
lesion-moelle sla > systeme-nerveux fait-cerveau
asthme bronchite > fait-conduits fait-poumon trois-muscles
pneumothorax > cavites fait-poumon
apnee-sommeil > nez-langue fait-conduits
calculs-biliaires > fait-foie fait-digestif
cirrhose hepatites cancer-foie > fait-foie conjonctif
hemorroides > fait-vaisseaux fait-digestif
hernie-inguinale > cavites fait-muscle
coeliaque > epithelium fait-digestif
cystite cancer-vessie > fait-conduits epithelium
prostate cancer-prostate > glandes fait-conduits
insuffisance-renale > fait-rein milieu-interieur acide-base
obesite > conjonctifs homeostasie
grippe covid tuberculose > fait-poumon epithelium
rhume angine cancer-gorge > nez-langue fait-ganglion
meningite > fait-cerveau conjonctif
zona herpes > tissu-nerveux fait-peau
paludisme > conjonctifs fait-foie
leucemie myelome > fait-os conjonctifs
lymphome > fait-ganglion conjonctif
melanome cancer-peau > fait-peau epithelium
cancer-colon cancer-estomac > fait-digestif epithelium
cancer-poumon > fait-poumon epithelium
cancer-rein > fait-rein epithelium
cancer-pancreas cancer-thyroide cancer-sein > glandes epithelium
tumeur-cerveau > glie fait-cerveau
metastases > fait-ganglion fait-vaisseaux
myopie cataracte glaucome dmla conjonctivite > oeil-interieur
surdite-bruit otite vertige-positionnel > oreille-interieur
cicatrisation > conjonctif fait-peau
carie > quatre-tissus conjonctifs
fibrome > trois-muscles conjonctif
myopathie-duchenne > fait-muscle trois-muscles
mucoviscidose > glandes fait-conduits
`)
const FAMILLE: Record<Famille, string[]> = {
  urgences: ['homeostasie'], os: ['fait-os', 'os-formes'], articulations: ['conjonctifs', 'os-formes'], muscles: ['fait-muscle', 'conjonctifs'], dos: ['os-formes', 'conjonctifs'], coeur: ['fait-coeur', 'fait-vaisseaux'], cerveau: ['fait-cerveau', 'tissu-nerveux'], mental: ['tissu-nerveux', 'fait-cerveau'],
  poumons: ['fait-poumon', 'fait-conduits'], digestion: ['fait-digestif', 'epithelium'], reins: ['fait-rein', 'fait-conduits'], hormones: ['glandes', 'homeostasie'], infections: ['fait-ganglion', 'epithelium'], sang: ['conjonctifs', 'fait-vaisseaux'], cancers: ['niveaux', 'epithelium'], sens: ['sens-generaux'], peau: ['fait-peau', 'epithelium'], femmes: ['systemes', 'glandes'], genes: ['niveaux'],
}
/** Leçons utiles pour « f:… » (animation) ou « b:… » (blessure ou maladie). */
export function basesDe(lien: string): Base[] {
  const [t, id] = lien.split(':'), m = t === 'b' ? MALADIES.find((x) => x.id === id) : undefined
  return ((t === 'f' ? F[id] : (B[id] ?? (m && FAMILLE[m.fam]))) ?? []).map((x) => baseDe(x)!)
}
/** Pour un ensemble de liens (chapitre) : les leçons les plus souvent utiles. */
export function basesPour(liens: string[], n = 4): Base[] {
  const c = new Map<string, number>(); for (const l of liens) { basesDe(l).forEach((b, i) => c.set(b.id, (c.get(b.id) ?? 0) + 1 / (i + 1))); if (l.startsWith('v:')) for (const b of BASES) if (b.liens.includes(l as Base['liens'][number])) c.set(b.id, (c.get(b.id) ?? 0) + 0.6) }
  return [...c].sort((a, b) => b[1] - a[1]).slice(0, n).map(([id]) => baseDe(id)!)
}
export const TABLES = { F, B }
