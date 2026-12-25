import { lire } from './lire'
import type { Dossier } from './lire'
import urgences from './urgences'
import mental from './mental'
import os from './os'
import articulations from './articulations'
import muscles from './muscles'
import dos from './dos'
import coeur from './coeur'
import cerveau from './cerveau'
import poumons from './poumons'
import digestion from './digestion'
import reins from './reins'
import hormones from './hormones'
import infections from './infections'
import sang from './sang'
import cancers from './cancers'
import sens from './sens'
import peau from './peau'
import femmes from './femmes'
import genes from './genes'

/** Une fiche par maladie : signes, causes, évolution, soins, prévention, urgence, repères pour les professionnels. */
export const DOSSIERS: Record<string, Dossier> = Object.assign(
  {},
  ...[urgences, mental, os, articulations, muscles, dos, coeur, cerveau, poumons, digestion, reins, hormones, infections, sang, cancers, sens, peau, femmes, genes].map(lire),
)
