import { CONSEILS } from '../../src/data/mouvements/conseils'
import { MOUVEMENTS } from '../../src/data/mouvements'
import { expect, t, test } from './base'
const u = (page: import('@playwright/test').Page) => page.locator('[data-test=progression]').evaluate((e) => +((e as HTMLInputElement).value ?? 0))
test('bibliothèque : filtres, recherche et lien depuis un muscle', async ({ page }) => {
  await page.goto('/mouvements'); await expect(t(page, 'carte-mouvement')).toHaveCount(MOUVEMENTS.length); await t(page, 'recherche-mouvement').fill('squat'); await expect(t(page, 'carte-mouvement').first()).toContainText(/squat/i); await page.goto('/mouvements?s=rectus-femoris-muscle-r'); await expect(page.getByText('Mouvements où intervient')).toContainText(/droit fémoral/i); expect(await t(page, 'carte-mouvement').count()).toBeGreaterThan(3)
})
test('filtres : muscle, matériel et difficulté, gardés dans l’adresse', async ({ page }) => {
  const nb = MOUVEMENTS.filter((m) => CONSEILS[m.id]?.mat === 'halteres').length; expect(nb).toBeGreaterThan(5); await page.goto('/mouvements?mat=halteres'); await expect(t(page, 'carte-mouvement')).toHaveCount(nb)
  await page.goto('/mouvements?mu=fessiers&niv=1'); await expect(t(page, 'carte-mouvement').first()).toBeVisible(); const n = await t(page, 'carte-mouvement').count(); expect(n).toBeGreaterThan(1); expect(n).toBeLessThan(40); await t(page, 'effacer-filtres').click(); await expect(t(page, 'carte-mouvement')).toHaveCount(MOUVEMENTS.length); await expect(page).toHaveURL(/\/mouvements$/)
})
test('lecteur : toutes les commandes', async ({ page }) => {
  await page.goto('/mouvements/squat?outil=1&test=1'); await t(page, 'details').click({ timeout: 25_000 }); await expect(t(page, 'muscle').first()).toBeVisible({ timeout: 25_000 }); await expect.poll(() => u(page)).toBeGreaterThan(0.02); await t(page, 'lecture').click(); const a = await u(page); await page.waitForTimeout(250); expect(await u(page)).toBe(a)
  await t(page, 'suivante').click(); const b = await u(page); expect(b).toBeGreaterThan(a); await t(page, 'precedente').click(); expect(await u(page)).toBeLessThan(b); await t(page, 'fin').click(); expect(await u(page)).toBe(1); await t(page, 'debut').click(); expect(await u(page)).toBe(0)
  await page.keyboard.press('Space'); await expect.poll(() => u(page)).toBeGreaterThan(0.03); await t(page, 'inverse').click(); const c = await u(page); await page.waitForTimeout(150); expect(await u(page)).not.toBe(c); await t(page, 'stop').click(); expect(await u(page)).toBe(0)
  await t(page, 'phase').nth(1).click(); await expect(t(page, 'phase-nom')).toHaveText('Position basse'); await page.locator('[data-test=angle-0]').fill('90'); const g = await page.evaluate(async () => { const A = (window as any).ANATOMIA; return Math.round((await A.rig()).sq.P['genou.d']) }); expect(Math.abs(g - 90)).toBeLessThan(4)
})
test('lecteur : vues, masquage d’un muscle, couleurs, clic 3D', async ({ page }) => {
  await page.goto('/mouvements/curl-biceps?outil=1&test=1'); await t(page, 'details').click({ timeout: 25_000 }); await expect(t(page, 'muscle').first()).toBeVisible({ timeout: 25_000 }); await t(page, 'lecture').click(); await t(page, 'muscle').first().click(); await t(page, 'masquer-muscle').click(); await t(page, 'affichage').click(); await t(page, 'tout-reafficher').click()
  await t(page, 'col-moteur').fill('#00aa55'); expect(await page.evaluate(() => JSON.parse(localStorage.getItem('anatomia.prefs.v1')!).roles[0])).toBe('#00aa55'); await t(page, 'dalto').click(); await t(page, 'traction').click(); const n = await page.evaluate(() => (window as any).ANATOMIA.m.aides.children.filter((x: any) => x.isInstancedMesh && x.count > 0).length); expect(n).toBeGreaterThan(2)
})
test('comparaison : caméras liées en miroir puis libres', async ({ page }) => {
  await page.goto('/comparer?test=1'); await expect(t(page, 'nom-b')).toContainText('gauche', { timeout: 25_000 }); const P = () => page.evaluate(() => [(window as any).ANATOMIA, (window as any).ANATOMIA2].map((x) => x.m.camera.pose.t)); await page.waitForTimeout(500); await page.mouse.move(300, 500); await page.mouse.down(); await page.mouse.move(380, 500, { steps: 5 }); await page.mouse.up(); await page.waitForTimeout(700); const [a, b] = await P(); expect(a).toBeCloseTo(-b, 3); expect(Math.abs(a + 0.45)).toBeGreaterThan(0.1)
  await t(page, 'lier').click(); await page.mouse.move(300, 500); await page.mouse.down(); await page.mouse.move(360, 500, { steps: 5 }); await page.mouse.up(); await page.waitForTimeout(500); const c = await P(); expect(c[1]).toBeCloseTo(b, 1); expect(c[0]).not.toBeCloseTo(a, 2)
  await t(page, 'exemples').selectOption('couches'); await expect(t(page, 'nom-b')).toContainText('Squelette'); const [d] = await Promise.all([page.waitForEvent('download'), t(page, 'photo').click()]); expect(d.suggestedFilename()).toBe('anatomia-comparaison.png')
})
test('pose à la main : tirer, clavier, limites, retour au mouvement', async ({ page }) => {
  await page.goto('/mouvements'); await t(page, 'entree-pose').click(); await expect(t(page, 'poignee-pied.d')).toBeVisible({ timeout: 25_000 }); await page.goto(`${page.url()}&test=1`); await expect(t(page, 'poignee-pied.d')).toBeVisible({ timeout: 25_000 }); await t(page, 'details').click(); await page.waitForTimeout(700); await expect(t(page, 'pose-angles')).toBeVisible({ timeout: 25_000 }); const P = () => page.evaluate(async () => ({ ...(await (window as any).ANATOMIA.rig()).sq.P }) as Record<string, number>)
  const b = (await t(page, 'poignee-pied.d').boundingBox())!, x = b.x + b.width / 2, y = b.y + b.height / 2; await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x - 30, y - 190, { steps: 10 }); await expect(page.getByRole('status').filter({ hasText: /Pied droit|Limite/ })).toBeVisible(); await page.mouse.up()
  const a = await P(); expect(a['genou.d']).toBeGreaterThan(40); expect(a['genou.d']).toBeLessThanOrEqual(145); expect(a['genou.g'] ?? 0).toBeLessThan(1); await expect(t(page, 'pose-muscles').first().getByRole('button').first()).toBeVisible()
  await t(page, 'poignee-main.g').focus(); for (let i = 0; i < 6; i++) await page.keyboard.press('Shift+ArrowUp'); expect((await P())['coude.g']).toBeGreaterThan(20)
  await t(page, 'pose-debout').click(); expect(Object.values(await P()).every((v) => Math.abs(v) < 1e-6)).toBe(true); await t(page, 'pose-fermer').click(); await expect(t(page, 'transport')).toBeVisible(); await expect(t(page, 'poignees')).toHaveCount(0); await expect(t(page, 'titre-mouvement')).toHaveText('Squat')
})
