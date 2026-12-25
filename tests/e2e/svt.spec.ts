import { CHAPITRES, NIVEAUX } from '../../src/data/svt/liste'
import { expect, t, test } from './base'
test('niveaux, thèmes et recherche', async ({ page }) => {
  await page.goto('/svt'); for (const n of NIVEAUX) { await t(page, `niveau-${n.id}`).click(); await expect(t(page, 'carte-chapitre')).toHaveCount(CHAPITRES.filter((c) => c.niveau === n.id).length); await expect(t(page, `niveau-${n.id}`)).toHaveAttribute('aria-selected', 'true') } await expect(page).toHaveURL(/n=tle/)
  await t(page, 'recherche-svt').fill('immunité'); await expect(t(page, 'carte-chapitre').first()).toContainText(/immunité|défendre/i); await t(page, 'recherche-svt').fill('zzzz'); await expect(page.getByText('Aucun chapitre ne correspond')).toBeVisible()
})
test('un chapitre : animations, vocabulaire à deviner, quiz corrigé, progression', async ({ page }) => {
  await page.goto('/svt/c4-digestion/fiche'); await expect(page.getByRole('heading', { level: 1 })).toHaveText('Digérer les aliments'); await expect(t(page, 'lien-svt')).toHaveCount(CHAPITRES.find((c) => c.id === 'c4-digestion')!.liens.length); await expect(t(page, 'essentiel-svt').locator('li').first()).toBeVisible()
  await t(page, 'masquer-definitions').click(); const v = page.getByRole('button', { name: 'Voir la définition' }), n = await v.count(); expect(n).toBeGreaterThan(4); await v.first().click(); await expect(v).toHaveCount(n - 1); await t(page, 'masquer-definitions').click(); await expect(v).toHaveCount(0)
  const q = t(page, 'quiz-svt').locator('li'); await expect(q).toHaveCount(6); await q.first().locator('button:not([data-juste])').first().click(); await expect(q.first().getByLabel('Bonne réponse')).toBeVisible(); await expect(q.first().getByLabel('Votre réponse, incorrecte')).toBeVisible(); for (let i = 1; i < 6; i++) await q.nth(i).locator('[data-juste]').click(); await expect(t(page, 'score-svt')).toContainText('5 sur 6')
  await t(page, 'recommencer-svt').click(); await expect(t(page, 'score-svt')).toHaveCount(0); for (let i = 0; i < 6; i++) await q.nth(i).locator('[data-juste]').click(); await expect(t(page, 'score-svt')).toContainText('6 sur 6'); await page.getByRole('link', { name: 'SVT, Collège' }).click(); await expect(page.getByLabel('Chapitre terminé')).toHaveCount(1); await expect(t(page, 'niveau-c4')).toContainText('1/12')
})
test('une animation ouverte depuis un chapitre y revient', async ({ page }) => {
  await page.goto('/svt/t-contraction/fiche'); await t(page, 'lien-svt').first().click(); await expect(page).toHaveURL(/physiologie\/contraction/); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); await t(page, 'fiche').click(); await expect(t(page, 'lien-chapitre').first()).toBeVisible(); await page.keyboard.press('Escape'); await t(page, 'retour').click(); await expect(page).toHaveURL(/svt\/t-contraction\/fiche/)
  await t(page, 'chapitre-suivant').click(); await expect(page.getByRole('heading', { level: 1 })).toHaveText('L’origine de l’ATP')
})
test('chaque chapitre affiche son texte et ses images', async ({ page }) => {
  test.setTimeout(120_000); for (const c of CHAPITRES) await test.step(c.id, async () => { await page.goto(`/svt/${c.id}/fiche`); await expect(page.getByRole('heading', { level: 1 })).toHaveText(c.titre); await expect(t(page, 'quiz-svt').locator('li')).toHaveCount(6); await expect.poll(() => t(page, 'lien-svt').locator('img').evaluateAll((l) => l.every((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0))).toBe(true) })
})
test('accès depuis l’accueil, Apprendre et la recherche', async ({ page }) => {
  await page.goto('/'); await t(page, 'carte-svt').click(); await expect(page.getByRole('heading', { level: 1 })).toHaveText('SVT'); await page.goto('/apprendre'); await t(page, 'carte-svt').click(); await expect(page.getByRole('heading', { level: 1 })).toHaveText('SVT'); await page.goto('/'); await t(page, 'recherche').fill('réplication ADN'); await expect(t(page, 'resultat').filter({ hasText: 'SVT · Première' }).first()).toBeVisible(); await page.goto('/svt/inconnu/fiche'); await expect(page.getByText('Ce chapitre n’existe pas')).toBeVisible()
})
