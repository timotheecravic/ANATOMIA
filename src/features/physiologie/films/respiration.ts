/** Respiration et liquides des séreuses. */
import type { V3 } from '@/data/atlas'
import type { Lot } from '@/engine/fluids/flux'
import type { Atelier, Processus } from '@/engine/physiology/atelier'
import { Coeur } from '@/engine/physiology/coeur'
import { hasard } from '@/engine/physiology/schema'
import { pasCycle } from '@/engine/physiology/vie'
import { classesSang } from './circulation'
import { cadre, COL, lis, mel, sang } from './commun'
/** Volume relatif d'air au cours d'un cycle : 0 = fin d'expiration, 1 = fin d'inspiration. */
export const souffle = (u: number) => (u < 0.4 ? lis(0, 0.4, u) : u < 0.86 ? 1 - lis(0.4, 0.86, u) : 0)
/** Voies aériennes hautes : des narines à la trachée. */
export const voiesHautes = (t0: V3): V3[][] => [-1, 1].map((s) => [[s * 0.007, 1.556, 0.108], [s * 0.0075, 1.566, 0.088], [s * 0.007, 1.571, 0.06], [s * 0.004, 1.567, 0.03], [0, 1.545, 0.019], [0, 1.515, 0.014], [0, 1.488, 0.02], [0, 1.47, 0.016], t0] as V3[])
export const respiration: Processus = {
  id: 'respiration', nom: '', cat: '', duree: 4.6, precision: 'reconstruit', vue: cadre([0, 1.33, 0.01], 1.5, 0.42, 1.46),
  resume: 'Le diaphragme se contracte et descend, les côtes s’écartent : la cage thoracique s’agrandit et l’air entre. Au repos, l’expiration se fait presque sans effort, par simple relâchement.',
  approfondi: 'L’air se déplace toujours de la pression la plus haute vers la plus basse. En agrandissant le thorax, les muscles inspiratoires abaissent la pression dans les alvéoles sous celle de l’atmosphère. Les poumons suivent la paroi grâce à la plèvre, dont la fine couche de liquide les plaque contre elle. À l’expiration calme, l’élasticité des poumons suffit. L’expiration forcée fait travailler les abdominaux et les intercostaux internes.',
  etapes: [
    { nom: 'Inspiration', de: 0, a: 0.4, texte: 'Le diaphragme descend et pousse le contenu du ventre. Les côtes se soulèvent, le sternum avance. L’air entre par le nez, la trachée et les bronches.' }, { nom: 'Expiration', de: 0.4, a: 0.86, texte: 'Le diaphragme se relâche et remonte. Les côtes redescendent et les poumons reviennent à leur volume de départ. L’air ressort.' }, { nom: 'Pause', de: 0.86, a: 1, texte: 'Un court repos avant l’inspiration suivante. Il reste toujours de l’air dans les poumons.' },
  ],
  limites: 'Le mouvement des côtes suit les axes du squelette articulé. La descente du diaphragme et l’expansion des poumons sont une déformation pédagogique. Les bronches s’arrêtent aux branches segmentaires et à leurs premières divisions dans le modèle ; les alvéoles sont montrées à part.',
  sources: ['poumon', 'ventilation'],
  options: [{ id: 'prof', nom: 'Respiration', type: 'choix', v: 'calme', options: [{ id: 'calme', nom: 'Calme' }, { id: 'profonde', nom: 'Profonde' }] }, { id: 'poumons', nom: 'Opacité des poumons', type: 'curseur', v: 0.34, min: 0, max: 1, pas: 0.02 }, { id: 'cotes', nom: 'Cage thoracique', type: 'oui', v: true }, { id: 'air', nom: 'Trajet de l’air', type: 'oui', v: true }, { id: 'sang', nom: 'Circulation pulmonaire', aide: 'Le sang qui vient prendre l’oxygène', type: 'oui', v: false }, { id: 'coeur', nom: 'Cœur', type: 'oui', v: false }, { id: 'noms', nom: 'Noms', type: 'oui', v: true }],
  legende: [{ col: COL.air, nom: 'Air qui entre, riche en oxygène' }, { col: COL.usé, nom: 'Air qui sort, plus riche en dioxyde de carbone' }],
  async creer(a) {
    const rig = await a.articuler(), co = new Coeur(a); let o: Record<string, any> = Object.fromEntries(this.options!.map((x) => [x.id, x.v])), x0 = 0, ph = 0, sens = 1
    const lobes = a.sids('superior-lobe-of-left-lung', 'inferior-lobe-of-left-lung', 'superior-lobe-of-right-lung', 'middle-lobe-of-right-lung', 'inferior-lobe-of-right-lung'), dia = a.sids('diaphragm'), t = a.trajets, tr = t.de(['bronche']).find((s) => s.d0 === 0)!, haut = voiesHautes(t.point(tr.o))
    const montrer = () => { const s = sang(); const p = a.montrer({ sys: { respiratoire: 0.75, squelette: o.cotes ? 0.17 : 0.03, peau: 0.05, coeur: o.coeur ? 1 : 0 }, ids: [[['pleura'], 0]] }); for (const l of lobes) a.O.set(l, o.poumons); for (const g of t.de(['bronche'])) a.O.set(g.sid, 0.5); for (const d of dia) if (a.atlas.systemes[a.atlas.structures[d].sys].id === 'muscles') a.O.set(d, 1); if (o.sang || o.coeur) for (const [k, c] of [['pulA', s.pauvre], ['pulV', s.riche]] as const) for (const g of t.de([k])) { a.O.set(g.sid, 0.5); a.C.set(g.sid, c) } return Promise.all([p, a.appliquer()]) }
    const cl = classesSang(0.9).filter((c) => ['pa', 'pv', 'od', 'og', 'rd', 'rg', 'ed', 'eg'].includes(c.nom)); a.flux.charger([{ nom: 'air', col: COL.air, taille: 0.0021, part: 0.2, vitesse: 0.3, densite: 85, bits: 2 }, ...cl], [{ classe: 'air', segs: t.de(['bronche']), lignes: haut.map((p) => ({ p, r: 0.0045 })) }, { classe: 'pa', segs: t.de(['pulA']) }, { classe: 'pv', segs: t.de(['pulV']) }, { classe: 'od', segs: t.de(['odSup', 'odInf']) }, { classe: 'og', segs: t.de(['og']) }, { classe: 'rd', segs: t.de(['remplD']) }, { classe: 'rg', segs: t.de(['remplG']) }, { classe: 'ed', segs: t.de(['ejecD']) }, { classe: 'eg', segs: t.de(['ejecG']) }])
    const allumer = () => { a.flux.regler('air', { actif: o.air }); for (const c of cl) a.flux.regler(c.nom, { actif: ['pa', 'pv'].includes(c.nom) ? o.sang : o.sang && o.coeur }) }; allumer(); a.flux.suivreRig(true); await montrer()
    const amp = () => (o.prof === 'calme' ? 0.42 : 1)
    return {
      image(u, dt) {
        const x = souffle(u) * amp(); rig.poser({ respiration: x * 100 }); a.vie.respirer(x); const v = dt ? (x - x0) / Math.abs(dt) : 0; x0 = x; const n = v < -0.02 ? -1 : v > 0.02 ? 1 : sens; if (n !== sens) { sens = n; a.flux.regler('air', { col: n > 0 ? COL.air : COL.usé }) }
        a.flux.debiter('air', Math.max(-3, Math.min(3, v * 2.4))); if (o.sang || o.coeur) { ph = pasCycle(ph, Math.max(0, dt), 70); const e = co.image(ph); for (const k of ['pa', 'ed', 'eg']) a.flux.debiter(k, 0.4 + 1.9 * e.ejection); for (const k of ['rd', 'rg']) a.flux.debiter(k, 0.2 + 2 * e.remplissage) } a.flux.avancer(Math.abs(dt))
      },
      async options(v) { const anc = o; o = { ...v }; if (anc.sang !== o.sang || anc.coeur !== o.coeur) a.vie.coeur(0, 0); allumer(); await montrer() },
      mesures: (u) => { const x = souffle(u); return [['Air ajouté au volume de repos', `environ ${Math.round((o.prof === 'calme' ? 500 : 3000) * x / 50) * 50} mL`], ['Diaphragme', u < 0.4 ? 'se contracte' : u < 0.86 ? 'se relâche' : 'au repos']] },
      reperes: () => (o.noms ? [{ t: 'Trachée', p: [0, 1.42, 0.012] as V3 }, { t: 'Diaphragme', p: [-0.055, 1.245, 0.045] as V3 }, { t: 'Poumon droit', p: [-0.085, 1.33, 0.05] as V3 }, { t: 'Poumon gauche', p: [0.08, 1.33, 0.05] as V3 }, { t: 'Cavité nasale', p: [0, 1.57, 0.08] as V3 }] : []),
    }
  },
}
/** Points de la surface d'une structure, décalés vers l'extérieur. */
export function surface(a: Atelier, sids: number[], n: number, dec: number, g = 3): { p: V3; n: V3; sid: number }[] {
  const r = hasard(g), out: { p: V3; n: V3; sid: number }[] = []; for (const sid of sids) { const s = a.atlas.structures[sid], b = a.m.blocs[s.bloc], M = b.maille; if (!M) continue; const pl = b.niveau === 2 ? s.h : s.l, f = M.echelle / 65535, d = M.decalage; for (let i = 0; i < n / sids.length; i++) { const v = pl[2] + Math.floor(r() * pl[3]), q: V3 = [M.nor[v * 4] / 127, M.nor[v * 4 + 1] / 127, M.nor[v * 4 + 2] / 127]; out.push({ sid, n: q, p: [M.pos[v * 4] * f + d[0] + q[0] * dec, M.pos[v * 4 + 1] * f + d[1] + q[1] * dec, M.pos[v * 4 + 2] * f + d[2] + q[2] * dec] }) } } return out
}
/** Petites lignes posées sur une surface : le liquide y glisse sans courant. */
export function nappe(pts: { p: V3; n: V3 }[], l: number, g = 5) { const r = hasard(g); return pts.map(({ p, n }) => { const u: V3 = [r() - 0.5, r() - 0.5, r() - 0.5], k = u[0] * n[0] + u[1] * n[1] + u[2] * n[2], t = u.map((x, i) => x - n[i] * k) as V3, m = Math.hypot(...t) || 1, d = t.map((x) => (x / m) * l) as V3; return { p: [p.map((x, i) => x - d[i]) as V3, p, p.map((x, i) => x + d[i]) as V3], r: 0.0006 } }) }
export const sereuses: Processus = {
  id: 'sereuses', nom: '', cat: '', duree: 4.6, precision: 'reconstruit', vue: cadre([0, 1.31, 0.01], 0.95, 0.35, 1.47),
  resume: 'Les poumons et le cœur sont entourés d’une double enveloppe. Entre ses deux feuillets, une pellicule de liquide les laisse glisser sans frottement.',
  approfondi: 'La plèvre et le péricarde séreux ont un feuillet collé à l’organe et un autre contre la paroi. Le liquide n’y circule pas comme dans un tuyau : il est filtré par les capillaires des feuillets, puis repris surtout par les vaisseaux lymphatiques. En temps normal, son volume est très faible. Il sert à lubrifier et, pour les poumons, à maintenir les deux feuillets accolés pendant la respiration.',
  etapes: [{ nom: 'Le poumon glisse', de: 0, a: 0.4, texte: 'À l’inspiration, le poumon glisse contre la paroi du thorax. La pellicule de liquide pleural suit le mouvement.' }, { nom: 'Retour', de: 0.4, a: 0.86, texte: 'À l’expiration, le glissement s’inverse. Les deux feuillets restent accolés.' }, { nom: 'Renouvellement', de: 0.86, a: 1, texte: 'En permanence, un peu de liquide est produit et la même quantité est reprise, surtout par la lymphe.' }],
  limites: 'La plèvre vient du modèle anatomique. Le péricarde n’y figure pas : son liquide est dessiné autour du cœur. L’épaisseur des pellicules est très exagérée pour être visible.', sources: ['pleure', 'liquides'],
  options: [{ id: 'coeur', nom: 'Liquide péricardique', type: 'oui', v: true }, { id: 'pleure', nom: 'Liquide pleural', type: 'oui', v: true }, { id: 'noms', nom: 'Noms', type: 'oui', v: true }], legende: [{ col: '#38A3C7', nom: 'Liquide pleural' }, { col: '#E0922F', nom: 'Liquide péricardique' }],
  async creer(a) {
    const rig = await a.articuler(), co = new Coeur(a); let o: Record<string, any> = Object.fromEntries(this.options!.map((x) => [x.id, x.v])), ph = 0, x0 = 0; const lobes = a.sids('superior-lobe-of-left-lung', 'inferior-lobe-of-left-lung', 'superior-lobe-of-right-lung', 'middle-lobe-of-right-lung', 'inferior-lobe-of-right-lung'), ca = a.sids('left-ventricle', 'right-ventricle', 'left-atrium', 'right-atrium')
    await a.montrer({ sys: { coeur: 1, squelette: 0.12, peau: 0.04 }, ids: [[['pleura'], 0.12]] }); for (const l of lobes) a.O.set(l, 0.55); await a.appliquer(); await a.m.preparer()
    const lots: Lot[] = [{ classe: 'pl', lignes: nappe(surface(a, lobes, 2600, 0.0022), 0.006) }, { classe: 'pe', lignes: nappe(surface(a, ca, 900, 0.0026).filter((q) => q.p[2] > -0.02 && Math.hypot(q.p[0] - 0.03, q.p[1] - 1.285, q.p[2] - 0.03) > 0.036), 0.004) }]
    a.flux.charger([{ nom: 'pl', col: '#38A3C7', taille: 0.0021, part: 0, vitesse: 0.01, densite: 90, bits: 2 }, { nom: 'pe', col: '#E0922F', taille: 0.0017, part: 0, vitesse: 0.01, densite: 120, bits: 3 }], lots)
    return { image(u, dt) { const x = souffle(u) * 0.7; rig.poser({ respiration: x * 100 }); a.vie.respirer(x); const v = dt ? (x - x0) / Math.abs(dt) : 0; x0 = x; ph = pasCycle(ph, Math.max(0, dt), 66); const e = co.image(ph); a.flux.debiter('pl', v * 1.2 + 0.06); a.flux.debiter('pe', (e.ejection - e.remplissage) * 1.2 + 0.05); a.flux.avancer(Math.abs(dt)) }, options(v) { o = { ...v }; a.flux.regler('pl', { actif: o.pleure }); a.flux.regler('pe', { actif: o.coeur }) }, reperes: () => (o.noms ? [{ t: 'Plèvre', p: [-0.115, 1.27, 0.03] as V3 }, { t: 'Cœur', p: [0.035, 1.27, 0.06] as V3 }, { t: 'Poumon', p: [0.09, 1.34, 0.05] as V3 }] : []) }
  },
}
void mel
