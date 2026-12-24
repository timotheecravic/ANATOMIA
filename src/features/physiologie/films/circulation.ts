/** Circulation complète et cœur. */
import type { V3 } from '@/data/atlas'
import type { Classe, Lot } from '@/engine/fluids/flux'
import type { Cle, Segment } from '@/engine/fluids/trajets'
import type { Atelier, Processus } from '@/engine/physiology/atelier'
import { Coeur, debiterCoeur } from '@/engine/physiology/coeur'
import { cycle, pasCycle } from '@/engine/physiology/vie'
import { cadre, Chemin, Marqueur, sang, trait, type Noeud } from './commun'
const T = { od: ['odSup', 'odInf'], og: ['og'], rd: ['remplD'], rg: ['remplG'], ed: ['ejecD'], eg: ['ejecG'] } as Record<string, Cle[]>
/** Classes de sang : une par réseau, pour les allumer et les régler séparément. */
export function classesSang(k = 1, part?: number): Classe[] {
  const s = sang(), R = s.riche, B = s.pauvre
  const l: Classe[] = [{ nom: 'ar', col: R, taille: 0.0017 * k, vitesse: 0.16, densite: 62 }, { nom: 'co', col: R, taille: 0.0011 * k, vitesse: 0.05, densite: 260 }, { nom: 've', col: B, taille: 0.0017 * k, vitesse: 0.12, densite: 58 }, { nom: 'vc', col: B, taille: 0.0011 * k, vitesse: 0.04, densite: 240 }, { nom: 'po', col: '#7A4FB5', taille: 0.0017 * k, vitesse: 0.08, densite: 80 }, { nom: 'pa', col: B, taille: 0.0014 * k, vitesse: 0.09, densite: 130 }, { nom: 'pv', col: R, taille: 0.0014 * k, vitesse: 0.08, densite: 130 },
    ...(['od', 'rd', 'ed'] as const).map((nom) => ({ nom, col: B, taille: 0.0016 * k, part: 0.1, vitesse: 0.11, densite: 210, voies: 5 })), ...(['og', 'rg', 'eg'] as const).map((nom) => ({ nom, col: R, taille: 0.0016 * k, part: 0.1, vitesse: 0.11, densite: 210, voies: 5 }))]
  return part === undefined ? l : l.map((c) => ({ ...c, part }))
}
export function lotsSang(a: Atelier, f: (s: Segment) => boolean = () => true): Lot[] { const t = a.trajets, l = (classe: string, ...c: Cle[]): Lot => ({ classe, segs: t.de(c).filter(f) }); return [l('ar', 'artere'), l('co', 'coronaire'), l('ve', 'veine'), l('vc', 'veineC'), l('po', 'porte'), l('pa', 'pulA'), l('pv', 'pulV'), ...Object.entries(T).map(([k, c]) => ({ classe: k, segs: t.de(c) }))] }
/** Destinations proposées pour suivre un trajet : artère visée, veine de retour. */
const BUTS: Record<string, { nom: string; art: string; vei: string; prep: string; porte?: string }> = {
  pied: { nom: 'Pied', art: 'dorsal-digital-arteries-of-foot-l', vei: 'dorsal-digital-veins-of-foot-l', prep: 'du pied' }, main: { nom: 'Main', art: 'proper-palmar-digital-arteries-l', vei: 'dorsal-digital-veins-of-hand-l', prep: 'de la main' },
  cerveau: { nom: 'Cerveau', art: 'middle-cerebral-artery-m3-segment-l', vei: 'superior-sagittal-sinus', prep: 'du cerveau' }, rein: { nom: 'Rein', art: 'left-renal-artery', vei: 'intrarenal-veins-of-left-kidney', prep: 'du rein' }, coeur: { nom: 'Muscle du cœur', art: 'left-coronary-artery', vei: 'great-cardiac-vein', prep: 'du muscle cardiaque' }, intestin: { nom: 'Intestin et foie', art: 'superior-mesenteric-artery', vei: 'superior-mesenteric-vein', prep: 'de l’intestin', porte: 'hepatic-veins' },
}
const loin = (a: Atelier, id: string, cles: Cle[]) => { let sid = a.atlas.sidParId.get(id); if (sid === undefined) { const c = a.atlas.parId.get(id.replace(/-[lr]$/, '')); sid = c ? a.atlas.structures.find((x) => x.c === c.i && a.trajets.parSid(x.sid).length > 0)?.sid : undefined } const l = sid === undefined ? [] : a.trajets.parSid(sid).filter((s) => cles.includes(s.cle)); return l.length ? l.reduce((b, s) => (s.d0 + s.lon > b.d0 + b.lon ? s : b)) : null }
const N = (l: { p: V3; r: number; sid: number }[]): Noeud[] => l
/** Une boucle complète de sang, de l'oreillette droite jusqu'au retour, pour une destination. */
export function boucle(a: Atelier, but: string, e: number[]) {
  const t = a.trajets, s = sang(), B = BUTS[but], u = (c: Cle, i = 0) => t.ligne(t.de([c])[i]).map((p) => ({ p })) as Noeud[]
  const pa = t.de(['pulA']).filter((x) => x.lon > 0.02).sort((x, y) => y.d0 + y.lon - x.d0 - x.lon).find((x) => t.point(x.o + x.n - 1)[0] > 0.05 && t.point(x.o + x.n - 1)[1] < 1.3)!, fin = t.point(pa.o + pa.n - 1), pv = t.proche(['pulV'], fin)!, art = loin(a, B.art, ['artere', 'coronaire'])!, cible = t.point(art.o + art.n - 1), vei = loin(a, B.vei, ['veine', 'veineC', 'porte']) ?? t.proche(['veine'], cible)!
  const vl = vei.cle === 'veineC' ? t.proche(['veineC'], cible)! : vei, ve = N(t.chaine(vl)), od = t.de(['odSup', 'odInf']).map((x) => t.ligne(x)), der = ve[ve.length - 1].p, entree = od.reduce((b, x) => (Math.hypot(x[0][0] - der[0], x[0][1] - der[1], x[0][2] - der[2]) < Math.hypot(b[0][0] - der[0], b[0][1] - der[1], b[0][2] - der[2]) ? x : b)), hep = B.porte ? loin(a, B.porte, ['veine']) : null, ret = hep ? [...ve, ...N(t.chaine(hep))] : ve
  const pvl = N(t.chaine(pv)), og = t.de(['og']).map((x) => t.ligne(x)).reduce((b, x) => { const z = pvl[pvl.length - 1].p, q = (l: V3[]) => Math.hypot(l[0][0] - z[0], l[0][1] - z[1], l[0][2] - z[2]); return q(x) < q(b) ? x : b })
  return { cible, fin, chemin: new Chemin([
    { l: entree.map((p) => ({ p })), de: e[0], a: e[1], col: s.pauvre }, { l: u('remplD'), de: e[1], a: e[2], col: s.pauvre }, { l: [...u('ejecD'), ...N(t.chaine(pa))], de: e[2], a: e[3], col: s.pauvre }, { l: [{ p: fin }, { p: t.point(pv.o + pv.n - 1) }], de: e[3], a: e[4], col: s.pauvre, col2: s.riche }, { l: [...pvl, ...og.map((p) => ({ p }))], de: e[4], a: e[5], col: s.riche }, { l: u('remplG'), de: e[5], a: e[6], col: s.riche }, { l: [...u('ejecG'), ...N(t.chaine(art))], de: e[6], a: e[7], col: s.riche }, { l: [{ p: cible }, { p: ret[0].p }], de: e[7], a: e[8], col: s.riche, col2: s.pauvre }, { l: ret, de: e[8], a: e[9], col: s.pauvre }]) }
}
const E = [0, 0.07, 0.15, 0.28, 0.36, 0.47, 0.54, 0.74, 0.8, 1], COEUR: V3 = [0.02, 1.295, 0.02]
export const circulation: Processus = {
  id: 'circulation', nom: '', cat: '', duree: 44, precision: 'modele', visite: true, vue: cadre([0, 0.88, 0], 4.1, 0.12, 1.52),
  resume: 'Le cœur envoie le sang dans deux circuits. Le petit passe par les poumons, où le sang se charge en oxygène. Le grand distribue ce sang à tous les organes, puis le ramène au cœur.',
  approfondi: 'Les deux circuits sont montés en série : le débit moyen du cœur droit et celui du cœur gauche sont donc égaux. Une artère quitte le cœur et une veine y revient, quelle que soit l’oxygénation du sang. C’est pourquoi les artères pulmonaires transportent du sang pauvre en oxygène, et les veines pulmonaires du sang riche en oxygène. Le sang de l’intestin fait un détour par le foie, grâce à la veine porte.',
  etapes: [
    { nom: 'Oreillette droite', de: E[0], a: E[1], texte: 'Les deux veines caves ramènent le sang pauvre en oxygène dans l’oreillette (atrium) droite.', cam: cadre(COEUR, 0.42, -0.35, 1.45) },
    { nom: 'Ventricule droit', de: E[1], a: E[2], texte: 'Le sang passe la valve tricuspide et remplit le ventricule droit.', cam: cadre(COEUR, 0.36, -0.1, 1.5) },
    { nom: 'Artère pulmonaire', de: E[2], a: E[3], texte: 'Le ventricule droit se contracte. Le sang franchit la valve pulmonaire et part vers les poumons.', cam: cadre([0.02, 1.32, 0], 0.7, 0, 1.5) },
    { nom: 'Poumons', de: E[3], a: E[4], texte: 'Dans les capillaires des alvéoles, le sang prend de l’oxygène et rend du dioxyde de carbone.', cam: cadre([0.05, 1.3, 0], 0.6, 0.3, 1.5) },
    { nom: 'Oreillette gauche', de: E[4], a: E[5], texte: 'Quatre veines pulmonaires ramènent le sang riche en oxygène dans l’oreillette gauche.', cam: cadre([0.02, 1.31, 0], 0.55, 2.7, 1.45) },
    { nom: 'Ventricule gauche', de: E[5], a: E[6], texte: 'Le sang passe la valve mitrale et remplit le ventricule gauche, dont la paroi est la plus épaisse.', cam: cadre([0.04, 1.285, 0.02], 0.34, 0.7, 1.45) },
    { nom: 'Aorte et artères', de: E[6], a: E[7], texte: 'Le ventricule gauche éjecte le sang dans l’aorte. Les artères se divisent jusqu’aux organes.' },
    { nom: 'Capillaires', de: E[7], a: E[8], texte: 'Dans des vaisseaux plus fins qu’un cheveu, l’oxygène passe vers les cellules. Ce passage est représenté par un trait direct : les capillaires sont trop petits pour le modèle.' },
    { nom: 'Retour veineux', de: E[8], a: E[9], texte: 'Les veines rassemblent le sang et le ramènent vers le cœur.' },
  ],
  limites: 'Les vaisseaux et leur sens d’écoulement viennent du modèle anatomique : les trajets partent du cœur et suivent la ligne centrale de chaque vaisseau. Le passage dans les cavités du cœur et dans les capillaires est simplifié. Vitesses, taille et nombre des particules sont choisis pour être lisibles. Ce n’est pas une simulation de pression ou de débit.',
  sources: ['cardio', 'hemo', 'pulmonaire', 'vaisseaux'],
  options: [{ id: 'but', nom: 'Suivre le sang vers', type: 'choix', v: 'pied', liste: true, options: Object.entries(BUTS).map(([id, b]) => ({ id, nom: b.nom })) }, { id: 'suivre', nom: 'La caméra suit le trajet', type: 'oui', v: false }, { id: 'marque', nom: 'Particule suivie', type: 'oui', v: true }, { id: 'region', nom: 'Isoler une région', type: 'choix', v: '', liste: true, options: [{ id: '', nom: 'Corps entier' }, { id: 'tete', nom: 'Tête' }, { id: 'thorax', nom: 'Thorax' }, { id: 'abdomen', nom: 'Abdomen' }, { id: 'membre-superieur', nom: 'Membre supérieur' }, { id: 'main', nom: 'Main' }, { id: 'membre-inferieur', nom: 'Membre inférieur' }, { id: 'genou', nom: 'Genou' }, { id: 'pied', nom: 'Pied' }] },
    { id: 'arteres', nom: 'Artères', type: 'oui', v: true }, { id: 'veines', nom: 'Veines', type: 'oui', v: true }, { id: 'pulmonaire', nom: 'Circulation pulmonaire', aide: 'Entre le cœur et les poumons', type: 'oui', v: true }, { id: 'systemique', nom: 'Circulation générale', aide: 'Entre le cœur et les organes', type: 'oui', v: true }, { id: 'particules', nom: 'Particules', type: 'oui', v: true }, { id: 'opacite', nom: 'Opacité des vaisseaux', type: 'curseur', v: 0.3, min: 0.05, max: 1, pas: 0.05 }, { id: 'freq', nom: 'Fréquence du cœur', type: 'curseur', v: 70, min: 40, max: 180, pas: 5, unite: '/min' }],
  legende: [{ col: 'riche', nom: 'Sang riche en oxygène' }, { col: 'pauvre', nom: 'Sang pauvre en oxygène' }, { col: '#7A4FB5', nom: 'Sang de la veine porte, vers le foie' }],
  async creer(a) {
    const co = new Coeur(a), marque = new Marqueur(a); let b = boucle(a, 'pied', E), o: Record<string, any> = Object.fromEntries(this.options!.map((x) => [x.id, x.v])), phase = 0, ligne: ReturnType<typeof trait> | null = null, reg = ''
    const pulm = new Set(a.trajets.de(['pulA', 'pulV']).map((s) => s.sid)), tracer = () => { if (ligne) { a.schema.remove(ligne); ligne.geometry.dispose() } ligne = trait(a, b.chemin.pts.map((x) => x.p), a.sombre ? '#FFFFFF' : '#15171A', 0.0011, 0.32) }
    const montrer = async () => {
      const ar = o.opacite * (o.arteres ? 1 : 0), ve = o.opacite * (o.veines ? 1 : 0), PA = a.trajets.de(['pulA']).map((s) => s.sid), PV = a.trajets.de(['pulV']).map((s) => s.sid), sys = o.systemique ? 1 : 0, pu = o.pulmonaire ? 1 : 0, s = sang()
      const p = a.montrer({ sys: { arteres: ar * sys, veines: ve * sys, coeur: 0.42, squelette: 0.05, peau: 0.05, respiratoire: o.pulmonaire ? 0.07 : 0 } }); for (const x of PA) { a.O.set(x, ar * pu); a.C.set(x, s.pauvre) } for (const x of PV) { a.O.set(x, ve * pu); a.C.set(x, s.riche) }
      for (const x of a.sids('superior-vena-cava', 'inferior-vena-cava-thoracic-part', 'ascending-aorta', 'pulmonary-trunk')) if (!a.O.has(x)) a.O.set(x, Math.max(0.12, o.opacite)); if (o.region) await a.isoler(o.region, ['arteres', 'veines']); else await a.appliquer(); return p
    }
    const semer = () => { const vis = (s: Segment) => !o.region || pulm.has(s.sid) || (a.O.get(s.sid) ?? 1) > 0; a.flux.charger(classesSang(), lotsSang(a, vis)); reg = o.region }
    const allumer = () => { const p = o.particules, f = a.flux, on = (n: string, v: boolean) => f.regler(n, { actif: v && p }); on('ar', o.arteres && o.systemique); on('co', o.arteres && o.systemique); on('ve', o.veines && o.systemique); on('vc', o.veines && o.systemique); on('po', o.veines && o.systemique); on('pa', o.arteres && o.pulmonaire); on('pv', o.veines && o.pulmonaire); for (const n of ['od', 'rd', 'ed', 'og', 'rg', 'eg']) on(n, true) }
    tracer(); await montrer(); semer(); allumer()
    return {
      image(u, dt) { phase = pasCycle(phase, Math.max(0, dt), o.freq); const e = co.image(phase); debiterCoeur(a, e); const v = 0.35 + 1.9 * e.ejection; for (const n of ['ar', 'pa', 'co']) a.flux.debiter(n, n === 'co' ? 0.5 + 0.9 * (1 - e.k) : v); a.flux.avancer(dt * Math.sqrt(o.freq / 70)); const q = b.chemin.en(u); marque.placer(a.point(q.p), q.col) },
      async options(v) { const but = v.but !== o.but, dess = ['opacite', 'arteres', 'veines', 'pulmonaire', 'systemique', 'region'].some((k) => v[k] !== o[k]); o = { ...v }; if (but) { b = boucle(a, o.but, E); tracer() } if (dess) await montrer(); if (reg !== o.region) semer(); allumer(); marque.voir(o.marque); if (ligne) ligne.visible = o.marque },
      suivre(u) { if (!o.suivre) return null; const q = b.chemin.en(u), c = a.point(q.p), d = u < E[6] ? 0.55 : 1.1; return { c, d } },
      mesures: () => [['Fréquence du cœur', `${o.freq} battements par minute`]],
    }
  },
}
/** Vue éclatée : écartement de chaque pièce, en mètres. */
const ECLATE: [string[], V3][] = [[['right-atrium'], [-0.075, 0.01, 0.01]], [['right-ventricle', 'anterior-papillary-muscle-of-right-ventricle', 'inferior-papillary-muscle-of-right-ventricle', 'septal-papillary-muscle-of-right-ventricle'], [-0.01, -0.05, 0.05]], [['left-ventricle', 'inferior-papillary-muscle-of-left-ventricle'], [0.085, -0.03, 0]], [['left-atrium'], [0.06, 0.065, -0.05]], [['inferior-leaflet-of-right-atrioventricular-valve', 'septal-leaflet-of-right-atrioventricular-valve', 'superior-leaflet-of-right-atrioventricular-valve'], [-0.045, -0.035, 0.03]], [['posterior-leaflet-of-left-atrioventricular-valve', 'anterior-leaflet-of-left-atrioventricular-valve'], [0.05, 0.018, -0.02]], [['left-coronary-leaflet', 'right-coronary-leaflet', 'non-coronary-leaflet'], [-0.005, 0.035, 0]], [['left-semilunar-leaflet-of-pulmonary-valve', 'right-semilunar-leaflet-of-pulmonary-valve', 'anterior-semilunar-leaflet-of-pulmonary-valve'], [0.005, 0.03, 0.045]], [['ascending-aorta', 'aortic-arch'], [-0.01, 0.07, 0]], [['pulmonary-trunk', 'bifurcation-of-pulmonary-trunk', 'left-pulmonary-artery', 'right-pulmonary-artery'], [0.02, 0.07, 0.05]], [['superior-vena-cava'], [-0.085, 0.05, 0]], [['inferior-vena-cava-thoracic-part'], [-0.085, -0.03, 0]], [['right-superior-pulmonary-vein', 'right-inferior-pulmonary-vein', 'left-superior-pulmonary-vein', 'left-inferior-pulmonary-vein'], [0.075, 0.085, -0.09]]]
const NOMS_ECLATE = [['Oreillette droite', 'right-atrium'], ['Ventricule droit', 'right-ventricle'], ['Oreillette gauche', 'left-atrium'], ['Ventricule gauche', 'left-ventricle'], ['Valve tricuspide', 'superior-leaflet-of-right-atrioventricular-valve'], ['Valve mitrale', 'anterior-leaflet-of-left-atrioventricular-valve'], ['Valve aortique', 'right-coronary-leaflet'], ['Valve pulmonaire', 'anterior-semilunar-leaflet-of-pulmonary-valve']] as const, AURICULE: V3 = [0.058, 1.312, 0.032]
const PH = ['Fin du remplissage', 'Mise en tension', 'Éjection', 'Relâchement', 'Remplissage']
export const coeur: Processus = {
  id: 'coeur', nom: '', cat: '', duree: 0.857, vitesse: 0.25, precision: 'reconstruit', vue: cadre([0.022, 1.29, 0.024], 0.4, 0.32, 1.42),
  resume: 'Le cœur est une double pompe. Les oreillettes finissent de remplir les ventricules, puis les ventricules se contractent ensemble. Les valves empêchent le sang de revenir en arrière.',
  approfondi: 'La systole ventriculaire commence par une courte phase où toutes les valves sont fermées : la pression monte sans changement de volume. Les valves aortique et pulmonaire s’ouvrent quand la pression du ventricule dépasse celle de l’artère. Au début du relâchement, toutes les valves sont de nouveau fermées. L’essentiel du remplissage se fait ensuite passivement ; la contraction des oreillettes apporte le complément. Quand la fréquence augmente, la diastole raccourcit plus que la systole.',
  etapes: [
    { nom: PH[0], de: 0, a: 0.125, texte: 'Les oreillettes se contractent et poussent un dernier volume de sang dans les ventricules.' }, { nom: PH[1], de: 0.125, a: 0.19, texte: 'Les ventricules commencent à se contracter. Les valves mitrale et tricuspide se ferment : c’est le premier bruit du cœur. Aucune valve n’est ouverte.' },
    { nom: PH[2], de: 0.19, a: 0.5, texte: 'Les valves aortique et pulmonaire s’ouvrent. Le sang est éjecté vers l’aorte et vers les poumons.' }, { nom: PH[3], de: 0.5, a: 0.6, texte: 'Les ventricules se relâchent. Les valves aortique et pulmonaire se ferment : c’est le deuxième bruit.' }, { nom: PH[4], de: 0.6, a: 1, texte: 'Les valves mitrale et tricuspide s’ouvrent. Le sang accumulé dans les oreillettes descend dans les ventricules.' },
  ],
  limites: 'La forme du cœur, ses cavités, ses valves et ses piliers viennent du modèle anatomique. Le mouvement est une déformation pédagogique calée sur les phases du cycle, pas un enregistrement ni une simulation mécanique. Les feuillets antérieurs des valves mitrale et tricuspide manquent dans le modèle d’origine : ils ont été reconstruits.',
  sources: ['cycle', 'cardio', 'debit'],
  options: [{ id: 'vue', nom: 'Vue', type: 'choix', v: 'coupe', options: [{ id: 'exterieur', nom: 'Extérieur' }, { id: 'transparent', nom: 'Transparent' }, { id: 'coupe', nom: 'Coupe' }, { id: 'eclate', nom: 'Éclaté' }] }, { id: 'position', nom: 'Position de la coupe', type: 'curseur', v: 0.5, min: 0, max: 1, pas: 0.01 }, { id: 'freq', nom: 'Fréquence', type: 'curseur', v: 70, min: 40, max: 180, pas: 5, unite: '/min' }, { id: 'vaisseaux', nom: 'Gros vaisseaux', type: 'oui', v: true }, { id: 'coronaires', nom: 'Vaisseaux coronaires', type: 'oui', v: true }, { id: 'flux', nom: 'Mouvement du sang', type: 'oui', v: true }, { id: 'noms', nom: 'Noms', type: 'oui', v: true }],
  legende: [{ col: 'riche', nom: 'Sang riche en oxygène' }, { col: 'pauvre', nom: 'Sang pauvre en oxygène' }],
  async creer(a) {
    const co = new Coeur(a); let o: Record<string, any> = Object.fromEntries(this.options!.map((x) => [x.id, x.v])), e = cycle(0), eclate = false
    const GV = ['ascending-aorta', 'aortic-arch', 'pulmonary-trunk', 'bifurcation-of-pulmonary-trunk', 'left-pulmonary-artery', 'right-pulmonary-artery', 'superior-vena-cava', 'inferior-vena-cava-thoracic-part', 'right-superior-pulmonary-vein', 'right-inferior-pulmonary-vein', 'left-superior-pulmonary-vein', 'left-inferior-pulmonary-vein'], CO = [...new Set(a.trajets.de(['coronaire', 'veineC']).map((s) => s.sid))]
    const n: V3 = (() => { const v: V3 = [0.62, -0.2, 0.76], l = Math.hypot(...v); return v.map((x) => x / l) as V3 })()
    const montrer = async () => {
      const t = o.vue === 'transparent' ? 0.32 : 1, ec = o.vue === 'eclate'; co.eclater(ec ? 1 : 0, ECLATE); if (ec !== eclate) { eclate = ec; const P = a.m.camera.pose; a.m.camera.aller({ d: P.d * (ec ? 1.75 : 1 / 1.75) }, 500) } await a.montrer({ sys: { coeur: t }, ids: [[GV, o.vaisseaux ? (o.vue === 'transparent' ? 0.3 : 1) : 0]] }); for (const s of CO) a.O.set(s, o.coronaires && !ec ? 1 : 0)
      const c0 = n[0] * 0.03 + n[1] * 1.285 + n[2] * 0.032; a.couper(o.vue === 'coupe' ? [n, -(c0 + (o.position - 0.5) * 0.1)] : null); await a.appliquer()
    }
    const S = new Set([...a.sids(...GV), ...CO]); a.flux.charger(classesSang(0.72, 0.1), lotsSang(a, (s) => S.has(s.sid))); await montrer()
    return {
      image(u, dt) { e = co.image(u); debiterCoeur(a, e); const v = 0.12 + 2.3 * e.ejection; for (const x of ['ar', 'pa']) a.flux.debiter(x, v); a.flux.debiter('co', 0.3 + 1.1 * (1 - e.k)); a.flux.avancer(dt * 0.9) },
      async options(v) { o = { ...v }; coeur.duree = 60 / o.freq; await montrer(); a.flux.visible(o.flux && o.vue !== 'eclate') },
      mesures: () => [['Phase', PH[e.phase]], ['Volume du ventricule gauche', `environ ${e.volume} mL`], ['Valves mitrale et tricuspide', e.av > 0.05 ? 'ouvertes' : 'fermées'], ['Valves aortique et pulmonaire', e.sl > 0.05 ? 'ouvertes' : 'fermées']],
      reperes: () => (!o.noms ? [] : o.vue === 'eclate' ? NOMS_ECLATE.map(([t, id]) => { const x = a.sids(id)[0], E = co.ecart.get(x) ?? [0, 0, 0]; return { t, fixe: true, p: a.atlas.structures[x].ctr.map((c, i) => c + E[i]) as V3 } }) : [{ t: 'Oreillette droite', p: [-0.026, 1.3, 0.022] }, { t: 'Oreillette gauche', p: AURICULE }, { t: 'Ventricule droit', p: [0.022, 1.265, 0.056] }, { t: 'Ventricule gauche', p: [0.055, 1.272, 0.028] }, ...(o.vaisseaux ? [{ t: 'Aorte', p: [0.007, 1.352, 0.026] as V3 }, { t: 'Tronc pulmonaire', p: [0.029, 1.34, 0.045] as V3 }] : [])]),
    }
  },
}
