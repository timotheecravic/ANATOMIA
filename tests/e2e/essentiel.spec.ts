import { calme, expect, explorer, pointDe, rempli, scene, stats, t, test } from './base'
test('accueil : parcours Muscles, région, vue 3D', async ({ page }) => {
  await page.goto('/'); await expect(page.getByRole('heading', { level: 1 })).toBeVisible(); await expect(page).toHaveTitle(/Anatomia/)
  await page.getByRole('link', { name: /^Muscles/ }).first().click(); await expect(page).toHaveURL(/parcourir\/muscles/)
  await page.locator('[data-test=carte-parcours]', { hasText: 'Cuisse' }).first().click(); await expect(page).toHaveURL(/muscles\/cuisse/)
  await t(page, 'ouvrir-3d').click(); await expect(page).toHaveURL(/explorer/); await expect(page.locator('[data-pret="1"]')).toBeVisible({ timeout: 25_000 })
})
test('explorateur : le modèle est réellement dessiné', async ({ page }) => {
  await explorer(page, 'p=muscles'); await calme(page); const s = await stats(page); expect(s.triangles).toBeGreaterThan(200_000); expect(await rempli(page)).toBeGreaterThan(0.05)
})
test('sélection à la souris, fiche, masquage, annulation', async ({ page }) => {
  await explorer(page, 'p=muscles'); await calme(page); const p = await pointDe(page, 'rectus-femoris-muscle-r'); await page.mouse.click(p.x, p.y)
  await expect(t(page, 'fiche-titre')).toContainText(/droit fémoral/i); await expect(t(page, 'fiche')).toContainText(/Muscles/)
  await page.keyboard.press('h'); await expect.poll(async () => (await scene(page)).masquees.length).toBe(1); await page.keyboard.press('ControlOrMeta+z'); await expect.poll(async () => (await scene(page)).masquees.length).toBe(0)
})
test('recherche tolérante depuis l’accueil', async ({ page }) => {
  await page.goto('/'); const r = t(page, 'recherche').first(); await r.click(); await r.fill('bisseps brakial'); await expect(t(page, 'resultat').first()).toContainText(/biceps brachial/i); await r.press('Enter'); await expect(page).toHaveURL(/explorer\?(s|g)=/); await expect(page.locator('[data-pret="1"]')).toBeVisible({ timeout: 25_000 })
})
test('toutes les catégories de l’accueil ouvrent une page remplie', async ({ page }) => {
  await page.goto('/'); const l = await page.locator('[data-test^="carte-"]').evaluateAll((e) => e.map((x) => [(x as HTMLElement).dataset.test, (x as HTMLAnchorElement).getAttribute('href')!, (x.querySelector('img') as HTMLImageElement)?.getAttribute('src')])); expect(l.length).toBe(20)
  for (const [id, href, img] of l) { expect((await page.request.get(img!)).ok(), `${id} : image`).toBe(true); if (!href!.startsWith('/parcourir')) continue; await page.goto(href!); await expect(page.locator('main a[href*="/explorer?"], main a[href*="/parcourir/"]').nth(1), id!).toBeVisible() }
})
