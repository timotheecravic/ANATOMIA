/** Séquences répétées dans une même page : mémoire JavaScript, ressources GPU et fluidité ne doivent pas dériver. */
import type { CDPSession, Page } from '@playwright/test'
import { expect, explorer, test } from './base'
interface Releve { js: number; geo: number; tex: number; noeuds: number; ecouteurs: number }
async function releve(page: Page, c: CDPSession): Promise<Releve> { for (let i = 0; i < 3; i++) await c.send('HeapProfiler.collectGarbage'); const { metrics } = await c.send('Performance.getMetrics'), v = (n: string) => metrics.find((x) => x.name === n)!.value; const g = await page.evaluate(() => { const i = (window as any).ANATOMIA.m.renderer.info.memory; return { geo: i.geometries, tex: i.textures } }); return { js: v('JSHeapUsedSize') / 1e6, noeuds: v('Nodes'), ecouteurs: v('JSEventListeners'), ...g } }
const cycle = (page: Page) => page.evaluate(async () => {
  const { useScene, m, ctl, atlas } = (window as any).ANATOMIA, S = () => useScene.getState(), image = () => new Promise((r) => requestAnimationFrame(r)), pause = async (n: number) => { for (let i = 0; i < n; i++) await image() }, C = (v: string[]) => Object.fromEntries(Object.entries(S().scene.couches).map(([k, c]: any) => [k, { ...c, v: v.includes(k), o: 1 }]))
  for (const [i, v] of [['squelette'], ['muscles', 'tendons', 'squelette'], ['coeur', 'arteres', 'veines', 'squelette'], ['peau'], ['snc', 'nerfs', 'squelette'], ['digestif', 'respiratoire', 'urinaire', 'squelette']].entries()) {
    S().modifier(() => ({ couches: C(v), region: ['genou', 'epaule', 'main', null, 'tete', 'abdomen'][i] })); await pause(6); const s = [...ctl.visibles()].slice(0, 40); if (s.length) { S().modifier(() => ({ selection: [s[0]], isole: s })); await ctl.cadrer(s, { ms: 60 }); await pause(6); S().modifier(() => ({ isole: null, masquees: s.slice(0, 10), opacites: Object.fromEntries(s.slice(10, 20).map((k: number) => [k, 0.3])) })); await pause(4) }
    S().modifier((x: any) => ({ eclate: { ...x.eclate, v: 0.8 } })); await pause(8); S().modifier((x: any) => ({ eclate: { ...x.eclate, v: 0 }, coupe: { ...x.coupe, mode: 'sagittal', pos: 0.5 } })); await pause(6); S().charger({}); await pause(4)
  } void atlas; m.demander() })
test('explorateur : 25 cycles sans fuite ni ralentissement', async ({ page }) => {
  test.setTimeout(170_000); await explorer(page, 'p=muscles'); const c = await page.context().newCDPSession(page); await c.send('Performance.enable'); await c.send('HeapProfiler.enable'); const R: Releve[] = [], T: number[] = []
  for (let i = 0; i < 25; i++) { const t = Date.now(); await cycle(page); T.push(Date.now() - t); if (i >= 4 && i % 5 === 4) R.push(await releve(page, c)) }
  console.log('STABILITE explorateur', JSON.stringify({ releves: R.map((r) => ({ js: +r.js.toFixed(1), geo: r.geo, tex: r.tex, noeuds: r.noeuds, ecouteurs: r.ecouteurs })), ms: T }))
  const a = R[0], b = R.at(-1)!; expect(b.js, 'mémoire JavaScript').toBeLessThan(a.js * 1.15 + 6); expect(b.geo, 'géométries GPU').toBeLessThanOrEqual(a.geo + 6); expect(b.tex, 'textures GPU').toBeLessThanOrEqual(a.tex + 2); expect(b.noeuds, 'nœuds de page').toBeLessThan(a.noeuds * 1.3 + 200); expect(b.ecouteurs, 'écouteurs').toBeLessThan(a.ecouteurs * 1.2 + 40)
  const med = (l: number[]) => [...l].sort((x, y) => x - y)[l.length >> 1]; expect(med(T.slice(-8)), 'durée des cycles').toBeLessThan(med(T.slice(4, 12)) * 1.35)
})
test('navigation : 12 allers-retours entre explorateur, mouvements, physiologie et quiz', async ({ page }) => {
  test.setTimeout(170_000); await explorer(page, 'p=muscles'); const c = await page.context().newCDPSession(page); await c.send('Performance.enable'); await c.send('HeapProfiler.enable'); const R: Releve[] = []
  const aller = async (u: string) => { await page.evaluate((x) => { history.pushState({}, '', x); dispatchEvent(new PopStateEvent('popstate')) }, u); await page.waitForFunction(() => !!document.querySelector('[data-pret="1"]'), undefined, { timeout: 25_000 }); /* pas de waitForSelector : sa poignée retiendrait l'ancienne page */ await page.waitForTimeout(350) }
  for (let i = 0; i < 12; i++) { for (const u of ['/mouvements/squat?outil=1&test=1', '/physiologie/coeur?e=3&test=1', '/apprendre/quiz?theme=squelette&types=nommer&test=1', '/mouvements/marche?e=4&test=1', '/explorer?p=organes&test=1']) await aller(u); if (i % 3 === 2) R.push(await releve(page, c)) }
  console.log('STABILITE navigation', JSON.stringify(R.map((r) => ({ js: +r.js.toFixed(1), geo: r.geo, tex: r.tex, noeuds: r.noeuds, ecouteurs: r.ecouteurs }))))
  const a = R[0], b = R.at(-1)!; expect(b.js, 'mémoire JavaScript').toBeLessThan(a.js * 1.2 + 8); expect(b.geo, 'géométries GPU').toBeLessThanOrEqual(a.geo + 12); expect(b.tex, 'textures GPU').toBeLessThanOrEqual(a.tex + 3); expect(b.noeuds, 'nœuds de page').toBeLessThan(a.noeuds * 1.4 + 300); expect(b.ecouteurs, 'écouteurs').toBeLessThan(a.ecouteurs * 1.4 + 200)
})
