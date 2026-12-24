import type { Processus } from '@/engine/physiology/atelier'
import { CATS, PROCESSUS } from '@/data/processus/liste'
import { division, energie, hemoglobine, proteine } from './cellule'
import { circulation, coeur } from './circulation'
import { anticorps, coagulation, fracture, immunite, osVivant } from './defense'
import { deglutition, digestion, estomac } from './digestion'
import { bile, coronaires, lcs, lymphe, retourVeineux, salive, sucs, urine } from './fluides'
import { commande, reflexe, sensitive } from './nerveux'
import { absorption, alveoles, capillaires, contraction, influx, nephron, synapse } from './schemas'
import { respiration, sereuses } from './respiration'
import { peau } from './peau'
import { equilibre, humeur, lumiere, son } from './sens'
import { gout, muscle } from './tissus'
import { synovie } from './synovie'
const TOUS: Processus[] = [circulation, coeur, respiration, sereuses, coronaires, retourVeineux, lymphe, lcs, bile, salive, sucs, urine, digestion, deglutition, estomac, absorption, alveoles, capillaires, contraction, influx, nephron, synapse, commande, sensitive, reflexe, lumiere, humeur, son, equilibre, gout, peau, muscle, synovie, division, proteine, energie, hemoglobine, immunite, anticorps, coagulation, fracture, osVivant]
for (const p of TOUS) { const f = PROCESSUS.find((x) => x.id === p.id)!; p.nom = f.nom; p.cat = CATS.find((c) => c[0] === f.cat)![1] }
export const processus = (id: string) => TOUS.find((p) => p.id === id)
