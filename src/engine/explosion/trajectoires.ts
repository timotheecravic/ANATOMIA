/** Trajectoires configurées à la main pour les articulations de référence (mètres, côté droit ; x < 0 = latéral droit).
 *  Le côté gauche est obtenu par symétrie. */
import type { V3 } from '@/data/atlas'
export const TRAJETS: Record<string, V3> = {
  // Genou : empilement vertical fémur / ménisques / tibia, appareil extenseur devant, croisés décalés vers l'arrière
  femur: [0, 0.16, 0], tibia: [0, -0.14, 0], fibula: [-0.09, -0.15, -0.02], patella: [0, 0.03, 0.17],
  'medial-meniscus': [0.05, 0.005, 0.02], 'lateral-meniscus': [-0.05, 0.005, 0.02], 'transverse-ligament-of-knee': [0, 0.005, 0.085],
  'anterior-cruciate-ligament': [-0.03, 0.045, 0.1], 'posterior-cruciate-ligament': [0.03, 0.045, -0.11],
  'superficial-part-of-tibial-collateral-ligament': [0.13, 0.01, 0], 'deep-part-of-tibial-collateral-ligament': [0.095, 0.02, 0], 'fibular-collateral-ligament': [-0.13, 0, 0],
  'quadriceps-tendon': [0, 0.13, 0.17], 'patellar-ligament': [0, -0.06, 0.18], 'infrapatellar-fat-pad': [0, -0.02, 0.1],
  'medial-patellar-retinaculum': [0.09, 0.02, 0.11], 'lateral-patellar-retinaculum': [-0.09, 0.02, 0.11], 'articular-capsule-of-knee-joint': [0, 0.03, -0.2],
  'oblique-popliteal-ligament': [0.03, 0.02, -0.15], 'arcuate-popliteal-ligament': [-0.06, -0.01, -0.15],
}
