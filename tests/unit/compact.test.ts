import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { MODELES } from '@/data/modeles-vues'
import { Atlas } from '@/data/atlas'
import { compacter } from '@/data/compact'
import { PRESETS, scene0 } from '@/state/scene'
const brut = JSON.parse(readFileSync('public/data/atlas.json', 'utf8'))
it('le catalogue compacté redonne exactement le même atlas', () => { const { atlas, voisins } = compacter(brut), a = new Atlas(brut), b = new Atlas(JSON.parse(JSON.stringify(atlas))); expect(b.complet).toBe(false); b.poserVoisins(voisins); expect(b.complet).toBe(true); for (let i = 0; i < a.structures.length; i++) if (JSON.stringify(a.structures[i]) !== JSON.stringify(b.structures[i])) expect(b.structures[i]).toEqual(a.structures[i]); expect(b.structures.length).toBe(a.structures.length); expect(b.concepts).toEqual(a.concepts) })
it('les modèles demandés d’avance sont ceux que chaque vue affiche', () => { const vus = (c: Record<string, { v: boolean }>) => Object.keys(c).filter((k) => c[k].v).sort(); for (const [id, l] of Object.entries(MODELES)) expect([...l].sort(), id || 'vue de départ').toEqual(vus((id ? PRESETS.find((p) => p.id === id)!.scene.couches : scene0().couches)!)) })
