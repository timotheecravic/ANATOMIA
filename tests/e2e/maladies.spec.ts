import { familleDe, MALADIES } from '../../src/data/maladies/liste'
import { expect, t, test } from './base'
type Pg = import('@playwright/test').Page
const P = (page: Pg) => page.evaluate(() => { const x = (window as any).PROCESSUS; return { u: x.u, lecture: x.lecture, phase: x.phase } }), pret = (page: Pg) => expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 })
/** Part des pixels situés sur un contour : prouve qu'un modèle est dessiné, même pâle. */
const contours = (page: Pg) => page.evaluate(() => { const { m } = (window as any).ANATOMIA; m.rendre(); const W = 480, H = 300, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d')!; g.drawImage(m.canvas, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data; let n = 0; for (let y = 1; y < H; y++) for (let x = 1; x < W; x++) { const i = (y * W + x) * 4; if (Math.abs(d[i] - d[i - 4]) + Math.abs(d[i + 1] - d[i - 3]) + Math.abs(d[i] - d[i - W * 4]) > 9) n++ } return n / (W * H) })
test('bibliothèque : cartes, type, familles et recherche', async ({ page }) => {
  await page.goto('/maladies'); await expect(t(page, 'carte-maladie')).toHaveCount(MALADIES.length); await t(page, 'fam-coeur').click(); await expect(t(page, 'carte-maladie')).toHaveCount(MALADIES.filter((m) => m.fam === 'coeur').length); await expect(page.getByRole('heading', { name: familleDe('coeur') })).toBeVisible(); await t(page, 'fam-coeur').click()
  await page.getByText('Blessures', { exact: true }).click(); await expect(t(page, 'nombre-maladies')).toHaveText(`${MALADIES.filter((m) => m.genre === 'b').length} sujets`); await page.goto('/maladies'); await t(page, 'recherche-maladie').fill('croisé'); await expect(t(page, 'carte-maladie').first()).toContainText(/croisé/i); await t(page, 'recherche-maladie').fill('zzzz'); await expect(page.getByText(/Aucun sujet/)).toBeVisible()
})
const N = 8, lots = Array.from({ length: N }, (_, i) => MALADIES.filter((_, k) => k % N === i))
for (const [i, lot] of lots.entries()) test(`chaque sujet s’ouvre, déroule ses étapes dans toutes ses vues (${i + 1}/${N})`, async ({ page }) => {
  test.setTimeout(120_000)
  for (const x of lot) await test.step(x.nom, async () => {
    await page.goto(`/maladies/${x.id}?test=1`); await pret(page); const n = await t(page, 'etape').count(); expect(n, x.nom).toBeGreaterThan(2)
    const vues = await page.evaluate(() => ((window as any).PROCESSUS.p.vues ?? []).map((v: any) => v.nom) as string[]); for (const v of vues.length ? [...vues.slice(1), vues[0]] : ['']) { if (v) await page.getByRole('radiogroup', { name: 'Vue' }).or(page.getByLabel('Vue', { exact: true })).first().getByText(v, { exact: true }).click(); for (let e = 0; e < n; e++) { await t(page, 'etape').nth(e).click(); expect((await P(page)).phase, x.nom).toBe(e) } await t(page, 'etape').first().click(); await expect.poll(() => contours(page), { message: `${x.nom} ${v} est dessiné`, timeout: 8000 }).toBeGreaterThan(0.006) }
  })
})
test('arthrose : comparaison avec le corps sain, fiche, présentation', async ({ page }) => {
  await page.goto('/maladies/arthrose?test=1'); await pret(page); await t(page, 'comparer-sain').click(); await expect(page.getByText('Sain', { exact: true })).toBeVisible(); await expect(page.getByText('Atteint', { exact: true })).toBeVisible(); await t(page, 'comparer-sain').click(); await expect(page.getByText('Atteint', { exact: true })).toHaveCount(0)
  await page.getByText('Fiche', { exact: true }).click(); const d = t(page, 'dossier'); for (const s of ['Ce qui se passe', 'Signes fréquents', 'Causes et facteurs de risque', 'Prise en charge', 'Quand demander un avis']) await expect(d.getByRole('heading', { name: s })).toBeVisible(); await t(page, 'pro').getByText('Pour les professionnels et les étudiants').click(); await expect(t(page, 'pro').locator('dd').first()).toBeVisible()
  await t(page, 'presenter').click(); const v = t(page, 'presentation'); await expect(v).toBeVisible(); const u = (await P(page)).phase; await t(page, 'pres-apres').click(); await expect.poll(async () => (await P(page)).phase).toBe(u + 1); await page.keyboard.press('Escape'); await expect(v).toHaveCount(0)
})
test('urgence visible en premier, liens vers la SVT', async ({ page }) => {
  await page.goto('/maladies/infarctus?test=1'); await pret(page); await page.getByText('Fiche', { exact: true }).click(); await expect(page.getByRole('note').first()).toContainText('15'); await t(page, 'lien-chapitre').first().click(); await expect(page).toHaveURL(/\/svt\//)
})
test('la fiche d’une structure et la recherche mènent aux maladies', async ({ page }) => {
  await page.goto('/'); await t(page, 'recherche').fill('entorse'); await expect(t(page, 'resultat').first()).toContainText(/entorse/i); await t(page, 'recherche').press('Enter'); await expect(page).toHaveURL(/maladies\/entorse-cheville/); await pret(page)
  await page.goto('/explorer?s=anterior-cruciate-ligament-r&test=1'); await expect(page.locator('[data-pret="1"]')).toBeVisible({ timeout: 25_000 }); await page.getByRole('tab', { name: 'En action' }).click(); await t(page, 'lien-maladie').first().click(); await expect(page).toHaveURL(/maladies\/ligament-croise/)
})
