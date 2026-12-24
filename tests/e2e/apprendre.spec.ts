import { expect, test } from '@playwright/test'
test('visite guidée : du début à la fin', async ({ page }) => {
  await page.goto('/apprendre/visite/oeil?test=1'); await page.waitForSelector('[data-pret]', { state: 'attached', timeout: 30000 })
  for (let i = 0; i < 7; i++) { await page.getByTestId('suivant').or(page.locator('[data-test=suivant]')).first().click() }
  await expect(page.locator('[data-test=etape-nom]')).toContainText('Muscles de l’œil'); await page.locator('[data-test=terminer]').click()
  await expect(page).toHaveURL(/\/apprendre$/); await expect(page.getByLabel('Terminée')).toHaveCount(1)
})
test('quiz : erreur, bilan, puis révision', async ({ page }) => {
  await page.goto('/apprendre/quiz?theme=organes&n=2&types=nommer&graine=5&test=1'); await page.waitForSelector('[data-pret]', { state: 'attached', timeout: 30000 })
  for (let i = 0; i < 2; i++) { await page.locator('[data-test=passer]').click(); await expect(page.locator('[data-test=correction]')).toHaveAttribute('data-bon', '0'); await page.locator('[data-test=continuer]').click() }
  await expect(page.locator('[data-test=bilan]')).toContainText('0 sur 2'); await page.goto('/apprendre'); await expect(page.locator('[data-test=erreurs]')).toContainText('(2)')
  await page.locator('[data-test=erreurs]').click(); await expect(page.locator('[data-test=question]')).toBeVisible({ timeout: 30000 })
})
test('quiz : toucher la bonne structure sur le modèle', async ({ page }) => {
  await page.goto('/apprendre/quiz?theme=muscles&n=1&types=trouver&graine=5&test=1'); await page.waitForSelector('[data-pret]', { state: 'attached', timeout: 30000 }); await page.waitForTimeout(1500)
  const p = await page.evaluate(async () => { const { m, atlas } = (window as any).ANATOMIA; m.camera.aller({ t: 3.4 }, 0); await new Promise((r) => setTimeout(r, 600)); const cle = document.querySelector('[data-test=question]')!.getAttribute('data-cle')!, nom = document.querySelector('[data-test=titre-question]')!.textContent!; for (let y = 100; y < innerHeight - 20; y += 14) for (let x = 20; x < innerWidth - 440; x += 14) { const t = await m.pointage.pointer(x, y); if (t && nom.toLowerCase().includes('triceps') && /triceps/i.test(atlas.nom(t.sid)) && /droit/.test(atlas.nom(t.sid))) return { x, y, cle } } return { x: 0, y: 0, cle } })
  expect(p.x, p.cle).toBeGreaterThan(0); await page.mouse.click(p.x, p.y); await expect(page.locator('[data-test=correction]')).toHaveAttribute('data-bon', '1')
})
