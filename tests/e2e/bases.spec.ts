/** Les bases : page, recherche, leçon suivie du début à la fin, tissus de chaque pièce et renvois. */
import { BASES, PARTIES } from '../../src/data/bases/liste'
import { basesDe, basesPour } from '../../src/data/bases/liens'
import { chapitre } from '../../src/data/svt/liste'
import { expect, explorer, scene, t, test } from './base'
const pret = (page: import('@playwright/test').Page) => expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 })
test('la page range les leçons par partie, les images se chargent et la recherche trouve un mot savant', async ({ page }) => {
  await page.goto('/bases'); await expect(page.getByRole('heading', { level: 1 })).toHaveText('Les bases'); await expect(t(page, 'partie-bases')).toHaveCount(PARTIES.length); await expect(t(page, 'carte-base')).toHaveCount(BASES.length)
  for (const c of await t(page, 'partie-bases').all()) await c.scrollIntoViewIfNeeded(); await expect.poll(() => t(page, 'carte-base').locator('img').evaluateAll((l) => l.filter((i) => !(i as HTMLImageElement).naturalWidth).length)).toBe(0)
  await t(page, 'recherche-bases').fill('ostéon'); await expect(t(page, 'carte-base').first()).toContainText('L’os au microscope'); await t(page, 'recherche-bases').fill('zzzz'); await expect(page.getByText('Aucune leçon ne correspond')).toBeVisible()
})
test('accès depuis l’accueil, Apprendre et la recherche générale', async ({ page }) => {
  for (const u of ['/', '/apprendre']) { await page.goto(u); await t(page, 'bandeau-bases').click(); await expect(page.getByRole('heading', { level: 1 })).toHaveText('Les bases') }
  await page.goto('/'); await t(page, 'recherche').fill('homéostasie'); await t(page, 'resultat').filter({ hasText: 'Les bases' }).first().click(); await expect(page).toHaveURL(/\/bases\/homeostasie/)
})
test('une leçon : du début à la fin, quiz compris, puis la page propose la suivante', async ({ page }) => {
  test.setTimeout(90_000); await page.goto('/bases'); await t(page, 'suite-bases').click(); await expect(page).toHaveURL(new RegExp(`/bases/${BASES[0].id}`)); await pret(page); await expect(page.getByRole('heading', { level: 1 })).toHaveText(BASES[0].titre)
  await t(page, 'fiche').click(); await expect(t(page, 'fiche-base')).toBeVisible(); await expect(t(page, 'references').locator('li').first()).toBeVisible(); await page.keyboard.press('Escape')
  const n = +(await page.getByRole('navigation', { name: 'Avancer' }).innerText()).match(/\/\s*(\d+)/)![1]; for (let e = 1; e <= n; e++) { await t(page, 'suivant').click(); await expect(page.getByRole('navigation', { name: 'Avancer' })).toContainText(`${e} / ${n}`) }
  await t(page, 'terminer').click(); await page.goto('/bases'); await expect(t(page, 'suite-bases')).toContainText(BASES[1].titre); await expect(page.getByText(`1 sur ${BASES.length} terminées`)).toBeVisible()
})
test('une adresse inconnue ramène à une page utile', async ({ page }) => { await page.goto('/bases/nexiste-pas'); await expect(page.getByRole('link').first()).toBeVisible(); await expect(page.locator('main')).not.toBeEmpty() })
test('la fiche d’une pièce dit de quoi elle est faite et mène à sa leçon', async ({ page }) => {
  for (const [id, premier, lecon] of [['femur-r', 'conjonctif', 'fait-os'], ['stomach', 'musculaire', 'fait-digestif'], ['liver', 'épithélial', 'fait-foie']]) { await explorer(page, `s=${id}`); await expect(t(page, 'composition').locator('li').first()).toContainText(premier); await expect(t(page, 'lien-interieur')).toHaveAttribute('href', `/bases/${lecon}`) }
  await t(page, 'lien-interieur').click(); await expect(page).toHaveURL(/\/bases\/fait-foie/); await pret(page); await expect(page.getByRole('heading', { level: 1 })).toHaveText('Le foie de l’intérieur')
})
test('corps coloré par tissu : légende, couleurs, retour et lien partagé', async ({ page, context, browserName }) => {
  test.skip(browserName === 'webkit', 'lecture du presse-papiers réservée à Chrome dans ce test')
  const teinte = (id: string) => page.evaluate((i) => { const { ctl, atlas } = (window as any).ANATOMIA; return ctl.coul.get(atlas.sidParId.get(i)) ?? null }, id)
  await explorer(page, 'p=tissus'); await expect(t(page, 'legende-tissus').locator('li')).toHaveCount(4); await expect.poll(() => teinte('femur-r')).toBe('#D19A2A'); expect((await scene(page)).masquees.length).toBeGreaterThan(50)
  await t(page, 'fermer-tissus').click(); await expect(t(page, 'legende-tissus')).toHaveCount(0); expect(await teinte('femur-r')).toBeNull(); await t(page, 'annuler').click(); await expect(t(page, 'legende-tissus')).toBeVisible()
  await explorer(page, 's=femur-r'); await t(page, 'couleurs-tissus').click(); await expect(t(page, 'couleurs-tissus')).toHaveAttribute('aria-checked', 'true'); await expect.poll(() => teinte('femur-l')).toBe('#D19A2A')
  await context.grantPermissions(['clipboard-read', 'clipboard-write']); await t(page, 'partager').click(); await t(page, 'lien').click(); const lien = await page.evaluate(() => navigator.clipboard.readText()); await page.goto(`${lien}&test=1`); await expect(t(page, 'legende-tissus')).toBeVisible({ timeout: 25_000 })
})
test('maladie, animation et chapitre renvoient aux bases utiles', async ({ page }) => {
  for (const [u, l] of [['/maladies/goutte', 'b:goutte'], ['/physiologie/nephron', 'f:nephron']]) { await page.goto(`${u}?test=1`); await pret(page); await t(page, 'fiche').click(); await expect(t(page, 'lien-base')).toHaveCount(basesDe(l).length); await expect(t(page, 'lien-base').first()).toContainText(basesDe(l)[0].titre) }
  await page.goto('/svt/c4-digestion/fiche'); await expect(t(page, 'lien-base')).toHaveCount(basesPour(chapitre('c4-digestion')!.liens).length); await t(page, 'lien-base').first().click(); await pret(page); await t(page, 'retour').click(); await expect(page).toHaveURL(/svt\/c4-digestion\/fiche/)
})
