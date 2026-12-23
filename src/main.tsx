import { chargerAtlas } from '@/data/atlas'
import { Moteur } from '@/engine/renderer/moteur'
const h = document.getElementById('root')!; h.style.cssText = 'position:fixed;inset:0'; const c = document.createElement('canvas'); c.style.cssText = 'width:100%;height:100%;display:block'; h.append(c)
const a = await chargerAtlas(), m = new Moteur(c, a, h); (window as any).M = m; (window as any).A = a; m.reglerFond('#FFFFFF', '#E9EBF0')
const n = a.structures.length, v = { dehors: new Float32Array(n), dedans: new Float32Array(n) }; (window as any).voir = (f: (s: any, c: any, sys: string) => number) => { for (const s of a.structures) v.dehors[s.sid] = f(s, a.concepts[s.c], a.systemes[s.sys].id); return m.appliquer(v, false) }
await (window as any).voir((_s: any, _c: any, y: string) => +['muscles', 'squelette', 'tendons', 'sens', 'fascias'].includes(y)); m.camera.cadrer([-0.35, 0, -0.15], [0.35, 1.745, 0.15], { ms: 0 })
