import { liens, PROGRAMMES } from '../../src/data/apprendre/parcours'
import { VISITES } from '../../src/data/apprendre/visites'
import { expect, test } from './base'
test('visite guidée : du début à la fin', async ({ page }) => {
  await page.goto('/apprendre/visite/oeil?test=1'); await page.waitForSelector('[data-pret]', { state: 'attached', timeout: 30000 })
  for (let i = 0; i < 7; i++) { await page.getByTestId('suivant').or(page.locator('[data-test=suivant]')).first().click() }
  await expect(page.locator('[data-test=etape-nom]')).toContainText('Muscles de l’œil'); await page.locator('[data-test=suivant]').click(); await expect(page.locator('[data-test=etape-nom]')).toContainText('Voir'); await page.locator('[data-test=suivant]').click(); await expect(page.locator('[data-test=etape-chaine] li')).toHaveCount(4); await page.waitForTimeout(500); await page.locator('[data-test=terminer]').click()
  await expect(page).toHaveURL(/\/apprendre$/); await expect(page.getByLabel('Terminé')).toHaveCount(1)
})
test('cours construit : la main s’assemble, se ferme, puis se vérifie', async ({ page }) => {
  await page.goto('/apprendre/visite/main?e=3&test=1'); await page.waitForSelector('[data-pret]', { state: 'attached', timeout: 30000 }); const nom = page.locator('[data-test=etape-nom]'); await expect(nom).toContainText('Lunatum')
  // seules les pièces déjà posées existent : radius, ulna, scaphoïde, lunatum
  const os = () => page.evaluate(() => { const { ctl, atlas } = (window as any).ANATOMIA; return ctl.scene.isole.map((s: number) => atlas.idDe(s)).sort() }); await expect.poll(os).toEqual(['lunate-bone-r', 'radius-r', 'scaphoid-bone-r', 'ulna-r'])
  // les pièces ont rejoint leur place, la flèche du titre touche l'os
  await expect.poll(() => page.evaluate(() => Object.keys((window as any).ANATOMIA.ctl.scene.places).length), { timeout: 8000 }).toBe(0)
  if ((page.viewportSize()?.width ?? 0) > 900) { await expect(page.locator('.fl-titre')).toHaveAttribute('d', /^M/); await page.locator('[data-test=plan]').click(); await page.getByRole('button', { name: /La main se ferme/ }).last().click() } else await page.goto('/apprendre/visite/main?e=15&test=1')
  await expect(nom).toContainText('La main se ferme'); await page.waitForTimeout(1500)
  await page.goto('/apprendre/visite/main?e=23&test=1'); await page.waitForSelector('[data-pret]', { state: 'attached', timeout: 30000 }); await page.locator('[data-test=quiz-cours]').click(); await expect(page).toHaveURL(/cours=main/); await expect(page.locator('[data-test=question]')).toBeVisible({ timeout: 30000 })
})
test('page Apprendre : parcours, recherche et groupes de cours', async ({ page }) => {
  await page.goto('/apprendre'); await expect(page.locator('[data-test=carte-parcours]')).toHaveCount(PROGRAMMES.length); await expect(page.locator('[data-test=carte-visite]')).toHaveCount(VISITES.length)
  await page.locator('[data-test=recherche-cours]').fill('œil'); await expect(page.locator('[data-test=carte-visite]').first()).toContainText(/œil/i); await page.locator('[data-test=recherche-cours]').fill('')
  await page.locator('[data-test=groupe-muscles]').click(); await expect(page.locator('[data-test=carte-visite]')).toHaveCount(VISITES.filter((v) => v.groupe === 'muscles').length); await expect(page).toHaveURL(/c=muscles/)
})
test('parcours : ouvrir un cours, le finir, revenir et continuer', async ({ page }) => {
  await page.goto('/apprendre'); await page.locator('[data-test=carte-parcours]').filter({ hasText: PROGRAMMES[0].nom }).click(); await expect(page).toHaveURL(/\/apprendre\/parcours\/college$/)
  const tous = liens(PROGRAMMES[0]); await expect(page.locator('[data-test=element-parcours]')).toHaveCount(tous.length); await expect(page.locator('[data-test=progression]')).toHaveText(`0 sur ${tous.length}`)
  const premier = tous.find((l) => l.startsWith('v:'))!, v = VISITES.find((x) => `v:${x.id}` === premier)!; await page.locator('[data-test=element-parcours]').filter({ hasText: v.nom }).first().click(); await page.waitForSelector('[data-pret]', { state: 'attached', timeout: 30000 })
  for (let i = 0; i < v.etapes.length; i++) await page.locator('[data-test=suivant]').click(); await page.waitForTimeout(500); await page.locator('[data-test=terminer]').click()
  await expect(page).toHaveURL(/\/apprendre\/parcours\/college$/); await expect(page.locator('[data-test=progression]')).toHaveText(`1 sur ${tous.length}`); await expect(page.locator('[data-test=continuer]')).toContainText('Continuer')
})
test('niveau du cours : le texte s’enrichit et le choix est gardé', async ({ page }) => {
  await page.goto('/apprendre/visite/genou?e=2&test=1'); await page.waitForSelector('[data-pret]', { state: 'attached', timeout: 30000 }); if ((page.viewportSize()?.width ?? 0) < 900) return
  await expect(page.locator('[data-test=etape-plus]')).toHaveCount(0); await page.getByText('Lycée', { exact: true }).click(); await expect(page.locator('[data-test=etape-plus]')).toContainText('ménisque médial')
  await page.goto('/apprendre/visite/quadriceps?e=5&test=1'); await page.waitForSelector('[data-pret]', { state: 'attached', timeout: 30000 }); await page.getByText('Supérieur', { exact: true }).click(); await expect(page.locator('[data-test=faits]')).toContainText('Origine')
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
test('reconstruction : glisser une pièce, placer les autres', async ({ page }) => {
  await page.goto('/apprendre/reassemblage?g=coeur&test=1'); await page.waitForSelector('[data-pret]', { state: 'attached', timeout: 30000 }); await page.waitForTimeout(900); const R = page.locator('[data-test=reassemblage]'); await expect(R).toHaveAttribute('data-reste', '6')
  await page.locator('[data-test=piece]').first().click(); await page.waitForTimeout(200)
  const p = await page.evaluate(async () => { const { m, ctl, atlas } = (window as any).ANATOMIA, s = ctl.scene.selection[0], c = atlas.structures[s].ctr, d = ctl.scene.places[s].p, a = m.camera.projeterPoint(c.map((v: number, i: number) => v + d[i])), b = m.camera.projeterPoint(c); return { s, a, b } })
  await page.mouse.move(p.a[0], p.a[1]); await page.mouse.down(); await page.waitForTimeout(150); await page.mouse.move((p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2, { steps: 6 }); await page.mouse.move(p.b[0] + 6, p.b[1] - 5, { steps: 6 }); await page.mouse.up()
  await expect(R).toHaveAttribute('data-reste', '5'); await page.waitForTimeout(100)
  for (let i = 5; i > 0; i--) { await page.locator('[data-test=piece]').first().click(); await page.locator('[data-test=placer]').click(); await expect(R).toHaveAttribute('data-reste', String(i - 1)) }
  await expect(page.locator('[data-test=reussi]')).toContainText('1 pièce placée par vous, 5 avec l’aide'); expect(await page.evaluate(() => Object.keys((window as any).ANATOMIA.ctl.scene.places).length)).toBe(0)
  await page.goto('/apprendre'); await expect(page.getByLabel('Terminé', { exact: true })).toHaveCount(1)
})
test('associer : au clavier, avec une erreur', async ({ page }) => {
  await page.goto('/apprendre/associer?theme=muscles&graine=3'); const N = page.locator('[data-test=nom]'), F = page.locator('[data-test=fait]'); await expect(N).toHaveCount(5); const ids = await N.evaluateAll((l) => l.map((x) => (x as HTMLElement).dataset.id!))
  await N.nth(0).focus(); await page.keyboard.press('Enter'); await F.and(page.locator(`[data-id="${ids[1]}"]`)).focus(); await page.keyboard.press('Enter'); await expect(page.getByText('ne vont pas ensemble')).toBeVisible()
  for (const id of ids) { await N.and(page.locator(`[data-id="${id}"]`)).focus(); await page.keyboard.press('Enter'); await F.and(page.locator(`[data-id="${id}"]`)).focus(); await page.keyboard.press('Enter') }
  await expect(page.locator('[data-test=fini]')).toContainText('4 sur 5 du premier coup')
})
