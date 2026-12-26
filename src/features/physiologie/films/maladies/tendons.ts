/** Tendons, bourses et capsules : surcharge, usure, rupture, frottement. */
import type { V3 } from '@/data/atlas'
import type { Processus } from '@/engine/physiology/atelier'
import { rigide } from '@/engine/physiology/piece'
import type { Schema } from '@/engine/physiology/schema'
import { bosse, cadre, lis, melCol, type V } from '../commun'
import { oui } from '../schemas'
import { Corps, Epanchement, maladie, pas, type Plan } from './base'
import { Fibres, type EtatFibres } from './fibres'
import { SANG } from './ligaments'
export const LEG = [{ col: '#EFE4CC', nom: 'Collagène' }, { col: '#7463B4', nom: 'Cellules du tendon' }, { col: '#D0504A', nom: 'Vaisseaux' }]
/** Fibres au microscope dont l'état dépend seulement de l'instant. */
const fib = (S: Schema, e: (u: number, o: V, t: number) => EtatFibres): Plan => { const F = new Fibres(S); let t = 0; return { image(u, dt, o) { t += dt; F.poser({ t, ...e(u, o, t) }) }, reperes: () => F.reperes() } }
/** Tendinopathie : efforts répétés, cellules rondes, fibres désordonnées, vaisseaux, puis remise en charge. */
export const usure = (S: Schema, guerit = 0.75) => fib(S, (u, _o, t) => { const m = lis(0.3, 0.62, u) * (1 - guerit * lis(0.8, 1, u)), ef = u < 0.12 ? 0 : u < 0.62 ? 0.5 + 0.5 * Math.sin(t * 5) : u > 0.78 ? 0.5 + 0.5 * Math.sin(t * 2) : 0; return { tire: ef * 0.95, cellules: lis(0.28, 0.5, u) * (1 - guerit * lis(0.82, 1, u)), desordre: 0.85 * m, vaisseaux: 0.9 * lis(0.46, 0.64, u) * (1 - guerit * lis(0.84, 1, u)), rompu: 0.12 * lis(0.3, 0.45, u), ecart: 0.02 * lis(0.3, 0.45, u) * (1 - lis(0.82, 0.98, u)), comble: 0 } })
const rigideX = (x: number) => rigide([0, 0, 0], [0, 1, 0], 0, [x, 0, 0])
/** Effort en boucle : 0 à 1 à 0. */
const va = (t: number, v = 1) => 0.5 - 0.5 * Math.cos(t * v * 6.283)
export const FILMS: Processus[] = [
  maladie({
    id: 'tendinopathie', duree: 24, sources: ['tendinopathieAchille', 'tendinose', 'tendonRotulien'], vue: cadre([-0.078, 0.17, -0.06], 0.62, -2.35, 1.42), large: 0.9,
    resume: 'Un tendon trop sollicité, sans repos suffisant, n’arrive plus à se réparer. Ses fibres se désorganisent, il s’épaissit et devient douloureux.',
    approfondi: 'On parlait de « tendinite », comme d’une inflammation. Les études de tissus montrent surtout une réparation qui échoue : cellules plus nombreuses et arrondies, collagène fin et désordonné, eau en excès, petits vaisseaux et nerfs qui envahissent le tendon. L’inflammation classique y est discrète, d’où le terme de tendinopathie. Un tendon s’adapte lentement : c’est la hausse trop rapide de la charge qui le dépasse. Le repos complet l’affaiblit ; ce qui le reconstruit, c’est une charge progressive et régulière pendant des semaines. Le même mécanisme touche le tendon calcanéen, le ligament patellaire, la coiffe des rotateurs ou le coude.',
    etapes: pas(`0|Tendon sain|Ses fibres de collagène, bien parallèles, transmettent la force du muscle à l’os. Quelques cellules plates les entretiennent.
.12|Des efforts répétés|À chaque foulée, le tendon s’étire puis se raccourcit comme un ressort. Il a besoin de repos entre deux séances.
.3|La réparation déborde|La charge augmente trop vite. De petites lésions s’ajoutent : les cellules s’arrondissent et se multiplient.
.46|Le désordre|Le nouveau collagène est fin et emmêlé. Des vaisseaux et des nerfs envahissent le tendon, qui s’épaissit.
.62|La douleur|Raide au réveil, sensible à l’appui et au début de l’effort : le tendon supporte moins de charge qu’avant.
.8|La remise en charge|Des exercices lents et progressifs guident les cellules. Les fibres se réalignent en plusieurs semaines ou mois.`, { 2: cadre([-0.078, 0.1, -0.075], 0.34, -2.35, 1.42), 3: cadre([-0.078, 0.1, -0.075], 0.34, -2.35, 1.42) }),
    limites: 'Le tendon, les muscles et les os viennent du modèle. L’épaississement et les couleurs sont accentués. La vue au microscope résume ce que montrent les prélèvements de tissus.',
    options: [oui('muscles', 'Muscles du mollet'), oui('noms', 'Noms')], legende: LEG, structures: ['calcaneal-tendon', 'soleus-muscle', 'medial-head-of-gastrocnemius'],
    async corps(a) {
      const T = 'calcaneal-tendon-r', M = ['medial-head-of-gastrocnemius-r', 'lateral-head-of-gastrocnemius-r', 'soleus-muscle-r'], c = await Corps.faire(a, { montre: (o) => ({ sys: { squelette: 1 }, ids: [[M, o.muscles === false ? 0 : 0.96]] }), vivantes: { [T]: { axe: [0, 1, 0], tache: [-0.079, 0.075, -0.082] } } }), h = c.halo(), p = c.piece[T]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) {
        c.t += dt; const act = u > 0.12 && u < 0.62 ? 1 : u >= 0.8 ? 0.8 : 0, k = act * va(c.t, u > 0.8 ? 0.35 : 0.9), m = lis(0.3, 0.62, u) * (1 - 0.7 * lis(0.82, 1, u)); c.rig!.poser({ 'cheville.d': 12 - 36 * k, 'orteils.d': 18 * k, 'genou.d': 6 }); p.gonfler(0.0042 * m, 0.26, 0.14).tacher('#C8463E', 0.8 * m, 0.05); const q = c.pt(T, [-0.079, 0.075, -0.084]); h.battre(c.t, q, 0.03, 0.5 * Math.max(0.35 * m, lis(0.6, 0.66, u) * (1 - lis(0.84, 0.97, u))))
      }, reperes: (_u, o) => (o.noms ? [c.rep('Tendon calcanéen (Achille)', T, false, [-0.079, 0.085, -0.082]), c.rep('Calcanéus', 'calcaneus-r', true, [-0.08, 0.04, -0.075]), ...(o.muscles ? [c.rep('Muscles du mollet', M[0], true, [-0.06, 0.3, -0.09])] : [])] : []), mesures: (u) => [['Fibres', u < 0.3 ? 'parallèles' : u < 0.8 ? 'désordonnées' : 'se réalignent'], ['Charge', u < 0.12 ? 'habituelle' : u < 0.62 ? 'trop vite augmentée' : u < 0.8 ? 'mal supportée' : 'progressive']] }
    },
    micro: (S) => usure(S),
  }),
  maladie({
    id: 'rupture-achille', duree: 20, sources: ['ruptureAchille', 'cicatriceLigament'], vue: cadre([-0.08, 0.2, -0.06], 0.72, -2.35, 1.42), large: 0.85,
    resume: 'Lors d’un démarrage ou d’un saut, le tendon le plus solide du corps cède d’un coup. Beaucoup croient avoir reçu un coup de pied derrière la cheville.',
    approfondi: 'La rupture se produit souvent à quelques centimètres au-dessus du talon, une zone moins bien irriguée, sur un tendon déjà fragilisé sans que la personne le sache. On peut encore plier la cheville grâce à d’autres muscles, ce qui fait manquer le diagnostic ; mais monter sur la pointe du pied devient impossible. Le test de Thompson consiste à presser le mollet : si le pied ne bouge pas, le tendon ne transmet plus la force. Le traitement rapproche les deux bouts, par chirurgie ou par une botte pied pointé, avec une remise en mouvement précoce et encadrée.',
    etapes: pas(`0|Tendon sain|Le tendon calcanéen relie les muscles du mollet au talon. Il propulse le corps à chaque pas.
.12|Le démarrage|Le pied pousse au moment où la cheville se plie : le muscle tire alors que le tendon est déjà étiré.
.27|La rupture|Le tendon lâche, avec un claquement. Les fibres se séparent quelques centimètres au-dessus du talon.
.42|Le mollet remonte|Libérés, les muscles se rétractent. Un creux se sent sous la peau et la poussée du pied disparaît.
.6|Rapprocher les bouts|Le pied est maintenu pointé, avec ou sans opération. Le collagène jeune comble l’espace.
.8|Le renforcement|La cicatrice s’épaissit et s’aligne pendant des mois. L’appui et les exercices reprennent par paliers.`, { 2: cadre([-0.079, 0.1, -0.075], 0.36, -2.35, 1.42), 4: cadre([-0.079, 0.1, -0.075], 0.4, -2.35, 1.42) }),
    limites: 'Le tendon, les muscles et les os viennent du modèle. L’écart entre les bouts et la remontée du mollet sont illustrés ; ils varient selon les personnes.',
    options: [oui('muscles', 'Muscles du mollet'), oui('noms', 'Noms')], legende: [{ col: '#EFE4CC', nom: 'Collagène' }, { col: '#A5282B', nom: 'Sang' }, { col: '#8FCB9B', nom: 'Fibroblastes' }], structures: ['calcaneal-tendon', 'soleus-muscle', 'medial-head-of-gastrocnemius'],
    async corps(a) {
      const T = 'calcaneal-tendon-r', M = ['medial-head-of-gastrocnemius-r', 'lateral-head-of-gastrocnemius-r', 'soleus-muscle-r'], ms = a.sids(...M), c = await Corps.faire(a, { montre: (o) => ({ sys: { squelette: 1 }, ids: [[M, o.muscles === false ? 0 : 0.96]] }), vivantes: { [T]: { axe: [0, 1, 0] } } }), h = c.halo(), sg = new Epanchement(c.S, 200, 0.001, SANG), p = c.piece[T]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) {
        c.t += dt; const g = lis(0.13, 0.24, u) * (1 - lis(0.28, 0.36, u)), r = lis(0.27, 0.31, u), f = lis(0.6, 0.76, u), m = lis(0.8, 0.98, u), rem = lis(0.4, 0.5, u) * (1 - lis(0.58, 0.68, u)); c.rig!.poser({ 'cheville.d': 6 + 16 * g - 22 * lis(0.58, 0.66, u) * (1 - 0.8 * m), 'orteils.d': 14 * g, 'genou.d': 4 + 14 * g })
        for (const s of ms) { a.m.etat.gonfler(s, 0.1 * rem); a.m.etat.deplacer(s, 0, 0.016 * rem, 0) } a.m.etat.sale(); p.dechirer(0.3, 0.03 * r * (1 - f) + 0.0001, { portee: 1.4, retrait: 0.45, frange: 0.09 * (1 - 0.92 * f), brins: 9, mince: 0.0012 * r * (1 - f) }).cicatrice('#DE8A7E', r * (1 - 0.7 * m)).gonfler(0.0022 * f, 0.3, 0.12); if (f > 0.97) p.entier()
        const q = c.pt(T, [-0.079, 0.092, -0.082]), i = lis(0.3, 0.42, u) * (1 - lis(0.64, 0.84, u)); h.battre(c.t, q, 0.03, 0.55 * Math.max(bosse(0.24, 0.42, u), 0.6 * i)); sg.poser(q, lis(0.29, 0.46, u) * (1 - lis(0.6, 0.76, u)), [0.012, 0.024, 0.012], c.t)
      }, reperes: (u, o) => (o.noms ? [c.rep(u < 0.28 || u > 0.7 ? 'Tendon calcanéen' : 'Tendon rompu', T, false, [-0.079, 0.092, -0.084]), c.rep('Calcanéus', 'calcaneus-r', true, [-0.08, 0.035, -0.08]), ...(o.muscles ? [c.rep('Muscles du mollet', M[0], true, [-0.06, 0.32, -0.09])] : [])] : []), mesures: (u) => [['Tendon', u < 0.27 ? 'intact' : u < 0.6 ? 'rompu' : u < 0.8 ? 'se comble' : 'cicatrisé'], ['Montée sur la pointe', u < 0.27 ? 'possible' : u < 0.85 ? 'impossible' : 'revient peu à peu']] }
    },
    micro: (S) => fib(S, (u) => { const r = lis(0.27, 0.32, u); return { tire: lis(0.12, 0.27, u) * (1 - lis(0.3, 0.4, u)), rompu: 1.01, ecart: 0.055 * r * (1 - 0.35 * lis(0.6, 0.7, u)), desordre: 0.3, cellules: 0.35, sang: lis(0.29, 0.42, u) * (1 - lis(0.58, 0.7, u)), defense: lis(0.42, 0.54, u) * (1 - lis(0.62, 0.76, u)), fibro: lis(0.6, 0.72, u) * (1 - lis(0.9, 1, u)), comble: lis(0.62, 0.8, u), aligne: lis(0.8, 0.98, u), vaisseaux: lis(0.6, 0.7, u) * (1 - lis(0.88, 0.99, u)) } }),
  }),
  maladie({
    id: 'coiffe', duree: 24, sources: ['coiffe', 'coiffeSports', 'bursiteSousAcromiale'], vue: cadre([-0.15, 1.385, -0.045], 0.42, -0.5, 1.05), large: 1.05,
    resume: 'Quatre muscles entourent l’épaule et gardent la tête de l’humérus centrée. Leur tendon le plus exposé, celui du supra-épineux, s’use puis peut se percer.',
    approfondi: 'Supra-épineux, infra-épineux, petit rond et subscapulaire forment la coiffe des rotateurs. Le supra-épineux passe sous l’acromion, dans un espace étroit où glisse une bourse. Avec l’âge et les efforts bras levés, son tendon se désorganise ; une fissure partielle peut s’étendre et devenir un trou. Les autres muscles compensent souvent : beaucoup de ruptures ne font pas mal, surtout après 60 ans. La rééducation renforce ces muscles et suffit dans de nombreux cas ; la réparation chirurgicale se discute surtout après un accident récent ou en cas de perte de force.',
    etapes: pas(`0|Épaule saine|Les tendons de la coiffe recouvrent la tête de l’humérus. Ils la plaquent contre l’omoplate quand le bras se lève.
.14|Sous l’acromion|À chaque élévation du bras, le tendon du supra-épineux glisse dans un espace étroit, protégé par une bourse.
.32|Le tendon s’irrite|Trop d’efforts bras levés, ou l’usure du temps : le tendon s’épaissit, la bourse gonfle. Lever le bras fait mal.
.48|La fissure|Les fibres abîmées s’ouvrent, d’abord sur une partie de l’épaisseur du tendon.
.62|La rupture|Le trou traverse le tendon et le muscle se rétracte. Le bras monte moins haut et perd de la force.
.8|Compenser ou réparer|Les autres muscles de la coiffe se renforcent. Si besoin, un chirurgien refixe le tendon sur l’os.`, { 3: cadre([-0.165, 1.4, -0.042], 0.24, -0.5, 0.95), 4: cadre([-0.165, 1.4, -0.042], 0.28, -0.5, 0.95) }),
    limites: 'Os, muscles et bourse viennent du modèle ; le deltoïde est masqué. La taille du trou est illustrée. Le rôle exact du frottement sous l’acromion est discuté : l’usure interne du tendon compte beaucoup.',
    options: [oui('noms', 'Noms')], legende: LEG, structures: ['supraspinatus-muscle', 'infraspinatus-muscle', 'subscapularis-muscle', 'teres-minor-muscle', 'subacromial-bursa'],
    async corps(a) {
      const T = 'supraspinatus-muscle-r', B = 'subacromial-bursa-r', c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[['infraspinatus-muscle-r', 'subscapularis-muscle-r', 'teres-minor-muscle-r'], 0.96], [['articular-cartilage-of-head-of-humerus-r'], 1], [['radius-r', 'ulna-r'], 1]] }, vivantes: { [T]: { axe: [-1, 0.12, 0.2], lat: [0, 0, 1], tache: [-0.186, 1.4, -0.036] }, [B]: {} } }), h = c.halo(), p = c.piece[T], b = c.piece[B]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) {
        c.t += dt; const m = lis(0.32, 0.46, u), f = lis(0.48, 0.58, u), r = lis(0.62, 0.7, u), rep = lis(0.86, 0.96, u), am = u < 0.14 ? 0 : u < 0.32 ? 1 : u < 0.48 ? 0.8 : u < 0.62 ? 0.62 : u < 0.86 ? 0.4 : 0.9, e = 6 + 86 * am * va(c.t, 0.28); c.rig!.poser({ 'epaule.elev.d': e, 'epaule.plan.d': 28, 'coude.d': 20 })
        p.dechirer(0.86, (0.0025 * f + 0.011 * r) * (1 - rep) + 1e-6, { portee: -0.25 + 0.55 * f + 1.1 * r, retrait: 0.5, frange: 0.05, brins: 7 }).tacher('#C8463E', 0.75 * m * (1 - 0.7 * rep), 0.035).gonfler(0.001 * m * (1 - f), 0.85, 0.1).cicatrice('#DE8A7E', rep); if (f < 0.01) p.entier(); b.teindre('#E0483F', 0.7 * m * (1 - rep)).gonfler(0.0016 * m * (1 - 0.8 * rep)).opacite(0.75); const q = c.pt(T, [-0.18, 1.402, -0.036]); h.battre(c.t, q, 0.026, 0.42 * m * (1 - rep) * (0.5 + 0.5 * (e > 50 ? 1 : 0.3)))
      }, reperes: (u, o) => (o.noms ? [c.rep('Supra-épineux', T, false, [-0.13, 1.398, -0.058]), c.rep('Bourse sous-acromiale', B, true), c.rep('Acromion', 'scapula-r', true, [-0.166, 1.413, -0.04]), c.rep('Infra-épineux', 'infraspinatus-muscle-r', true, [-0.16, 1.385, -0.075]), ...(u > 0.5 && u < 0.86 ? [c.rep(u < 0.62 ? 'Fissure' : 'Rupture du tendon', T, false, [-0.182, 1.401, -0.036])] : [])] : []), mesures: (u) => [['Tendon', u < 0.32 ? 'sain' : u < 0.48 ? 'irrité, épaissi' : u < 0.62 ? 'fissuré en partie' : u < 0.86 ? 'percé' : 'compensé ou réparé'], ['Bras levé', u < 0.32 ? 'sans gêne' : u < 0.62 ? 'douloureux' : u < 0.86 ? 'limité' : 'en progrès']] }
    },
    micro: (S) => fib(S, (u, _o, t) => { const f = lis(0.48, 0.58, u), r = lis(0.62, 0.7, u); return { tire: u < 0.62 && u > 0.14 ? 0.5 + 0.5 * Math.sin(t * 3) : 0, cellules: lis(0.32, 0.46, u), desordre: 0.8 * lis(0.32, 0.5, u) * (1 - 0.6 * lis(0.86, 1, u)), vaisseaux: 0.8 * lis(0.36, 0.5, u), rompu: 0.45 * f + 0.6 * r, ecart: 0.02 * f + 0.034 * r, comble: lis(0.82, 0.95, u), aligne: 0.6 * lis(0.88, 1, u), fibro: lis(0.8, 0.92, u) } }),
  }),
  maladie({
    id: 'coude-tennis', duree: 20, sources: ['epicondylite', 'tendinose'], vue: cadre([-0.25, 1.09, 0.07], 0.52, -1.25, 1.36), large: 1.35,
    resume: 'Les muscles qui relèvent le poignet s’attachent tous au même petit relief du coude. Des gestes répétés abîment ce tendon commun.',
    approfondi: 'On l’appelle épicondylite latérale ou « tennis elbow », mais la plupart des personnes touchées ne jouent pas au tennis : visser, porter, taper ou jardiner suffit. Le tendon du court extenseur radial du carpe est le plus souvent atteint. Au microscope, on trouve la même réparation désordonnée que dans les autres tendinopathies, avec peu de cellules inflammatoires. L’évolution est le plus souvent favorable en quelques mois. Du côté interne du coude, le même problème touche les fléchisseurs du poignet : c’est le « coude du golfeur ».',
    etapes: pas(`0|Coude sain|Les extenseurs du poignet partent d’un relief situé sur le côté externe du coude, l’épicondyle latéral.
.14|Serrer et relever|Dès que la main serre un objet, ces muscles se contractent pour stabiliser le poignet. Leur tendon tire sur l’os.
.34|De petites lésions|Répété des milliers de fois, l’effort dépasse la capacité de réparation. Le tendon se désorganise près de l’os.
.55|La douleur|Elle part du coude et descend dans l’avant-bras. Serrer la main ou soulever une bouteille devient pénible.
.78|Recharger en douceur|Adapter le geste, puis renforcer lentement les extenseurs : le tendon retrouve sa solidité en quelques mois.`, { 2: cadre([-0.25, 1.1, 0.0], 0.28, -1.25, 1.36) }),
    limites: 'Les os et les muscles viennent du modèle. La lésion est accentuée pour être visible.',
    options: [oui('noms', 'Noms')], legende: LEG, structures: ['extensor-carpi-radialis-brevis', 'extensor-digitorum', 'humerus'],
    async corps(a) {
      const T = 'extensor-carpi-radialis-brevis-r', E = 'extensor-digitorum-r', X: V3 = [-0.239, 1.113, -0.03], c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[['extensor-carpi-radialis-longus-r', 'extensor-digiti-minimi-r', 'ulnar-head-of-extensor-carpi-ulnaris-r'], 0.5], [['radial-collateral-ligament-r'], 1]] }, vivantes: { [T]: { axe: [0, 1, 0], tache: X }, [E]: { axe: [0, 1, 0], tache: X } } }), h = c.halo(), p = c.piece[T], q = c.piece[E]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) { c.t += dt; const act = u < 0.14 ? 0 : u < 0.55 ? 1 : u < 0.78 ? 0.3 : 0.7, k = act * va(c.t, u > 0.78 ? 0.35 : 0.8), m = lis(0.34, 0.55, u) * (1 - 0.7 * lis(0.84, 1, u)); c.rig!.poser({ 'coude.d': 78, 'prono.d': 80, 'poignet.flex.d': 18 - 62 * k, 'doigts.d': 60, 'pouce.d': 30 }); for (const z of [p, q]) z.tacher('#C23B34', 0.85 * m, 0.045); p.gonfler(0.0016 * m, 0.96, 0.08); h.battre(c.t, c.pt('humerus-r', X), 0.03, 0.55 * Math.max(0.3 * m, lis(0.55, 0.6, u) * (1 - lis(0.84, 0.97, u)))) },
        reperes: (u, o) => (o.noms ? [c.rep('Épicondyle latéral', 'humerus-r', false, X), c.rep('Court extenseur radial du carpe', T, true, [-0.262, 1.02, -0.02]), ...(u > 0.34 ? [c.rep('Tendon abîmé', T, false, [-0.246, 1.095, -0.028])] : [])] : []), mesures: (u) => [['Tendon commun', u < 0.34 ? 'sain' : u < 0.78 ? 'désorganisé près de l’os' : 'se renforce']] }
    },
    micro: (S) => usure(S),
  }),
  maladie({
    id: 'aponevrosite', duree: 20, sources: ['aponevrosite'], vue: cadre([-0.085, 0.035, 0.0], 0.46, 0.95, 1.95), large: 1.1,
    resume: 'Sous le pied, une bande très solide soutient la voûte. Trop tirée, elle se fragilise à son attache sur le talon : les premiers pas du matin font mal.',
    approfondi: 'L’aponévrose plantaire relie le calcanéus à la base des orteils. Quand les orteils se relèvent, elle se tend et creuse la voûte, comme un treuil. La douleur vient de petites lésions répétées près du talon, avec un tissu épaissi et désorganisé plutôt que vraiment enflammé. L’« épine » visible à la radio n’est pas un clou qui pique : on la trouve aussi chez des personnes sans douleur. L’évolution est longue mais le plus souvent favorable en quelques mois, avec des étirements, un renforcement et un chaussage adapté.',
    etapes: pas(`0|Pied sain|L’aponévrose plantaire s’étend du talon à la base des orteils. Elle tient la voûte comme la corde d’un arc.
.14|À chaque pas|Le talon se lève, les orteils se plient : l’aponévrose se tend et rigidifie le pied pour la poussée.
.34|Trop de tractions|Station debout prolongée, course, prise de poids ou mollet raide : de petites lésions s’accumulent près du talon.
.54|Les premiers pas|La nuit, le tissu se raidit. Au lever, la première traction est la plus douloureuse, puis la gêne diminue.
.78|Assouplir et renforcer|Étirer l’aponévrose et le mollet, puis renforcer le pied : le tissu se réorganise en quelques mois.`, { 2: cadre([-0.083, 0.02, -0.04], 0.24, 0.95, 2.05) }),
    limites: 'Os et aponévrose viennent du modèle. L’épaississement près du talon est accentué.',
    options: [oui('noms', 'Noms')], legende: LEG, structures: ['plantar-aponeurosis', 'calcaneus', 'flexor-digitorum-brevis'],
    async corps(a) {
      const T = 'plantar-aponeurosis-r', X: V3 = [-0.081, 0.013, -0.06], c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[['calcaneal-tendon-r'], 1]] }, vivantes: { [T]: { axe: [0, 0, 1], tache: X } } }), h = c.halo(), p = c.piece[T]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) { c.t += dt; const act = u < 0.14 ? 0 : u < 0.54 ? 1 : u < 0.78 ? 0.8 : 0.6, k = act * va(c.t, u > 0.78 ? 0.3 : 0.7), m = lis(0.34, 0.54, u) * (1 - 0.7 * lis(0.84, 1, u)); c.rig!.poser({ 'cheville.d': 8 - 30 * k, 'orteils.d': -48 * k }); p.tacher('#C23B34', 0.85 * m, 0.045).gonfler(0.0022 * m, 0.06, 0.14).teindre('#F8EDD6', 0.5 + 0.25 * k); h.battre(c.t, c.pt('calcaneus-r', X), 0.026, 0.55 * Math.max(0.3 * m, lis(0.54, 0.58, u) * (1 - lis(0.72, 0.9, u)) * (0.4 + 0.6 * k))) },
        reperes: (u, o) => (o.noms ? [c.rep('Aponévrose plantaire', T, false, [-0.085, 0.017, 0.015]), c.rep('Calcanéus', 'calcaneus-r', true, [-0.08, 0.035, -0.075]), ...(u > 0.34 ? [c.rep('Attache abîmée', T, false, X)] : [])] : []), mesures: (u) => [['Aponévrose', u < 0.34 ? 'saine' : u < 0.78 ? 'épaissie près du talon' : 'se réorganise']] }
    },
    micro: (S) => usure(S),
  }),
  maladie({
    id: 'capsulite', duree: 22, sources: ['capsulite'], vue: cadre([-0.17, 1.36, -0.02], 0.62, -0.35, 1.42), large: 1, nomMicro: 'La capsule',
    resume: 'La poche souple qui entoure l’épaule s’enflamme, s’épaissit et se rétracte. Le bras se bloque peu à peu, puis se libère très lentement.',
    approfondi: 'On l’appelle aussi « épaule gelée ». Elle survient surtout entre 40 et 60 ans, plus souvent chez les femmes et chez les personnes qui ont un diabète ou une maladie de la thyroïde. Des fibroblastes trop actifs produisent un collagène dense, comme dans une cicatrice, et la capsule perd son volume. Signe typique : l’épaule est limitée même quand c’est le soignant qui la bouge, d’abord en rotation externe. La guérison est la règle, mais elle prend souvent un à trois ans et une petite raideur peut rester.',
    etapes: pas(`0|Épaule saine|La capsule est une poche large et souple. Ses plis se déploient quand le bras se lève.
.16|Phase douloureuse|La capsule s’enflamme sans cause évidente. La douleur, surtout la nuit, dure des semaines à des mois.
.38|Phase raide|Des fibroblastes déposent du collagène dense. La capsule s’épaissit, se rétracte et ses plis se collent.
.6|L’épaule gelée|Le bras ne monte plus et ne tourne plus vers l’extérieur, même avec de l’aide. La douleur diminue.
.8|Le dégel|La capsule se remodèle et s’assouplit lentement. Les exercices doux aident à regagner de l’amplitude.`),
    limites: 'La capsule et les os viennent du modèle. Son épaississement et sa rétraction sont accentués pour être visibles.',
    options: [oui('noms', 'Noms')], legende: LEG, structures: ['articular-capsule-of-glenohumeral-joint', 'humerus'],
    async corps(a) {
      const T = 'articular-capsule-of-glenohumeral-joint-r', c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[['articular-cartilage-of-head-of-humerus-r'], 1]] }, vivantes: { [T]: { axe: [-1, 0, 0] } } }), h = c.halo(), p = c.piece[T]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) { c.t += dt; const i = lis(0.16, 0.26, u) * (1 - lis(0.4, 0.62, u)), f = lis(0.38, 0.6, u) * (1 - 0.8 * lis(0.82, 1, u)), am = u < 0.16 ? 1 : 1 - 0.35 * i - 0.62 * f, k = va(c.t, 0.24); c.rig!.poser({ 'epaule.elev.d': 8 + 122 * am * k, 'epaule.plan.d': 20, 'epaule.rot.d': -40 * am * k, 'coude.d': 25, 'scapula.elev.d': 10 * f * k }); p.teindre(melCol('#E2554B', '#D9B48C', lis(0.4, 0.62, u)), 0.75 * Math.max(i, f)).gonfler(0.0008 * i + 0.0022 * f, 0.5, 9).opacite(0.72 + 0.28 * Math.max(i * 0.5, f)); h.battre(c.t, c.pt('humerus-r', [-0.165, 1.382, -0.028]), 0.055, 0.5 * i) },
        reperes: (_u, o) => (o.noms ? [c.rep('Capsule de l’épaule', T, false, [-0.165, 1.358, -0.018]), c.rep('Humérus', 'humerus-r', true, [-0.205, 1.28, -0.03])] : []), mesures: (u) => [['Capsule', u < 0.16 ? 'souple' : u < 0.38 ? 'enflammée' : u < 0.8 ? 'épaisse et rétractée' : 's’assouplit'], ['Élévation du bras', u < 0.16 ? 'complète' : u < 0.38 ? 'douloureuse' : u < 0.8 ? 'très limitée' : 'en progrès']] }
    },
    micro: (S) => fib(S, (u, _o, t) => { const f = lis(0.36, 0.6, u) * (1 - 0.75 * lis(0.82, 1, u)); return { tire: u < 0.16 ? 0.5 + 0.5 * Math.sin(t * 2) : (1 - f) * 0.3 * (0.5 + 0.5 * Math.sin(t * 2)), defense: lis(0.16, 0.28, u) * (1 - lis(0.42, 0.56, u)), vaisseaux: lis(0.18, 0.3, u) * (1 - 0.7 * lis(0.6, 0.8, u)), fibro: lis(0.36, 0.5, u) * (1 - lis(0.82, 0.96, u)), comble: f, aligne: 0.12, desordre: 0.45 * f, cellules: 0.6 * f } }),
  }),
  maladie({
    id: 'bursite', duree: 18, sources: ['bursitePrepatellaire', 'bursiteSousAcromiale'], vue: cadre([-0.085, 0.44, 0.0], 0.4, -0.85, 1.42), large: 1, nomMicro: 'La bourse',
    resume: 'Une bourse est un petit coussin glissant entre la peau, les tendons et les os. Trop comprimée ou infectée, elle se remplit de liquide et gonfle.',
    approfondi: 'Le corps en compte plus d’une centaine. Celle qui se trouve devant la rotule gonfle chez les personnes qui travaillent à genoux ; d’autres se trouvent au coude, à l’épaule, à la hanche ou au talon. Sa paroi produit normalement un film de liquide. Irritée, elle en fabrique beaucoup plus. Le genou lui-même reste mobile : la bourse est en dehors de l’articulation. Une bourse rouge, chaude, avec de la fièvre ou une plaie fait craindre une infection et demande un avis rapide.',
    etapes: pas(`0|Bourse saine|Devant la rotule, une poche presque plate et lubrifiée laisse la peau glisser sur l’os.
.16|La pression|À genoux pendant des heures, ou après un choc, la bourse est écrasée et frotte contre l’os.
.38|Elle s’irrite|Sa paroi s’épaissit et fabrique trop de liquide. Les vaisseaux se dilatent.
.56|Le gonflement|Une boule molle apparaît devant la rotule. Si elle devient chaude et rouge avec de la fièvre, on cherche une infection.
.78|Le retour au calme|Sans pression ni frottement, le liquide se résorbe en quelques semaines.`),
    limites: 'La bourse et les os viennent du modèle. Le gonflement est illustré.',
    options: [oui('noms', 'Noms')], structures: ['subcutaneous-prepatellar-bursa', 'patella', 'patellar-ligament'],
    async corps(a) {
      const T = 'subcutaneous-prepatellar-bursa-r', c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[['patellar-ligament-r', 'quadriceps-tendon-r', 'medial-meniscus-r', 'lateral-meniscus-r', 'articular-cartilage-of-distal-femur-r', 'articular-cartilage-of-tibial-plateau-r'], 1]] }, vivantes: { [T]: {} } }), h = c.halo(), f = c.halo('#F2A60C'), p = c.piece[T], X: V3 = [-0.0851, 0.4414, 0.0205]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) { c.t += dt; const e = lis(0.38, 0.72, u) * (1 - 0.92 * lis(0.8, 1, u)), g = lis(0.14, 0.22, u) * (1 - lis(0.4, 0.5, u)); c.rig!.poser({ 'genou.d': 4 + 84 * g, 'hanche.flex.d': 2 + 6 * g }); p.teindre('#E8685C', 0.35 + 0.4 * e).gonfler(0.0128 * e, 0.5, 0.75).opacite(0.86); const q = c.pt('patella-r', X); f.poser(q, 0.026, 0.6 * g * (0.6 + 0.4 * Math.sin(c.t * 4))); h.battre(c.t, [q[0], q[1], q[2] + 0.004], 0.032, 0.42 * e) },
        reperes: (u, o) => (o.noms ? [c.rep('Bourse prépatellaire', T), c.rep('Rotule (patella)', 'patella-r', true, [-0.1, 0.452, 0.008]), c.rep('Ligament patellaire', 'patellar-ligament-r', true, [-0.084, 0.395, 0.006]), ...(u > 0.16 && u < 0.42 ? [c.rep('Pression', 'patella-r', false, X)] : [])] : []), mesures: (u) => [['Bourse', u < 0.38 ? 'presque plate' : u < 0.8 ? 'gonflée de liquide' : 'se vide']] }
    },
  }),
  maladie({
    id: 'syndrome-rotulien', duree: 20, sources: ['femoroPatellaire'], vue: cadre([-0.085, 0.44, 0.0], 0.42, -0.5, 1.38), large: 0.95,
    resume: 'La rotule coulisse dans une gorge du fémur. Quand la pression y est trop forte ou trop répétée, l’avant du genou devient douloureux.',
    approfondi: 'C’est une cause très fréquente de douleur à l’avant du genou, surtout chez les adolescents et les sportifs. Accroupissement, escaliers et position assise prolongée la réveillent : plus le genou plie, plus la rotule appuie sur le fémur. Le cartilage est souvent normal ; la douleur vient surtout d’une surcharge des tissus autour de la rotule et de l’os situé dessous. La façon dont la hanche contrôle le genou joue un rôle : quand la cuisse tourne vers l’intérieur, la pression se concentre sur le côté externe. Renforcer la cuisse et la hanche est le traitement le mieux démontré.',
    etapes: pas(`0|Genou sain|La rotule est prise dans le tendon du quadriceps. Elle glisse dans une gorge du fémur et sert de poulie.
.16|La flexion|Plus le genou plie, plus la rotule est plaquée contre le fémur : escaliers et squats multiplient cette pression.
.38|Une surcharge|Trop d’efforts d’un coup, ou une cuisse qui tourne vers l’intérieur : la pression se concentre du côté externe.
.58|La douleur|Elle est diffuse, autour ou derrière la rotule. Elle augmente en descendant les escaliers ou assis longtemps.
.78|Mieux répartir|Renforcer cuisse et hanche recentre l’effort. On adapte la charge sans arrêter de bouger.`, { 2: cadre([-0.085, 0.445, 0.0], 0.26, -0.5, 1.38) }),
    limites: 'Os et cartilage viennent du modèle ; le déplacement de la rotule est exagéré. Le lien entre alignement et douleur varie beaucoup d’une personne à l’autre.',
    options: [oui('noms', 'Noms')], structures: ['patella', 'articular-cartilage-of-patella', 'patellar-ligament', 'quadriceps-tendon'],
    async corps(a) {
      const T = 'articular-cartilage-of-patella-r', F = 'articular-cartilage-of-distal-femur-r', c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[['patella-r'], 0.55], [['patellar-ligament-r', 'quadriceps-tendon-r', 'medial-meniscus-r', 'lateral-meniscus-r'], 1], [['rectus-femoris-muscle-r', 'vastus-lateralis-muscle-r', 'vastus-medialis-muscle-r'], 0.35]] }, vivantes: { [T]: { tache: [-0.1, 0.446, 0.003] }, [F]: { tache: [-0.103, 0.46, -0.003] } } }), h = c.halo()
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) { c.t += dt; const act = u < 0.16 ? 0 : 1, m = lis(0.38, 0.55, u) * (1 - 0.85 * lis(0.82, 1, u)), k = act * va(c.t, 0.3); c.rig!.poser({ 'genou.d': 4 + 76 * k, 'hanche.flex.d': 2, 'hanche.rot.d': 7 * m * k }); c.deplacer(['patella-r'], m > 0.01 ? rigideX(-0.0035 * m) : null); c.piece[T].tacher('#D8403C', 0.9 * m, 0.013); c.piece[F].tacher('#D8403C', 0.8 * m, 0.02); h.battre(c.t, c.pt('patella-r', [-0.093, 0.446, 0.01]), 0.034, 0.5 * m * (0.35 + 0.65 * k)) },
        reperes: (_u, o) => (o.noms ? [c.rep('Rotule (patella)', 'patella-r', false, [-0.086, 0.448, 0.018]), c.rep('Gorge du fémur', 'femur-r', true, [-0.082, 0.47, 0.0]), c.rep('Tendon du quadriceps', 'quadriceps-tendon-r', true)] : []), mesures: (u) => [['Appui de la rotule', u < 0.38 ? 'bien réparti' : u < 0.78 ? 'concentré côté externe' : 'mieux réparti']] }
    },
  }),
  maladie({
    id: 'essuie-glace', duree: 18, sources: ['bandelette'], vue: cadre([-0.1, 0.45, -0.02], 0.56, -1.35, 1.42), large: 0.9,
    resume: 'Une longue bande fibreuse descend sur le côté de la cuisse. En course à pied, elle irrite les tissus coincés contre le fémur, près du genou.',
    approfondi: 'Le tractus ilio-tibial part du bassin et se fixe sur le tibia. Vers 30 degrés de flexion, au moment où le pied se pose, il est plaqué contre l’épicondyle latéral du fémur. On imaginait un frottement d’avant en arrière, comme un essuie-glace ; on pense aujourd’hui surtout à une compression répétée de la graisse et des tissus situés dessous. La douleur, sur le côté externe du genou, apparaît souvent après une distance précise et oblige à s’arrêter. Le retour se fait en réduisant la distance et les descentes, puis en renforçant la hanche.',
    etapes: pas(`0|Genou sain|Le tractus ilio-tibial longe la cuisse et passe sur le côté externe du genou.
.16|La foulée|Autour de 30° de flexion, la bande passe sur le relief externe du fémur et comprime les tissus dessous.
.4|L’irritation|Des milliers de foulées, une descente, un entraînement trop vite augmenté : la zone s’échauffe et gonfle.
.6|La douleur|Une brûlure précise sur le côté du genou, toujours au bout de la même distance.
.8|Reprendre par paliers|Moins de distance pendant un temps, puis renforcement de la hanche et reprise progressive.`),
    limites: 'Os et bande fibreuse viennent du modèle. La compression est montrée par une lueur.',
    options: [oui('noms', 'Noms')], structures: ['iliotibial-tract', 'femur', 'tensor-fasciae-latae-muscle'],
    async corps(a) {
      const T = 'iliotibial-tract-r', X: V3 = [-0.127, 0.455, -0.022], c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[['fibular-collateral-ligament-r', 'lateral-meniscus-r', 'patellar-ligament-r'], 1]] }, vivantes: { [T]: { axe: [0, 1, 0], tache: X } } }), h = c.halo(), p = c.piece[T]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) { c.t += dt; const act = u < 0.16 ? 0 : u < 0.6 ? 1 : 0.7, k = act * va(c.t, 0.75), g = 6 + 46 * k, m = lis(0.4, 0.6, u) * (1 - 0.85 * lis(0.84, 1, u)), z = Math.exp(-(((g - 30) / 9) ** 2)) * act; c.rig!.poser({ 'genou.d': g, 'hanche.flex.d': 24 * k - 6 }); p.tacher('#D8403C', 0.9 * m, 0.035).opacite(0.92); h.poser(c.pt('femur-r', X), 0.024 + 0.008 * m, Math.max(0.6 * z, 0.45 * m)) },
        reperes: (_u, o) => (o.noms ? [c.rep('Tractus ilio-tibial', T, false, [-0.138, 0.6, -0.012]), c.rep('Épicondyle latéral du fémur', 'femur-r', true, X), c.rep('Tibia', 'tibia-r', true, [-0.1, 0.4, -0.01])] : []), mesures: (u) => [['Tissus sous la bande', u < 0.4 ? 'sains' : u < 0.8 ? 'irrités' : 'se calment']] }
    },
  }),
]
