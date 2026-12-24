/** Surveille les erreurs de console, les exceptions et les requêtes en échec pendant chaque test. */
import { expect, test as base, type Page } from '@playwright/test'
export const test = base.extend<{ propre: string[] }>({
  propre: [async ({ page }, utiliser) => {
    const l: string[] = []; page.on('pageerror', (e) => l.push(`exception : ${e.message}`)); page.on('console', (m) => { if (m.type() === 'error') l.push(`console : ${m.text()}`) }); page.on('response', (r) => { if (r.status() >= 400) l.push(`réseau ${r.status()} : ${r.url()}`) })
    await utiliser(l); expect(l, 'aucune erreur de console ou de réseau').toEqual([])
  }, { auto: true }],
})
export { expect }
export const t = (page: Page, id: string) => page.locator(`[data-test="${id}"]`)
/** Ouvre l'explorateur et attend que les modèles soient affichés. */
export async function explorer(page: Page, q = '') { await page.goto(`/explorer?test=1${q && `&${q}`}`); await expect(page.locator('[data-pret="1"]')).toBeVisible({ timeout: 25_000 }); await page.waitForFunction(() => (window as any).ANATOMIA.m.stats.triangles > 0) }
export const scene = (page: Page) => page.evaluate(() => (window as any).ANATOMIA.useScene.getState().scene)
export const stats = (page: Page) => page.evaluate(() => (window as any).ANATOMIA.m.stats)
/** Position à l'écran d'un point réellement visible d'une structure. */
export async function pointDe(page: Page, id: string): Promise<{ x: number; y: number }> {
  return page.evaluate(async (id) => { const { m, atlas } = (window as any).ANATOMIA, s = atlas.structures[atlas.sidParId.get(id)], r = m.canvas.getBoundingClientRect(); for (const f of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8]) for (const g of [0.5, 0.35, 0.65, 0.2, 0.8]) { const p = m.camera.projeterPoint([s.min[0] + (s.max[0] - s.min[0]) * g, s.min[1] + (s.max[1] - s.min[1]) * f, (s.min[2] + s.max[2]) / 2]), libre = (document.elementFromPoint(p[0] + r.left, p[1] + r.top) as HTMLElement | null)?.dataset.scene; if (!libre) continue; const t = await m.pointage.pointer(p[0], p[1]); if (t?.sid === s.sid) return { x: p[0] + r.left, y: p[1] + r.top } } throw new Error(`${id} n'est pas visible`) }, id)
}
/** Proportion de pixels de la scène différents du fond : preuve que le modèle est réellement dessiné. */
export const rempli = (page: Page) => page.evaluate(() => { const { m } = (window as any).ANATOMIA; m.rendre(); const c = document.createElement('canvas'); c.width = 160; c.height = 100; const g = c.getContext('2d')!; g.drawImage(m.canvas, 0, 0, 160, 100); const d = g.getImageData(0, 0, 160, 100).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) > 22) n++; return n / 16000 })
/** Attend que la caméra et les transitions soient terminées. */
export const calme = (page: Page) => page.waitForFunction(() => { const c = (window as any).ANATOMIA; return !c.m.camera.enMouvement && Math.abs(c.ctl.v - c.ctl.vers) < 1e-6 })
