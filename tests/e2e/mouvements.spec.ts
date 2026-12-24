import { expect, t, test } from './base'
const u = (page: import('@playwright/test').Page) => page.locator('[data-test=progression]').evaluate((e) => +((e as HTMLInputElement).value ?? 0))
test('bibliothèque : filtres, recherche et lien depuis un muscle', async ({ page }) => {
  await page.goto('/mouvements'); await expect(t(page, 'carte-mouvement')).toHaveCount(88); await t(page, 'recherche-mouvement').fill('squat'); await expect(t(page, 'carte-mouvement').first()).toContainText(/squat/i); await page.goto('/mouvements?s=rectus-femoris-muscle-r'); await expect(page.getByText('Mouvements où intervient')).toContainText(/droit fémoral/i); expect(await t(page, 'carte-mouvement').count()).toBeGreaterThan(3)
})
test('lecteur : toutes les commandes', async ({ page }) => {
  await page.goto('/mouvements/squat?test=1'); await expect(t(page, 'muscle').first()).toBeVisible({ timeout: 25_000 }); await expect.poll(() => u(page)).toBeGreaterThan(0.02); await t(page, 'lecture').click(); const a = await u(page); await page.waitForTimeout(250); expect(await u(page)).toBe(a)
  await t(page, 'suivante').click(); const b = await u(page); expect(b).toBeGreaterThan(a); await t(page, 'precedente').click(); expect(await u(page)).toBeLessThan(b); await t(page, 'fin').click(); expect(await u(page)).toBe(1); await t(page, 'debut').click(); expect(await u(page)).toBe(0)
  await page.keyboard.press('Space'); await expect.poll(() => u(page)).toBeGreaterThan(0.03); await t(page, 'inverse').click(); const c = await u(page); await page.waitForTimeout(150); expect(await u(page)).not.toBe(c); await t(page, 'stop').click(); expect(await u(page)).toBe(0)
  await t(page, 'phase').nth(1).click(); await expect(t(page, 'phase-nom')).toHaveText('Position basse'); await page.locator('[data-test=angle-0]').fill('90'); const g = await page.evaluate(async () => { const A = (window as any).ANATOMIA; return Math.round((await A.rig()).sq.P['genou.d']) }); expect(Math.abs(g - 90)).toBeLessThan(4)
})
test('lecteur : vues, masquage d’un muscle, couleurs, clic 3D', async ({ page }) => {
  await page.goto('/mouvements/curl-biceps?test=1'); await expect(t(page, 'muscle').first()).toBeVisible({ timeout: 25_000 }); await t(page, 'lecture').click(); await t(page, 'muscle').first().click(); await t(page, 'masquer-muscle').click(); await t(page, 'affichage').click(); await t(page, 'tout-reafficher').click()
  await t(page, 'col-moteur').fill('#00aa55'); expect(await page.evaluate(() => JSON.parse(localStorage.getItem('anatomia.prefs.v1')!).roles[0])).toBe('#00aa55'); await t(page, 'dalto').click(); await t(page, 'traction').click(); const n = await page.evaluate(() => (window as any).ANATOMIA.m.aides.children.filter((x: any) => x.isInstancedMesh && x.count > 0).length); expect(n).toBeGreaterThan(2)
})
test('comparaison : caméras liées en miroir puis libres', async ({ page }) => {
  await page.goto('/comparer?test=1'); await expect(t(page, 'nom-b')).toContainText('gauche', { timeout: 25_000 }); const P = () => page.evaluate(() => [(window as any).ANATOMIA, (window as any).ANATOMIA2].map((x) => x.m.camera.pose.t)); await page.waitForTimeout(500); await page.mouse.move(300, 500); await page.mouse.down(); await page.mouse.move(380, 500, { steps: 5 }); await page.mouse.up(); await page.waitForTimeout(700); const [a, b] = await P(); expect(a).toBeCloseTo(-b, 3); expect(Math.abs(a + 0.45)).toBeGreaterThan(0.1)
  await t(page, 'lier').click(); await page.mouse.move(300, 500); await page.mouse.down(); await page.mouse.move(360, 500, { steps: 5 }); await page.mouse.up(); await page.waitForTimeout(500); const c = await P(); expect(c[1]).toBeCloseTo(b, 1); expect(c[0]).not.toBeCloseTo(a, 2)
  await t(page, 'exemples').selectOption('couches'); await expect(t(page, 'nom-b')).toContainText('Squelette'); const [d] = await Promise.all([page.waitForEvent('download'), t(page, 'photo').click()]); expect(d.suggestedFilename()).toBe('anatomia-comparaison.png')
})
