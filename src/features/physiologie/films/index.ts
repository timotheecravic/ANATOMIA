import type { Processus } from '@/engine/physiology/atelier'
import { CATS, PROCESSUS } from '@/data/processus/liste'
import { circulation, coeur } from './circulation'
import { deglutition, digestion, estomac } from './digestion'
import { bile, coronaires, lcs, lymphe, retourVeineux, salive, sucs, urine } from './fluides'
import { absorption, alveoles, capillaires, contraction, influx, nephron, synapse } from './schemas'
import { respiration, sereuses } from './respiration'
const TOUS: Processus[] = [circulation, coeur, respiration, sereuses, coronaires, retourVeineux, lymphe, lcs, bile, salive, sucs, urine, digestion, deglutition, estomac, absorption, alveoles, capillaires, contraction, influx, nephron, synapse]
for (const p of TOUS) { const f = PROCESSUS.find((x) => x.id === p.id)!; p.nom = f.nom; p.cat = CATS.find((c) => c[0] === f.cat)![1] }
export const processus = (id: string) => TOUS.find((p) => p.id === id)
export const FAITS = new Set(TOUS.map((p) => p.id))
