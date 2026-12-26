/** Muscles : déchirure, courbatures, crampe, pubalgie, périostite. */
import type { V3 } from '@/data/atlas'
import type { Processus } from '@/engine/physiology/atelier'
import { hasard, type Schema } from '@/engine/physiology/schema'
import { cadre, lis, melCol, type V } from '../commun'
import { oui, P } from '../schemas'
import { Corps, Epanchement, guerison, maladie, pas, type Plan } from './base'
import { SANG } from './ligaments'
import { FibresMuscle, type EtatMuscle } from './muscle'
const LEG = [{ col: '#C8635B', nom: 'Fibre musculaire' }, { col: '#E8DDF2', nom: 'Cellules de défense' }, { col: '#F3C77A', nom: 'Cellules satellites' }]
export const mus = (S: Schema, e: (u: number, o: V, t: number) => EtatMuscle): Plan => { const F = new FibresMuscle(S); let t = 0; return { image(u, dt, o) { t += dt; F.poser({ t, ...e(u, o, t) }) }, reperes: () => F.reperes() } }
const va = (t: number, v = 1) => 0.5 - 0.5 * Math.cos(t * v * 6.283)
const GRADES = { id: 'grade', nom: 'Gravité', type: 'choix' as const, v: '2', options: [{ id: '1', nom: 'Légère' }, { id: '2', nom: 'Moyenne' }, { id: '3', nom: 'Grave' }] }
/** Déchirure d'un muscle au microscope. */
const dech = (S: Schema) => mus(S, (u, o) => { const g = +o.grade; return { contr: lis(0.13, 0.26, u) * (1 - lis(0.3, 0.42, u)) * 0.5, rompu: [0, 0.15, 0.5, 1.01][g], ecart: [0, 0.018, 0.034, 0.05][g] * lis(0.27, 0.33, u), sang: lis(0.29, 0.42, u) * (1 - lis(0.56, 0.7, u)), defense: lis(0.42, 0.54, u) * (1 - lis(0.62, 0.76, u)), satellites: lis(0.56, 0.7, u) * (1 - lis(0.8, 0.94, u)), comble: lis(0.62, 0.86, u), cicatrice: (g > 1 ? 1 : 0.35) * lis(0.7, 0.9, u) } })
export const FILMS: Processus[] = [
  maladie({
    id: 'dechirure-musculaire', duree: 20, sources: ['ischioJambiers', 'mollet', 'dechirure'], vue: cadre([-0.09, 0.62, -0.05], 0.98, -2.55, 1.42), large: 0.75,
    resume: 'En plein sprint, le muscle freine la jambe alors qu’il est étiré. Des fibres cassent, saignent, puis le muscle se régénère.',
    approfondi: 'Les déchirures touchent surtout les muscles qui franchissent deux articulations : ischio-jambiers, droit fémoral, gastrocnémiens. Elles surviennent quand le muscle se contracte tout en s’allongeant, souvent à la jonction entre muscle et tendon. On parle d’élongation quand peu de fibres sont touchées, de déchirure quand un faisceau cède, de rupture quand presque tout le muscle est atteint. Le muscle sait se régénérer : des cellules satellites, en réserve contre les fibres, se multiplient et fusionnent. En parallèle se forme une cicatrice ; une remise en charge précoce et progressive la garde petite et souple. Le premier facteur de risque est une blessure antérieure mal rééduquée.',
    etapes: pas(`0|Muscle sain|Les ischio-jambiers, à l’arrière de la cuisse, plient le genou et freinent la jambe pendant la course.
.12|Le sprint|La jambe part vers l’avant. Le muscle s’étire alors qu’il se contracte pour la freiner : la tension est maximale.
.26|La déchirure|Un faisceau de fibres casse, souvent près du tendon. Douleur vive, comme un coup de poignard, et course stoppée.
.4|Le saignement|Le sang s’étale entre les fibres. Des cellules de défense éliminent les morceaux abîmés pendant quelques jours.
.58|La régénération|Des cellules satellites se multiplient, fusionnent et reconstruisent de jeunes fibres. Une cicatrice se forme aussi.
.8|La remise en charge|Des efforts progressifs orientent les fibres et assouplissent la cicatrice. Reprendre trop tôt expose à la récidive.`, { 2: cadre([-0.09, 0.66, -0.05], 0.5, -2.55, 1.42), 4: cadre([-0.09, 0.66, -0.05], 0.5, -2.55, 1.42) }),
    limites: 'Les muscles et les os viennent du modèle. La place et la taille de la déchirure sont un exemple. La guérison dure de quelques jours à plusieurs mois selon la gravité.',
    options: [GRADES, oui('noms', 'Noms')], legende: LEG, structures: ['long-head-of-biceps-femoris', 'semitendinosus-muscle', 'semimembranosus-muscle'],
    async corps(a) {
      const T = 'long-head-of-biceps-femoris-r', c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[['semitendinosus-muscle-r', 'semimembranosus-muscle-r', 'short-head-of-biceps-femoris-r'], 0.96]] }, vivantes: { [T]: { axe: [0, 1, 0], lat: [-1, 0, 0] } } }), h = c.halo(), sg = new Epanchement(c.S, 260, 0.0014, SANG), p = c.piece[T]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt, o) { c.t += dt; const g = +o.grade, k = guerison(u), r = k.rupt * (1 - k.comble); c.rig!.poser({ 'hanche.flex.d': 38 * k.geste, 'genou.d': 34 * k.geste * (1 - lis(0.2, 0.27, u) * 0.75) })
        p.dechirer(0.62, [0, 0.004, 0.012, 0.03][g] * r + 1e-6, { portee: [0, -0.45, 0.1, 1.3][g], retrait: 0.5, frange: 0.045, brins: 8, mince: [0, 0.001, 0.003, 0.005][g] * r }).cicatrice('#E3B0A0', k.rupt * (0.8 - 0.45 * k.renfort) * (g / 3)); if (r < 0.01) p.entier(); const q = c.pt(T, [-0.103, 0.66, -0.062]); h.battre(c.t, q, 0.05 + 0.02 * k.infl, 0.55 * Math.max(k.choc, 0.6 * k.infl)); sg.poser([q[0] - 0.006, q[1], q[2] - 0.004], k.sang * [0, 0.25, 0.7, 1][g], [0.02, 0.045, 0.016], c.t) },
        reperes: (u, o) => (o.noms ? [c.rep('Biceps fémoral', T, false, [-0.103, 0.6, -0.062]), c.rep('Semi-tendineux', 'semitendinosus-muscle-r', true), ...(u > 0.28 && u < 0.7 ? [c.rep('Déchirure', T, false, [-0.105, 0.665, -0.062])] : [])] : []), mesures: (u, o) => [['Fibres', u < 0.12 ? 'intactes' : u < 0.26 ? 'étirées et contractées' : u < 0.58 ? ['', 'quelques-unes rompues', 'un faisceau rompu', 'presque toutes rompues'][+o.grade] : u < 0.8 ? 'se régénèrent' : 'reconstruites']] }
    },
    micro: dech,
  }),
  maladie({
    id: 'courbatures', duree: 20, sources: ['courbatures'], vue: cadre([-0.1, 0.62, 0.0], 1.02, -0.55, 1.42), large: 0.75,
    resume: 'Un effort inhabituel, surtout en freinant un mouvement, crée de minuscules lésions dans les fibres. La douleur arrive le lendemain, puis le muscle se renforce.',
    approfondi: 'Les courbatures apparaissent 12 à 24 heures après l’effort et culminent vers 24 à 72 heures. Elles suivent surtout les contractions où le muscle s’allonge en freinant : descente, course en côte vers le bas, première séance de musculation. Dans la fibre, certaines unités contractiles, les sarcomères, sont étirées et leurs stries se désorganisent. L’eau et les cellules de défense entrent, les terminaisons sensibles à la douleur deviennent plus réactives. L’acide lactique n’y est pour rien : il a disparu une à deux heures après l’effort. La réparation laisse le muscle mieux protégé contre le même effort.',
    etapes: pas(`0|Muscle reposé|Dans chaque fibre, des stries bien alignées montrent des milliers d’unités contractiles, les sarcomères.
.14|Un effort inhabituel|En descente, le quadriceps freine le corps : il se contracte tout en s’allongeant. Ces contractions abîment le plus.
.32|Des microlésions|Quelques sarcomères trop étirés se désorganisent. Sur le moment, on ne sent presque rien.
.5|Le lendemain|L’eau et des cellules de défense entrent dans le tissu. Le muscle est raide et douloureux pendant un à trois jours.
.72|La réparation|Les parties abîmées sont remplacées. Bouger doucement soulage, même si cela n’accélère pas vraiment la guérison.
.88|Un muscle protégé|Le même effort, refait quelques jours plus tard, provoquera beaucoup moins de courbatures.`),
    limites: 'Muscles et os viennent du modèle. Les lésions sont microscopiques : la couleur du muscle entier montre la gêne ressentie, pas un saignement.',
    options: [oui('noms', 'Noms')], legende: LEG, structures: ['rectus-femoris-muscle', 'vastus-lateralis-muscle', 'vastus-medialis-muscle'],
    async corps(a) {
      const Q = ['rectus-femoris-muscle-r', 'vastus-lateralis-muscle-r', 'vastus-medialis-muscle-r', 'vastus-intermedius-muscle-r'], c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[[...Q, 'quadriceps-tendon-r', 'patellar-ligament-r'], 1]] } }), h = c.halo(), qs = a.sids(...Q); let v = ''
      return { montrer: (o) => { v = ''; return c.montrer(o) }, voir: (x) => c.voir(x), image(u, dt) { c.t += dt; const act = u > 0.14 && u < 0.5 ? 1 : u > 0.72 ? 0.4 : 0, k = act * va(c.t, 0.55), d = lis(0.48, 0.58, u) * (1 - lis(0.7, 0.88, u)), n = melCol('#B5453F', '#F06A4E', Math.round(d * 20) / 20); c.rig!.poser({ 'genou.d': 6 + 54 * k, 'hanche.flex.d': 0 }); if (n !== v) { v = n; for (const s of qs) a.m.etat.couleur(s, n); a.m.etat.sale() } h.battre(c.t, c.pt(Q[0], [-0.115, 0.68, 0.035]), 0.13, 0.42 * d) },
        reperes: (_u, o) => (o.noms ? [c.rep('Quadriceps', Q[0], false, [-0.115, 0.7, 0.05]), c.rep('Rotule', 'patella-r', true)] : []), mesures: (u) => [['Moment', u < 0.14 ? 'avant l’effort' : u < 0.32 ? 'pendant l’effort' : u < 0.5 ? 'premières heures' : u < 0.72 ? '1 à 3 jours' : 'une semaine environ'], ['Douleur', u < 0.45 ? 'aucune' : u < 0.72 ? 'maximale' : 'disparaît']] }
    },
    micro: (S) => mus(S, (u, _o, t) => { const s = lis(0.2, 0.42, u) * (1 - lis(0.74, 0.92, u)); return { contr: u > 0.14 && u < 0.4 ? 0.5 + 0.5 * Math.sin(t * 4) : 0, stries: s, defense: lis(0.5, 0.62, u) * (1 - lis(0.74, 0.86, u)), satellites: 0.7 * lis(0.68, 0.8, u) * (1 - lis(0.88, 0.98, u)), taille: 1 + 0.06 * lis(0.5, 0.6, u) } }),
  }),
  maladie({
    id: 'crampe', duree: 16, sources: ['crampe', 'contraction'], vue: cadre([-0.085, 0.32, -0.05], 0.72, -2.5, 1.42), large: 0.8, nomMicro: 'Nerf et muscle', vueMicro: cadre(P(0.0, 0.02), 0.94, 0.3, 1.34),
    resume: 'Le muscle se contracte d’un coup, tout seul, et refuse de se relâcher. Le nerf lui envoie des ordres en rafale ; l’étirer suffit souvent à l’arrêter.',
    approfondi: 'Les crampes du mollet sont très fréquentes la nuit et chez les sportifs. L’explication la mieux étayée est nerveuse : dans un muscle fatigué et raccourci, les signaux qui excitent le neurone moteur dépassent ceux qui le freinent, et il décharge en rafale. L’étirement active des capteurs du tendon qui calment ce neurone. Le manque d’eau ou de sels peut jouer un rôle dans certaines situations, comme un effort long sous la chaleur, mais il n’explique pas la plupart des crampes. Des crampes très fréquentes, ou avec une perte de force, méritent un avis médical.',
    etapes: pas(`0|Muscle au repos|Le nerf est presque silencieux. Le mollet est souple et la cheville libre.
.18|Le nerf s’emballe|Muscle fatigué ou raccourci : le neurone moteur envoie des ordres en rafale, sans que l’on ait rien demandé.
.34|La contraction bloquée|Les fibres se raccourcissent toutes ensemble. Le muscle devient dur, bombé et très douloureux.
.58|L’étirement|Tirer la pointe du pied vers soi allonge le muscle. Les capteurs du tendon envoient un signal de frein.
.8|Le relâchement|Le nerf se calme et le muscle se détend. Il peut rester sensible un jour ou deux.`),
    limites: 'Muscles et os viennent du modèle. Le mécanisme exact des crampes est encore étudié ; le schéma montre l’hypothèse la mieux soutenue.',
    options: [oui('noms', 'Noms')], legende: [{ col: '#C8635B', nom: 'Fibre musculaire' }, { col: '#F2A60C', nom: 'Ordre nerveux' }], structures: ['medial-head-of-gastrocnemius', 'lateral-head-of-gastrocnemius', 'tibial-nerve'],
    async corps(a) {
      const M = ['medial-head-of-gastrocnemius-r', 'lateral-head-of-gastrocnemius-r', 'soleus-muscle-r'], ms = a.sids(...M), c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[[...M, 'calcaneal-tendon-r', 'tibial-nerve-r'], 1]], col: [[['tibial-nerve-r'], '#F2C230']] } }), h = c.halo(); let v = ''
      return { montrer: (o) => { v = ''; return c.montrer(o) }, voir: (x) => c.voir(x), image(u, dt) { c.t += dt; const k = lis(0.3, 0.4, u) * (1 - lis(0.62, 0.84, u)), e = lis(0.58, 0.68, u) * (1 - lis(0.86, 0.98, u)), n = melCol('#B5453F', '#E8352B', Math.round(k * 20) / 20); c.rig!.poser({ 'cheville.d': -26 * k * (1 - e) + 18 * e, 'orteils.d': 14 * k - 20 * e, 'genou.d': 4 }); for (const s of ms) a.m.etat.gonfler(s, 0.16 * k * (1 + 0.04 * Math.sin(c.t * 22))); if (n !== v) { v = n; for (const s of ms) a.m.etat.couleur(s, n) } a.m.etat.sale(); h.battre(c.t, c.pt(M[0], [-0.075, 0.35, -0.095]), 0.08, 0.5 * k) },
        reperes: (_u, o) => (o.noms ? [c.rep('Gastrocnémien', M[0], false, [-0.06, 0.36, -0.1]), c.rep('Tendon calcanéen', 'calcaneal-tendon-r', true, [-0.078, 0.11, -0.082])] : []), mesures: (u) => [['Ordres du nerf', u < 0.18 ? 'presque aucun' : u < 0.6 ? 'en rafale' : u < 0.8 ? 'freinés' : 'silence'], ['Muscle', u < 0.3 ? 'souple' : u < 0.62 ? 'dur et raccourci' : 'se relâche']] }
    },
    micro(S) {
      const F = new FibresMuscle(S), ax = S.tube([P(-0.26, 0.2, 0.05), P(-0.12, 0.185, 0.055), P(-0.02, 0.15, 0.06), P(0.0, 0.112, 0.06)], 0.0085, '#EBCB6A'), pl = S.nuage(5, 0.011), I = S.nuage(16, 0.0095); void ax; const ch: V3[] = [P(-0.26, 0.2, 0.05), P(-0.12, 0.185, 0.055), P(-0.02, 0.15, 0.06), P(0.0, 0.112, 0.06)], en = (s: number): V3 => { const q = Math.min(2.999, s * 3), i = Math.floor(q), f = q - i; return [0, 1, 2].map((j) => ch[i][j] + (ch[i + 1][j] - ch[i][j]) * f + (j === 2 ? 0.006 : 0)) as V3 }; for (let i = 0; i < 5; i++) pl.teinter(i, '#EBCB6A'); for (let i = 0; i < 16; i++) I.teinter(i, '#F28A0C'); let t = 0
      return { image(u, dt) { t += dt; const k = lis(0.3, 0.4, u) * (1 - lis(0.62, 0.84, u)), r = lis(0.18, 0.26, u) * (1 - lis(0.6, 0.76, u)); F.poser({ t, contr: k * (0.96 + 0.04 * Math.sin(t * 24)) }); for (let i = 0; i < 5; i++) pl.poser(i, P((i - 2) * 0.017, 0.106 - Math.abs(i - 2) * 0.004, 0.06), [1, 0.7, 1]); pl.fini(); for (let i = 0; i < 16; i++) I.poser(i, en((t * 0.9 + i / 16) % 1), i / 16 < r ? 1 : 0); I.fini() }, reperes: (u) => [{ t: 'Neurone moteur', p: P(-0.16, 0.19, 0.06), fixe: true }, { t: 'Fibres musculaires', p: P(-0.13, 0.02, 0.055), fixe: true }, ...(u > 0.2 && u < 0.66 ? [{ t: 'Ordres en rafale', p: P(-0.05, 0.168, 0.065), fixe: true }] : [])] }
    },
  }),
  maladie({
    id: 'adducteurs', duree: 20, sources: ['adducteurs', 'dechirure'], vue: cadre([-0.055, 0.76, 0.03], 0.62, 0.25, 1.42), large: 0.95,
    resume: 'Les adducteurs ramènent la cuisse vers l’intérieur. Un tir, un tacle ou un changement de direction peut étirer ou déchirer leur attache sur le pubis.',
    approfondi: 'Le long adducteur est le plus souvent touché. Il s’attache sur le pubis par un tendon court, là où se rejoignent aussi les muscles abdominaux : c’est pourquoi les douleurs de l’aine, dites « pubalgies », mêlent souvent plusieurs structures. Football, hockey et danse sont très concernés. La récidive est fréquente quand la reprise est trop rapide. Des exercices de renforcement des adducteurs, réalisés régulièrement, réduisent nettement le risque chez les footballeurs.',
    etapes: pas(`0|Muscles sains|Les adducteurs relient le pubis au fémur. Ils stabilisent le bassin à chaque appui sur une jambe.
.12|Le geste|La jambe s’écarte brusquement alors que le muscle se contracte pour la ramener. Le tendon tire sur le pubis.
.26|La lésion|Des fibres cèdent près du pubis. La douleur se situe à l’aine, à l’intérieur de la cuisse.
.4|L’inflammation|Un petit hématome se forme. Serrer les genoux ou marcher vite réveille la douleur.
.58|La réparation|Fibres jeunes et cicatrice comblent la zone abîmée.
.8|Renforcer|Serrer un ballon, puis des exercices de plus en plus exigeants : le tendon et le muscle retrouvent leur force.`, { 2: cadre([-0.04, 0.81, 0.04], 0.32, 0.25, 1.42), 4: cadre([-0.04, 0.81, 0.04], 0.32, 0.25, 1.42) }),
    limites: 'Os et muscles viennent du modèle. La lésion montrée est un exemple ; d’autres causes de douleur à l’aine existent, comme une hernie ou une atteinte de la hanche.',
    options: [GRADES, oui('noms', 'Noms')], legende: LEG, structures: ['adductor-longus', 'adductor-brevis', 'gracilis-muscle', 'pectineus-muscle'],
    async corps(a) {
      const T = 'adductor-longus-r', c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[['pectineus-muscle-r', 'gracilis-muscle-r', 'adductor-brevis-r', 'adductor-magnus-r', 'rectus-abdominis-muscle-r'], 0.9], [['pubic-symphysis'], 1]] }, vivantes: { [T]: { axe: [0.45, 0.88, 0.1], lat: [-1, 0, 0] } } }), h = c.halo(), sg = new Epanchement(c.S, 160, 0.0012, SANG), p = c.piece[T]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt, o) { c.t += dt; const g = +o.grade, k = guerison(u), r = k.rupt * (1 - k.comble); c.rig!.poser({ 'hanche.abd.d': 34 * k.geste, 'hanche.rot.d': -14 * k.geste }); p.dechirer(0.86, [0, 0.003, 0.007, 0.018][g] * r + 1e-6, { portee: [0, -0.4, 0.15, 1.3][g], retrait: 0.4, frange: 0.05, brins: 7 }).cicatrice('#E3B0A0', k.rupt * (0.8 - 0.45 * k.renfort) * (g / 3)); if (r < 0.01) p.entier(); const q = c.pt(T, [-0.024, 0.815, 0.045]); h.battre(c.t, q, 0.034 + 0.012 * k.infl, 0.55 * Math.max(k.choc, 0.6 * k.infl)); sg.poser([q[0], q[1] - 0.004, q[2] + 0.004], k.sang * [0, 0.25, 0.7, 1][g], [0.013, 0.02, 0.01], c.t) },
        reperes: (u, o) => (o.noms ? [c.rep('Long adducteur', T, false, [-0.055, 0.73, 0.035]), c.rep('Pubis', 'hip-bone-r', true, [-0.014, 0.845, 0.05]), ...(u > 0.28 && u < 0.7 ? [c.rep('Lésion', T, false, [-0.024, 0.815, 0.048])] : [])] : []), mesures: (u, o) => [['Attache sur le pubis', u < 0.26 ? 'intacte' : u < 0.58 ? ['', 'étirée', 'déchirée en partie', 'rompue'][+o.grade] : u < 0.8 ? 'en réparation' : 'renforcée']] }
    },
    micro: dech,
  }),
  maladie({
    id: 'periostite', duree: 20, sources: ['periostite', 'fractureFatigue'], vue: cadre([-0.07, 0.22, -0.02], 0.62, 0.75, 1.42), large: 0.8, nomMicro: 'Os et muscle',
    resume: 'La course répétée tire sur l’enveloppe du tibia et fléchit légèrement l’os. Si l’entraînement augmente trop vite, le bord interne du tibia devient douloureux.',
    approfondi: 'On parle aujourd’hui de syndrome de stress tibial médial. À chaque foulée, le tibia plie un tout petit peu et des muscles comme le soléaire tirent sur le périoste, la membrane qui l’enveloppe. L’os s’adapte à l’effort en se démolissant un peu avant de se renforcer : si la charge monte trop vite, cette étape prend du retard. La douleur est étalée sur plusieurs centimètres. Une douleur très localisée, présente au repos ou la nuit, fait craindre une fracture de fatigue et demande un avis médical.',
    etapes: pas(`0|Tibia sain|Le périoste, une fine membrane riche en nerfs et en vaisseaux, enveloppe l’os. Les muscles s’y accrochent.
.14|La course|À chaque appui, l’os fléchit légèrement et les muscles tirent sur son bord interne.
.36|Trop, trop vite|Kilomètres, sol dur, reprise brutale : l’os n’a pas le temps de se renforcer et le périoste s’irrite.
.56|La douleur|Elle s’étale sur plusieurs centimètres le long du tibia, au début de l’effort puis de plus en plus longtemps.
.78|S’adapter|Réduire les impacts, puis augmenter par paliers. L’os se renforce et la douleur disparaît en quelques semaines.`),
    limites: 'Os et muscles viennent du modèle. La flexion de l’os est très exagérée dans la vue rapprochée.',
    options: [oui('noms', 'Noms')], legende: [{ col: '#E9DDBF', nom: 'Os' }, { col: '#D98C84', nom: 'Périoste' }, { col: '#C8635B', nom: 'Muscle' }], structures: ['tibia', 'soleus-muscle', 'tibialis-posterior-muscle'],
    async corps(a) {
      const T = 'tibia-r', c = await Corps.faire(a, { montre: { sys: { squelette: 1 }, ids: [[['soleus-muscle-r', 'tibialis-posterior-muscle-r', 'calcaneal-tendon-r'], 0.9]] }, vivantes: { [T]: { axe: [0, 1, 0], tache: [-0.058, 0.17, -0.024] } } }), h = c.halo(), p = c.piece[T]
      return { montrer: (o) => c.montrer(o), voir: (v) => c.voir(v), image(u, dt) { c.t += dt; const act = u < 0.14 ? 0 : u < 0.56 ? 1 : u < 0.78 ? 0.25 : 0.6, k = act * va(c.t, 0.9), m = lis(0.36, 0.56, u) * (1 - 0.9 * lis(0.82, 1, u)); c.rig!.poser({ 'cheville.d': 12 - 30 * k, 'orteils.d': 14 * k, 'genou.d': 4 }); p.tacher('#CF3F38', 0.9 * m, 0.07); for (const d of [0]) h.battre(c.t, c.pt(T, [-0.055, 0.17 + d, -0.022]), 0.055, 0.42 * Math.max(0.3 * m, lis(0.56, 0.62, u) * (1 - lis(0.84, 0.96, u)))) },
        reperes: (_u, o) => (o.noms ? [c.rep('Bord interne du tibia', T, false, [-0.056, 0.17, -0.02]), c.rep('Soléaire', 'soleus-muscle-r', true, [-0.07, 0.25, -0.07])] : []), mesures: (u) => [['Périoste', u < 0.36 ? 'sain' : u < 0.78 ? 'irrité' : 'se calme']] }
    },
    micro(S) {
      const OS = S.nappe(60, 26, '#E9DDBF'), PE = S.nappe(60, 26, '#D98C84', 0.55), M = S.cables(9, 40, 10), V = S.cables(7, 30, 7), T = S.cables(16, 10, 6), C = S.nuage(18, 0.0065), h = hasard(4), q = Array.from({ length: 18 }, () => [h(), h(), h()]); for (let i = 0; i < 18; i++) C.teinter(i, i % 2 ? '#E08A3C' : '#7FA8D8'); let t = 0
      return { image(u, dt) { t += dt; const act = u < 0.14 ? 0 : u < 0.56 ? 1 : u < 0.78 ? 0.2 : 0.55, k = act * va(t, 0.8), m = lis(0.36, 0.56, u) * (1 - 0.85 * lis(0.82, 1, u)), renf = lis(0.8, 1, u), b = (x: number) => -0.02 * k * (1 - (x / 0.2) ** 2); const cyl = (r: number) => (s: number, v: number): V3 => { const x = -0.22 + 0.44 * s, an = v * Math.PI * 2; return P(x, -0.055 + b(x) + r * Math.cos(an) * 0.8, r * Math.sin(an)) }
        OS.poser(cyl(0.062 + 0.006 * renf), (s, v) => melCol('#E9DDBF', '#C9785F', 0.55 * m * Math.exp(-(((s - 0.5) / 0.22) ** 2)) * Math.max(0, Math.cos(v * 6.283)))); PE.poser((s, v) => cyl(0.07 + 0.006 * renf + 0.012 * m * Math.exp(-(((s - 0.5) / 0.2) ** 2)) * Math.max(0, Math.cos(v * 6.283)))(s, v), (s) => melCol('#D98C84', '#D8403C', m * Math.exp(-(((s - 0.5) / 0.25) ** 2))))
        for (let i = 0; i < 9; i++) { const z = (i % 3 - 1) * 0.036, r = Math.floor(i / 3); M.poser(i, Array.from({ length: 41 }, (_, j) => { const s = j / 40, x = -0.21 + 0.42 * s; return P(x, 0.088 + r * 0.034 - 0.018 * k * (1 - (x / 0.21) ** 2) - Math.abs(z) * 0.2, z) }), 0.0172 * (1 + 0.12 * k), (s) => melCol('#C8635B', '#97343A', 0.5 + 0.5 * Math.cos(s * 110) > 0.7 ? 0.6 : 0)) } M.fini()
        for (let i = 0; i < 16; i++) { const x = -0.14 + 0.28 * ((i % 8) / 7), z = i < 8 ? -0.018 : 0.02; T.poser(i, Array.from({ length: 11 }, (_, j) => { const s = j / 10; return P(x + 0.014 * k * s, (0.004 + b(x)) * (1 - s) + 0.07 * s - 0.012 * k * s, z) }), 0.0026, '#EFE4CC') } T.fini()
        for (let i = 0; i < 7; i++) V.poser(i, Array.from({ length: 31 }, (_, j) => { const s = j / 30, x = -0.2 + 0.4 * s; const an = -0.75 + i * 0.25; return P(x, -0.055 + b(x) + 0.076 * Math.cos(an) * 0.8, 0.078 * Math.sin(an) + 0.004 * Math.sin(s * 20 + i)) }), 0.0014 + 0.0022 * m, '#C9423F'); V.fini()
        q.forEach((p, i) => { const an = -0.9 + 1.8 * p[1], x = -0.13 + 0.26 * p[0], e = i % 2 ? m * (1 - renf) : Math.max(0.6 * m * lis(0.5, 0.7, u), renf); C.poser(i, P(x, -0.055 + b(x) + 0.066 * Math.cos(an) * 0.8 + 0.004, 0.07 * Math.sin(an)), [1.5 * e, 0.8 * e, 1.3 * e]) }); C.fini() },
        reperes: (u) => [{ t: 'Tibia', p: P(-0.17, -0.05, 0.062), fixe: true }, { t: 'Périoste', p: P(0.0, 0.006, 0.02), fixe: true }, { t: 'Muscle', p: P(0.15, 0.13, 0.05), fixe: true, doux: true }, ...(u > 0.45 && u < 0.8 ? [{ t: 'Os en démolition', p: P(0.06, -0.012, 0.04), fixe: true, doux: true }] : []), ...(u > 0.84 ? [{ t: 'Os renforcé', p: P(0.06, -0.012, 0.04), fixe: true }] : [])] }
    },
  }),
]
