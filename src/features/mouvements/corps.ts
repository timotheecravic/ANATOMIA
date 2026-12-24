/** Mécanismes ajoutés à un mouvement : circulation, cœur, respiration et signal nerveux, réglés sur le même temps que le geste. */
import type { V3 } from '@/data/atlas'
import { coteDe, MUSCLES, sidsMuscle } from '@/data/mouvements'
import { NERFS, type Commande } from '@/data/mouvements/nerfs'
import type { Mouvement } from '@/data/mouvements/types'
import type { Joueur } from '@/engine/biomechanics/joueur'
import { chemin } from '@/engine/fluids/chemins'
import type { Contexte } from '@/engine/partage'
import { Atelier } from '@/engine/physiology/atelier'
import { cycle, pasCycle } from '@/engine/physiology/vie'
import { classesSang, lotsSang } from '@/features/physiologie/films/circulation'
import { Chemin, COL, courbe, mel, sang, Signal, type Noeud } from '@/features/physiologie/films/commun'
import { souffle } from '@/features/physiologie/films/respiration'
export type Mecanisme = 'circulation' | 'coeur' | 'respiration' | 'nerveux'
export type Avec = Record<Mecanisme, boolean>
export const SANS: Avec = { circulation: false, coeur: false, respiration: false, nerveux: false }
export const MECANISMES: { id: Mecanisme; nom: string; aide: string }[] = [{ id: 'circulation', nom: 'Circulation du sang', aide: 'Artères, veines et sens du sang' }, { id: 'coeur', nom: 'Battements du cœur', aide: 'Le cœur bat au rythme choisi' }, { id: 'respiration', nom: 'Respiration', aide: 'Côtes, diaphragme, poumons et air' }, { id: 'nerveux', nom: 'Signal nerveux', aide: 'Du cerveau vers les muscles moteurs' }]
export const lireAvec = (s: string | null): Avec => { const l = new Set((s ?? '').split(',')); return { circulation: l.has('circulation'), coeur: l.has('coeur'), respiration: l.has('respiration'), nerveux: l.has('nerveux') } }
/** Rythmes de départ : ordres de grandeur d'enseignement, réglables. */
export const rythmes = (mv: Mouvement): { coeur: number; souffle: number } => (mv.id === 'course' ? { coeur: 150, souffle: 36 } : mv.id === 'marche' ? { coeur: 95, souffle: 20 } : ({ articulaire: { coeur: 70, souffle: 14 } } as Record<string, { coeur: number; souffle: number }>)[mv.angle ? 'articulaire' : ''] ?? { coeur: 115, souffle: 24 })
const CORTEX: Record<Commande['zone'], V3> = { bras: [0.0425, 1.6707, -0.0029], jambe: [0.0145, 1.694, -0.0185], tronc: [0.027, 1.688, -0.012], face: [0.055, 1.65, 0.008] }
const AXE: [number, number][] = [[1.08, -0.0255], [1.115, -0.0327], [1.15, -0.0441], [1.185, -0.0548], [1.22, -0.0629], [1.255, -0.0687], [1.29, -0.0718], [1.325, -0.0713], [1.36, -0.0671], [1.395, -0.0563], [1.43, -0.0385], [1.465, -0.0258], [1.5, -0.0232], [1.535, -0.0272]]
const zAxe = (y: number) => { if (y <= AXE[0][0]) return AXE[0][1]; for (let i = 1; i < AXE.length; i++) if (y <= AXE[i][0]) { const [a, p] = AXE[i - 1], [b, q] = AXE[i]; return p + ((q - p) * (y - a)) / (b - a) } return AXE[AXE.length - 1][1] }
interface Voie { cle: string; /** groupes de muscles servis par ce nerf */ cles: string[]; nerf: string; s: Signal; sids: number[] }
export class Corps {
  a: Atelier; avec: Avec = SANS; coeur = 115; souffle = 24; pret: Promise<void>; private ph = 0; private re = 0; private t = 0; private u0 = 0; private x0 = 0; private sens = 0; private voies: Voie[] = []; private tout: Voie[] = []; private mv: Mouvement; absents: string[] = []; ferme = false; private fin: () => void; private charge = ''
  constructor(c: Contexte, private j: Joueur) { this.mv = j.mv!; this.a = new Atelier(c); this.u0 = j.u; this.pret = this.a.preparer().then(async () => { if (!this.ferme) await this.a.articuler() }); this.fin = j.on(() => this.image()) }
  private get actif() { return Object.values(this.avec).some(Boolean) }
  /** Structures et opacités à ajouter à la scène du mouvement. */
  couches(O: Map<number, number>, C: Map<number, string>): Record<string, number> {
    const v = this.avec, a = this.a, sys: Record<string, number> = {}, s = sang(), tr = a.trajets; if (!tr) return sys
    if (v.circulation) { sys.arteres = 0.32; sys.veines = 0.28 } if (v.coeur || v.circulation) sys.coeur = v.coeur ? 0.95 : 0.4
    if (v.respiration) { sys.respiratoire = 0.7; for (const x of a.sids('pleura')) O.set(x, 0); for (const x of a.sids('superior-lobe-of-left-lung', 'inferior-lobe-of-left-lung', 'superior-lobe-of-right-lung', 'middle-lobe-of-right-lung', 'inferior-lobe-of-right-lung')) O.set(x, 0.3); for (const x of a.sids('diaphragm')) if (a.atlas.systemes[a.atlas.structures[x].sys].id === 'muscles') { O.set(x, 0.85); C.delete(x) } }
    if (v.respiration && (v.coeur || v.circulation)) for (const [k, col] of [['pulA', s.pauvre], ['pulV', s.riche]] as const) for (const g of tr.de([k])) { O.set(g.sid, 0.5); C.set(g.sid, col) }
    if (v.coeur || v.respiration || v.circulation) for (const x of a.atlas.structures) if (a.atlas.systemes[x.sys].id === 'squelette' && /rib|sternum|costal-cartilage|manubrium|xiphoid/.test(a.atlas.concepts[x.c]?.id ?? '')) O.set(x.sid, 0.14)
    if (v.nerveux) { sys.snc = 0.12; for (const x of a.atlas.structures) { const id = a.atlas.concepts[x.c]?.id ?? '', y = a.atlas.systemes[x.sys].id; if (y === 'squelette' && x.ctr[1] > 1.56) O.set(x.sid, 0.1); if (y === 'snc' && id === 'white-matter-of-spinal-cord') O.set(x.sid, 0.5) } sys.nerfs = 0; for (const w of this.voies) for (const x of w.sids) O.set(x, 0.95); const cotes = new Set(this.voies.map((w) => w.cle.slice(-1))); for (const g of a.sids(...[...cotes].map((k) => `precentral-gyrus-${k === 'r' ? 'l' : 'r'}`))) { O.set(g, 1); C.set(g, COL.signal) } }
    return sys
  }
  /** Active ou coupe des mécanismes ; renvoie quand tout est prêt à être peint. */
  async regler(v: Avec) { const av = this.avec; if (av === v) return this.pret; this.avec = v; await this.pret; if (this.ferme) return; if (v.nerveux && !this.voies.length) this.tracer(); this.voir(); this.semer(); if (!v.coeur && av.coeur) this.a.vie.coeur(0, 0); if (!v.respiration && av.respiration) { this.a.vie.respirer(0); this.j.ajout = null; this.x0 = 0 } this.j.appliquer() }
  private semer() {
    const v = this.avec, f = this.a.flux, k = `${v.circulation}${v.coeur}${v.respiration}`; if (k === this.charge) return; this.charge = k; const t = this.a.trajets; if (!v.circulation && !v.respiration) return f.vider()
    const poumon = v.respiration && v.coeur && !v.circulation, cl = v.circulation || poumon ? classesSang(1.05).filter((c) => v.circulation || ['pa', 'pv'].includes(c.nom)) : []
    f.charger([...(v.respiration ? [{ nom: 'air', col: COL.air, taille: 0.0021, part: 0.2, vitesse: 0.3, densite: 85, bits: 2 }] : []), ...cl], [...(v.respiration ? [{ classe: 'air', segs: t.de(['bronche']) }] : []), ...(v.circulation ? lotsSang(this.a) : poumon ? [{ classe: 'pa', segs: t.de(['pulA']) }, { classe: 'pv', segs: t.de(['pulV']) }] : [])]); f.suivreRig(true)
  }
  /** Trajets du cortex aux muscles moteurs du mouvement, au plus six. */
  private tracer() {
    const a = this.a, at = a.atlas, vus = new Set<string>(), G = { r: a.sids('precentral-gyrus-r')[0], l: a.sids('precentral-gyrus-l')[0] }, mo = a.sids('white-matter-of-spinal-cord')[0], L: [string, 'r' | 'l', string[]][] = []; this.absents = []
    for (const e of [...this.mv.muscles, ...this.mv.phases.flatMap((p) => p.roles ?? [])]) { if (e[1] !== 'moteur') continue; const n = NERFS[e[0]]; if (!n) { if (!this.absents.includes(MUSCLES[e[0]][0])) this.absents.push(MUSCLES[e[0]][0]); continue } const c = coteDe(this.mv, e); for (const s of c ? [c] : (['r', 'l'] as const)) { const k = `${n.nom}${s}`; if (vus.has(k)) { const l = L.find((x) => NERFS[x[0]].nom === n.nom && x[1] === s); if (l && !l[2].includes(e[0])) l[2].push(e[0]); continue } if (L.length >= 8) continue; vus.add(k); L.push([e[0], s as 'r' | 'l', [e[0]]]) } }
    for (const [k, s, cles] of L) {
      const n = NERFS[k], m = s === 'r' ? -1 : 1, sm = sidsMuscle(at, k, s); if (!sm.length) continue; const ctr = at.structures[sm[0]].ctr, co = CORTEX[n.zone], cx = (x: number): number => -m * x, D: Noeud[] = courbe([[cx(co[0]), co[1], co[2]], [cx(co[0] * 0.72), 1.655, -0.006], [cx(0.0265), 1.635, -0.0045], [cx(0.0195), 1.616, -0.004], [cx(0.0115), 1.6, -0.0025], ...(n.depuis === 'moelle' ? [[cx(0.0062), 1.584, 0.003] as V3, [cx(0.0034), 1.5691, -0.0095] as V3] : [])], 34).map((p) => ({ p, sid: s === 'r' ? G.l : G.r }))
      if (n.depuis === 'moelle') { const Y: V3[] = [[cx(0.002), 1.557, -0.017], [m * 0.0015, 1.549, -0.0225]]; for (let y = 1.54; y > n.y; y -= 0.03) Y.push([m * 0.0045, y, zAxe(y)]); Y.push([m * 0.0045, n.y + 0.003, zAxe(n.y)], [m * 0.0032, n.y, zAxe(n.y) + 0.002]); D.push(...courbe([D[D.length - 1].p, ...Y], 60).slice(1).map((p) => ({ p, sid: mo }))) }
      const re = (x: string) => new RegExp(`^(${x})-${s}$`), de = D[D.length - 1].p, ch = (x: string) => chemin(a.trajets, ['nerf'], de, ctr, (i) => i >= 0 && re(x).test(at.idDe(i)), 0.016); let nf = n.depuis === 'moelle' ? ch(`anterior-root-of-spinal-nerve|${n.branches}`) : []; if (nf.length < 4) nf = ch(n.branches); if (nf.length < 2) { this.absents.push(MUSCLES[k][0]); continue }
      const d0 = nf[0], g = Math.hypot(d0.p[0] - de[0], d0.p[1] - de[1], d0.p[2] - de[2]), pont: Noeud[] = g > 0.008 ? courbe([de, mel(de, d0.p, 0.5), d0.p], 10).slice(1, -1).map((p, i) => ({ p, sid: i < 5 && n.depuis === 'moelle' ? mo : d0.sid })) : [], bout = nf[nf.length - 1]
      const chem = new Chemin([{ l: [...D, ...pont, ...nf.map((x) => ({ p: x.p, sid: x.sid })), ...[0.35, 0.7, 1].map((q) => ({ p: mel(bout.p, ctr, q), sid: sm[0] }))], de: 0, a: 1, col: COL.signal }]); this.voies.push({ cle: `${k}|${s}`, cles, nerf: n.nom, s: new Signal(a, chem, COL.signal, 18), sids: [...new Set(nf.map((x) => x.sid))] })
    } this.tout = this.voies
  }
  /** Nerfs parcourus, pour le texte d'accompagnement. */
  get nerfs() { return [...new Set(this.tout.map((v) => v.nerf))] }
  /** Organe à garder dans le cadre pour chaque mécanisme. */
  organe(m: Mecanisme): number[] { return m === 'nerveux' ? (this.voies.length ? this.a.sids('precentral-gyrus-l', 'precentral-gyrus-r') : []) : m === 'circulation' ? [] : m === 'coeur' ? this.a.sids('left-ventricle', 'left-atrium') : this.a.sids('superior-lobe-of-left-lung', 'superior-lobe-of-right-lung', 'diaphragm').filter((s) => this.a.atlas.systemes[this.a.atlas.structures[s].sys].id !== 'fascias') }
  private voir() { for (const w of this.voies) { w.s.g.visible = this.avec.nerveux; w.s.tete.voir(false) } }
  /** Avance avec le geste : même vitesse, même sens, même pause. */
  private image() {
    if (this.ferme || !this.actif || !this.a.flux) { this.u0 = this.j.u; return } let du = this.j.u - this.u0; this.u0 = this.j.u; if (Math.abs(du) > 0.5) du -= Math.sign(du); const dt = Math.max(-0.12, Math.min(0.12, du * this.mv.duree)), v = this.avec, f = this.a.flux; this.t += dt
    if (v.coeur || v.circulation) { this.ph = dt >= 0 ? pasCycle(this.ph, dt, this.coeur) : (((this.ph + (dt * this.coeur) / 60) % 1) + 1) % 1; const e = cycle(this.ph); if (v.coeur || v.circulation) this.a.vie.coeur(e.k, e.a); const q = 0.35 + 1.9 * e.ejection; for (const n of ['ar', 'pa', 'co', 'ed', 'eg']) f.debiter(n, q); for (const n of ['rd', 'rg']) f.debiter(n, 0.2 + 2 * e.remplissage) }
    if (v.respiration) { this.re = (((this.re + (dt * this.souffle) / 60) % 1) + 1) % 1; const am = Math.min(0.95, 0.42 + Math.max(0, this.souffle - 14) * 0.02), x = souffle(this.re) * am; this.a.vie.respirer(x); this.j.ajout = { ...(this.j.ajout ?? {}), respiration: x * 100 }; const w = dt ? (x - this.x0) / Math.abs(dt) : 0; this.x0 = x; const n = w < -0.02 ? -1 : w > 0.02 ? 1 : this.sens; if (n !== this.sens) { this.sens = n; f.regler('air', { col: n >= 0 ? COL.air : COL.usé }) } f.debiter('air', Math.max(-3, Math.min(3, w * 1.6))) }
    if (dt) f.avancer(Math.abs(dt) * (v.circulation || v.coeur ? Math.sqrt(this.coeur / 70) : 1))
    if (v.nerveux) { const R = new Set(this.j.roles().filter((r) => r[1] === 'moteur').map((r) => r[0])), R2 = this.mv.alterne ? new Set(this.j.roles((this.j.u + 0.5) % 1).filter((r) => r[1] === 'moteur').map((r) => r[0])) : R; for (const w of this.voies) { const r = w.cle.endsWith('l') ? R2 : R, on = w.cles.some((k) => r.has(k)); if (on) w.s.salve(this.t * 0.55); else w.s.g.visible = false } }
  }
  fermer() { this.ferme = true; this.fin(); this.j.ajout = null; void this.pret.catch(() => {}).then(() => this.a.fermer(false)); }
}
