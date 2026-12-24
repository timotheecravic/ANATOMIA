/** Mots courants absents des noms anatomiques, par structure, groupe ou système. */
export const SYNONYMES: Record<string, string[]> = {
  peau: ['épiderme', 'tégument'], graisse: ['graisse', 'tissu adipeux', 'gras sous la peau', 'hypoderme'], cavites: ['cavité du corps', 'séreuse'], squelette: ['ossature', 'os du corps'], lymphatique: ['ganglions lymphatiques', 'immunité'],
  arteres: ['sang', 'vaisseaux sanguins'], snc: ['matière grise', 'système nerveux central'], sens: ['organes des sens'], endocrinien: ['hormones'],
  'thyroid-cartilage': ['pomme d’Adam'], 'eleventh-rib': ['côte flottante'], 'twelfth-rib': ['côte flottante'], 'external-anal-sphincter': ['anus'], 'rectus-abdominis-muscle': ['grand droit'],
  'corpus-cavernosum-of-penis': ['pénis', 'verge'], 'corpus-spongiosum-of-penis': ['pénis', 'verge'], 'glans-penis': ['pénis', 'verge'], 'coeliac-nodes': ['ganglions cœliaques'], 'coeliac-trunk': ['plexus cœliaque', 'plexus solaire'],
  'superior-frontal-gyrus': ['lobe frontal'], 'middle-frontal-gyrus': ['lobe frontal'], 'calcaneus': ['os du talon'], dos: ['mal de dos'],
}
