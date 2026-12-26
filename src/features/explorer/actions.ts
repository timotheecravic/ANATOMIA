/** Actions de l'explorateur, partagées par les boutons, le menu contextuel et le clavier. */
import type { Atlas, V3 } from '@/data/atlas'
import { relations } from '@/data/fiches'
import { VUES, type Vue } from '@/engine/camera/camera'
import { contexte, type Contexte } from '@/engine/partage'
import { sidsRegion } from '@/engine/layers/visibilite'
import { useLocal } from '@/state/prefs'
import { dessinerCalques, exporterReperes, importerReperes } from './calques'
import { useOutils } from './outils-etat'
import { COUPE0, couches, exporterScene, importerScene, PRESETS, scene0, useScene, type Couche, type Scene } from '@/state/scene'
import { dire } from '@/components/ui'
const S = () => useScene.getState(), mod = (f: (s: Scene) => Partial<Scene>, geste = false) => S().modifier(f, { geste })
const avec = <T,>(f: (c: Contexte) => T): T | undefined => { const c = contexte(); return c ? f(c) : undefined }
export const selection = () => S().scene.selection
export const ids = () => { const a = contexte()!.atlas; return { id: (s: number) => (a.structures[s].attache ? `#${s}` : a.idDe(s)), sid: (i: string) => (i.startsWith('#') ? (a.structures[+i.slice(1)] ? +i.slice(1) : undefined) : a.sidParId.get(i)) } }
/** Ajoute à l'état ce qu'il faut pour que ces structures soient visibles. */
const montrer = (s: Scene, l: number[]): Partial<Scene> => { const c = contexte()!, vis = new Set(c.ctl.visibles()), m = new Set(l); return { masquees: s.masquees.filter((x) => !m.has(x)), forcees: [...new Set([...s.forcees, ...l.filter((x) => !vis.has(x))])], isole: s.isole ? [...new Set([...s.isole, ...l])] : null } }
export function selectionner(l: number[], o: { ajout?: boolean; centrer?: boolean; montrer?: boolean } = {}) {
  avec((c) => { mod((s) => { const n = o.ajout ? (l.every((x) => s.selection.includes(x)) ? s.selection.filter((x) => !l.includes(x)) : [...new Set([...s.selection, ...l])]) : l; return { selection: n, ...(o.montrer ? montrer(s, l) : {}) } }); if (l.length === 1 && c.atlas.structures[l[0]].c >= 0) useLocal.getState().vu(c.atlas.idDe(l[0])); if (o.centrer && l.length) requestAnimationFrame(() => centrer(l)) })
}
export const deselectionner = () => { if (selection().length) mod(() => ({ selection: [] })) }
export function centrer(l = selection(), marge = 1.5) { avec((c) => { if (l.length) c.ctl.cadrer(l, { marge: l.length === 1 ? marge : 1.2 }); else c.ctl.cadrer() }) }
export function isoler(l = selection(), reste = 0) { if (!l.length) return dire('Sélectionnez d’abord une structure à isoler.'); mod((s) => ({ ...montrer(s, l), isole: l, reste })); requestAnimationFrame(() => centrer(l, 1.25)) }
/** Rend presque transparent tout ce qui n'est pas cette structure, sans bouger la caméra. */
export const degager = (k: number) => mod((s) => ({ ...montrer(s, [k]), isole: [k], reste: 0.1 }))
export function basculerIsolation() { const s = S().scene; if (s.isole) quitterIsolation(); else isoler() }
export function quitterIsolation() { mod(() => ({ isole: null, reste: 0 })) }
export function masquer(l = selection()) { if (!l.length) return dire('Sélectionnez d’abord une structure à masquer.'); mod((s) => ({ masquees: [...new Set([...s.masquees, ...l])], forcees: s.forcees.filter((x) => !l.includes(x)), selection: s.selection.filter((x) => !l.includes(x)) })); avec((c) => dire(l.length === 1 ? `${c.atlas.nom(l[0])} : structure masquée` : `${l.length} structures masquées`, { nom: 'Annuler', faire: () => S().annuler() })) }
export const reafficher = (l: number[]) => mod((s) => ({ masquees: s.masquees.filter((x) => !l.includes(x)) }))
export const toutReafficher = () => mod(() => ({ masquees: [], isole: null, opacites: {} }))
export function transparence(l = selection(), v?: number, geste = false) { if (!l.length) return dire('Sélectionnez d’abord une structure.'); mod((s) => { const o = { ...s.opacites }, x = v ?? (l.every((k) => (o[k] ?? 1) < 0.9) ? 1 : 0.28); for (const k of l) if (x >= 0.995) delete o[k]; else o[k] = x; return { opacites: o } }, geste) }
export function colorer(l: number[], col: string | null) { mod((s) => { const c = { ...s.couleurs }; for (const k of l) if (col) c[k] = col; else delete c[k]; return { couleurs: c } }) }
const lier = (l: number[], f: (r: ReturnType<typeof relations>) => number[], vide: string, estompe = true) => avec((c) => { const x = [...new Set(l.flatMap((k) => f(relations(c.atlas, c.savoir, k))))]; if (!x.length) return dire(vide); mod((s) => ({ ...montrer(s, [...l, ...x]), ...(estompe ? { isole: [...new Set([...l, ...x])], reste: 0.07 } : {}) })); requestAnimationFrame(() => centrer([...l, ...x])) })
export function attaches(l = selection()) { lier(l, (r) => [...r.attaches.o, ...r.attaches.t, ...r.os], 'Aucune zone d’attache n’est modélisée pour cette structure.'); avec((c) => { const a = l.flatMap((k) => { const r = relations(c.atlas, c.savoir, k); return [...r.attaches.o, ...r.attaches.t] }); if (a.length) mod((s) => { const o = { ...s.opacites }; for (const k of l) o[k] = 0.35; return { opacites: o } }, true); S().finGeste() }) }
/** Peau et cavités : l'enveloppe devient translucide pour voir ce qu'elle recouvre. */
export const voisins = (l = selection()) => { lier(l, (r) => r.voisins, 'Aucune structure voisine enregistrée.'); avec((c) => { const e = l.filter((k) => ['peau', 'cavites'].includes(c.atlas.systemes[c.atlas.structures[k].sys].id)); if (!e.length) return; mod((s) => ({ opacites: { ...s.opacites, ...Object.fromEntries(e.map((k) => [k, 0.18])) } }), true); S().finGeste() }) }
export const nerfs = (l = selection()) => lier(l, (r) => r.nerfs, 'Le nerf de cette structure n’est pas relié à un modèle 3D.')
export const vaisseaux = (l = selection()) => lier(l, (r) => r.vaisseaux, 'Les vaisseaux de cette structure ne sont pas reliés à un modèle 3D.')
/** Vue des tissus : muscles en place d'un côté du corps, retirés de l'autre pour voir les os, les nerfs et les organes. */
const moitie = (id: string, a: Atlas): Partial<Scene> => (id === 'tissus' ? { masquees: a.structures.filter((s) => (s.cote === 'l' && ['muscles', 'tendons'].includes(a.systemes[s.sys].id)) || a.concepts[s.c]?.id === 'greater-omentum').map((s) => s.sid) } : {})
export const preset = (id: string) => { const p = PRESETS.find((x) => x.id === id); if (p) mod((s) => ({ ...scene0(), cote: s.cote, region: s.region, titre: s.titre, etiquettes: s.etiquettes, ...p.scene, ...moitie(p.id, contexte()!.atlas) })) }
export const couche = (id: string, p: Partial<Couche>, geste = false) => mod((s) => ({ couches: { ...s.couches, [id]: { ...s.couches[id], ...p } } }), geste)
export const isolerCouche = (id: string) => mod((s) => ({ couches: Object.fromEntries(Object.entries(s.couches).map(([k, c]) => [k, { ...c, v: k === id || (c.verrou && c.v) }])), isole: null }))
export function vue(v: Vue) { avec((c) => { const l = selection(); if (v === 'perspective' && !l.length) c.ctl.cadrer(undefined, { angle: VUES[v] }); else c.m.camera.aller({ t: VUES[v][0], p: VUES[v][1] }) }) }
export function reinitCamera() { avec((c) => c.ctl.cadrer(undefined, { angle: VUES.face, marge: 1.04 })) }
export function reinitTout() { mod((s) => ({ ...scene0(), ...(s.region ? { region: s.region, titre: s.titre, cote: s.cote } : {}) })); requestAnimationFrame(reinitCamera) }
export const eclater = (v: number, geste = false) => mod((s) => ({ eclate: { ...s.eclate, v } }), geste)
export function reassembler() { mod((s) => ({ eclate: { ...s.eclate, v: 0 }, places: {}, verrous: [] })) }
export const reassemblerUn = (k: number) => mod((s) => { const p = { ...s.places }; delete p[k]; return { places: p, verrous: s.verrous.filter((x) => x !== k) } })
export const verrouiller = (k: number) => mod((s) => ({ verrous: s.verrous.includes(k) ? s.verrous.filter((x) => x !== k) : [...s.verrous, k] }))
export const coupe = (p: Partial<Scene['coupe']>, geste = false) => mod((s) => ({ coupe: { ...s.coupe, ...p } }), geste)
export const basculerCoupe = () => mod((s) => ({ coupe: s.coupe.mode === 'aucune' ? { ...COUPE0, mode: 'transversal' } : { ...COUPE0 } }))
/** Sans les os longs, pour cadrer l'articulation elle-même. */
const courtes = (a: Contexte['atlas'], l: number[]) => { const c = l.filter((k) => Math.max(...a.structures[k].max.map((v, i) => v - a.structures[k].min[i])) < 0.2); return c.length >= 3 ? c : l }
/** Pièces qui définissent le cadrage d'une région, sans la longueur des os qui la traversent. */
export function cadreRegion(atlas: Contexte['atlas'], id: string, cote: Scene['cote'], sys?: string[]): number[] {
  const tous = sidsRegion(atlas, id, cote, sys), joint = ['genou', 'coude', 'poignet', 'cheville', 'hanche', 'epaule'].includes(id) ? sidsRegion(atlas, id, cote, ['articulations', 'tendons']) : [], petits = joint.length > 3 ? joint : sidsRegion(atlas, id, cote, sys ?? ['articulations', 'peau', 'squelette', 'tendons', 'muscles']), h = (k: number) => Math.max(...atlas.structures[k].max.map((v, i) => v - atlas.structures[k].min[i])), t = petits.map(h).sort((a, b) => a - b), seuil = t[Math.floor(t.length * 0.8)] ?? 1, l = petits.filter((k) => h(k) <= seuil)
  return l.length ? l : tous
}
/** Enveloppes rendues translucides à l'ouverture d'un groupe, pour voir l'intérieur. */
const COQUES: Record<string, Record<string, number>> = { 'rein-interieur': { kidney: 0.22 }, oeil: { sclera: 0.3, 'posterior-segment-of-eyeball': 0.25, 'vitreous-body': 0.2 }, 'noyaux-base': { 'white-matter-of-telencephalon': 0.12 }, 'voies-biliaires': { liver: 0.2 } }
/** Ouvre une cible désignée par l'adresse : structure, groupe, région, système ou configuration. */
export function ouvrir(c: Contexte, q: URLSearchParams): boolean {
  const { atlas, savoir } = c, cote = (q.get('c') === 'r' || q.get('c') === 'l' ? q.get('c') : 'tous') as Scene['cote'], base = { cote }, go = (s: Partial<Scene>, cadre: number[] | null, angle?: [number, number]) => { c.ctl.pieces = null; S().charger(s); requestAnimationFrame(() => { c.ctl.garder = true; c.ctl.appliquer(S().scene); c.ctl.pieces = cadre && cadre.length > 1 ? cadre : null; c.ctl.cadrer(cadre ?? undefined, { angle: angle ?? VUES.face, ms: 0, marge: cadre ? (cadre.length === 1 ? 1.5 : 1.12) : 1.04 }) }) }
  const parCote = (k: number) => cote === 'tous' || atlas.structures[k].cote === 'm' || atlas.structures[k].cote === cote
  const sysVis = (l: string[]) => couches([...new Set(l)])
  if (q.has('scene')) { try { const brut = JSON.parse(decodeURIComponent(escape(atob(q.get('scene')!.replace(/-/g, '+').replace(/_/g, '/'))))), x = importerScene(brut, ids()); S().charger(x.scene); requestAnimationFrame(() => { c.ctl.appliquer(S().scene); if (x.camera) c.m.camera.aller(x.camera, 0); else c.ctl.cadrer() }); const n = importerReperes(brut.reperes, ids()); if (n) dire(n > 1 ? `${n} notes ou mesures reçues avec ce lien.` : 'Une note ou mesure reçue avec ce lien.'); return true } catch { dire('Ce lien de scène est incomplet ou abîmé.'); return false } }
  if (q.has('s')) {
    const l = q.get('s')!.split(',').map((i) => atlas.sidParId.get(i) ?? atlas.parId.get(i)?.sids[0]).filter((x): x is number => x !== undefined); if (!l.length) return false
    const s0 = atlas.structures[l[0]], sys = atlas.systemes[s0.sys].id, prof = s0.d > 0.5 || s0.prof === 3, viscere = !['muscles', 'tendons', 'squelette', 'articulations', 'fascias', 'peau', 'graisse', 'cavites'].includes(sys)
    for (const k of l) useLocal.getState().vu(atlas.idDe(k))
    const vs: Partial<Scene> = viscere ? { couches: couches([sys, 'squelette', ...(sys === 'coeur' ? ['arteres', 'veines'] : [])], { squelette: 0.14 }) } : sys === 'muscles' ? { couches: couches(['muscles', 'tendons', 'articulations', 'squelette', 'sens'], prof ? { muscles: 0.22 } : {}), opacites: prof ? Object.fromEntries(l.map((k) => [k, 1])) : {} } : sys === 'peau' ? { couches: couches(['peau', 'sens']) } : sys === 'graisse' ? { couches: couches(['graisse', 'sens', 'muscles', 'tendons', 'squelette', 'articulations']), masquees: atlas.concepts[s0.c].id.startsWith('subcutaneous') ? atlas.structures.filter((x) => x.c >= 0 && atlas.concepts[x.c].id.startsWith('dermis-of')).map((x) => x.sid) : [] } : sys === 'cavites' ? { couches: couches(['cavites', 'squelette', 'articulations'], { cavites: 0.75, squelette: 0.2, articulations: 0.2 }), masquees: atlas.structures.filter((x) => x.sys === s0.sys && !l.includes(x.sid)).map((x) => x.sid) } : /^articular-cartilage/.test(atlas.concepts[s0.c].id) ? { couches: couches(['squelette', 'articulations'], { squelette: 0.22, articulations: 0.1 }), opacites: Object.fromEntries([...l, ...l.flatMap((k) => (s0.c >= 0 && atlas.concepts[s0.c].par >= 0 ? atlas.concepts[atlas.concepts[s0.c].par].sids.filter((j) => atlas.structures[j].cote === atlas.structures[k].cote || atlas.structures[j].cote === 'm') : []))].map((k) => [k, 0.999])) } : { couches: couches(['squelette', 'articulations', 'tendons', ...(sys === 'fascias' ? ['fascias'] : [])]) }
    if (prof && sys === 'muscles') { vs.opacites = Object.fromEntries(l.map((k) => [k, 0.999])); }
    const { min, max } = atlas.bornes(l), z = (min[2] + max[2]) / 2, x = (min[0] + max[0]) / 2, dos = z < -0.045 && sys !== 'snc', angle: [number, number] = [dos ? Math.PI - x * 1.6 : x * 2.2, Math.PI / 2 - 0.06]
    go({ ...base, ...vs, selection: l, titre: atlas.nom(l[0]) }, l, angle); useOutils.getState().regler({ reliefs: q.has('relief') ? { sid: l[0], choix: q.get('relief'), tous: false } : null }); if (!q.get('serre') && !q.has('relief')) setTimeout(() => { const p = c.m.camera.pose; if (p.d < 0.35) c.m.camera.aller({ d: Math.max(p.d * 1.8, 0.3) }, 500) }, 60)
    return true
  }
  if (q.has('g')) { const g = savoir.parId.get(q.get('g')!); if (!g) return false; const l = g.membres.flatMap((m) => atlas.concepts[m].sids).filter(parCote), un = g.type === 'articulation' && cote === 'tous' ? l.filter((k) => atlas.structures[k].cote !== 'l') : l, os = ['muscles'].includes(g.type), ctx = os ? couches(['muscles', 'tendons', 'articulations', 'squelette'], { muscles: 0.1, tendons: 0.2 }) : couches(['squelette', 'articulations', 'tendons'])
    const op = Object.fromEntries(Object.entries(COQUES[g.id] ?? {}).flatMap(([i, v]) => (atlas.parId.get(i)?.sids ?? []).map((k) => [k, v])))
    go({ ...base, ...(os ? { couches: ctx, opacites: Object.fromEntries(un.map((k) => [k, 0.999])), selection: [], forcees: un, titre: g.fr } : { couches: ctx, opacites: op, forcees: un, isole: un, reste: 0, titre: g.fr }) }, g.type === 'articulation' || g.id === 'rein-interieur' ? courtes(atlas, un) : un, os && ['erecteurs', 'trapeze', 'rhomboides', 'fessiers', 'ischio-jambiers', 'mollet', 'gastrocnemien', 'triceps', 'rotateurs-hanche', 'extenseurs-avant-bras'].includes(g.id) ? VUES.dos : [cote === 'l' ? 0.45 : -0.45, 1.5]); return true }
  if (q.has('r')) { const r = atlas.regParId.get(q.get('r')!); if (!r) return false; const sys = q.get('sys')?.split(','), cadre = cadreRegion(atlas, r.id, cote, sys), dos = ['dos', 'nuque', 'lombaire', 'scapulaire', 'fessiere', 'poplite', 'mollet', 'occiput'].includes(r.id)
    const vis = sys ? sysVis([...sys, 'squelette']) : couches(['muscles', 'tendons', 'articulations', 'squelette', 'sens']), plan = q.get('p') as Scene['plan'] | null; go({ ...base, couches: sys && !sys.includes('squelette') && !sys.includes('muscles') ? { ...vis, squelette: { ...vis.squelette, o: 0.16 } } : vis, region: r.id, plan: plan === 'superficiel' || plan === 'profond' ? plan : 'tous', titre: r.fr }, cadre, dos ? VUES.dos : VUES.face); return true }
  if (q.has('sys')) { const l = q.get('sys')!.split(',').filter((x) => atlas.sysParId.has(x)); if (!l.length) return false; const seul = l.some((x) => ['squelette', 'muscles', 'peau'].includes(x)); go({ ...base, couches: couches([...l, ...(seul ? [] : ['squelette'])], seul ? {} : { squelette: 0.14 }), titre: l.length === 1 ? atlas.sysParId.get(l[0])!.fr : null }, null); return true }
  if (q.has('p')) { const p = PRESETS.find((x) => x.id === q.get('p')); if (!p) return false; go({ ...base, ...p.scene, ...moitie(p.id, atlas), titre: p.nom }, null); return true }
  if (q.has('reprendre') || q.has('config')) { const L = useLocal.getState(), d = q.has('config') ? L.configs.find((x) => x.id === q.get('config')) : L.derniere; if (!d) return false; try { const x = importerScene(d.scene, ids()); S().charger(x.scene); requestAnimationFrame(() => { c.ctl.appliquer(S().scene); if (x.camera) c.m.camera.aller(x.camera, 0) }); return true } catch { return false } }
  return false
}
/** Vue complète, avec les notes, les mesures et les reliefs montrés. */
export function sceneComplete(c: Contexte, reperes = true) { const r = reperes ? exporterReperes(ids()) : undefined; return { ...exporterScene(S().scene, ids(), c.m.camera.copie()), ...(r ? { reperes: r } : {}) } }
export function lienScene(c: Contexte, reperes = true) { const e = sceneComplete(c, reperes); const j = JSON.stringify(e, (_k, v) => (typeof v === 'number' ? +v.toFixed(4) : v)); return `${location.origin}${location.pathname}?scene=${btoa(unescape(encodeURIComponent(j))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}` }
export const memoriser = (c: Contexte) => { const s = S().scene; useLocal.getState().noter(() => ({ derniere: { scene: exporterScene(s, ids(), c.m.camera.copie()), titre: s.titre ?? (s.selection.length ? c.atlas.nom(s.selection[0]) : 'Corps humain'), date: Date.now() } })) }
/** Nom de fichier simple : sans accent ni espace. */
export const nomFichier = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export function telecharger(b: Blob, nom: string) { const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = nom; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000) }
/** Capture avec étiquettes redessinées et crédit obligatoire. */
export async function capturer(c: Contexte, echelle: number, etiquettes = true): Promise<Blob> {
  const b = await c.m.photo(echelle), img = await createImageBitmap(b), k = img.width / c.m.camera.w, cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height; const g = cv.getContext('2d')!; g.drawImage(img, 0, 0)
  const css = getComputedStyle(document.documentElement), col = (n: string) => css.getPropertyValue(n).trim(); g.textBaseline = 'middle'
  if (etiquettes && c.ctl.etiquettes) for (const e of c.ctl.etiquettes.releve()) { g.strokeStyle = e.sel ? col('--accent') : col('--doux'); g.fillStyle = g.strokeStyle; g.lineWidth = k; g.beginPath(); g.moveTo(e.x1 * k, e.y1 * k); g.lineTo(e.x2 * k, e.y2 * k); g.stroke(); g.beginPath(); g.arc(e.x2 * k, e.y2 * k, 2.4 * k, 0, 7); g.fill(); g.fillStyle = e.sel ? col('--accent') : col('--carte'); g.beginPath(); g.roundRect(e.x * k, e.y * k, e.w * k, e.h * k, 7 * k); g.fill(); g.strokeStyle = col('--bord'); g.stroke(); g.fillStyle = e.sel ? '#fff' : col('--texte'); g.font = `500 ${12 * k}px "Inter Variable", sans-serif`; g.fillText(e.texte, (e.x + 8) * k, (e.y + e.h / 2) * k, (e.w - 14) * k) }
  if (etiquettes) dessinerCalques(g, k, c.m.canvas)
  g.font = `500 ${11 * k}px "Inter Variable", sans-serif`; g.fillStyle = col('--doux'); g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText('Anatomia · modèles Z-Anatomy, BodyParts3D, HuBMAP · CC BY-SA 4.0', cv.width - 14 * k, cv.height - 14 * k)
  return new Promise((ok, ko) => cv.toBlob((x) => (x ? ok(x) : ko(new Error('Capture impossible'))), 'image/png'))
}
export const mm = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) * 1000
export const angle3 = (a: V3, b: V3, c: V3) => { const u = a.map((v, i) => v - b[i]), w = c.map((v, i) => v - b[i]), n = Math.hypot(...u) * Math.hypot(...w); return n ? (Math.acos(Math.min(1, Math.max(-1, (u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / n))) * 180) / Math.PI : 0 }
