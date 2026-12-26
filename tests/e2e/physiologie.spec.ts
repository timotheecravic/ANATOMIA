import { niveauFilm, PROCESSUS } from '../../src/data/processus/liste'
import { expect, t, test } from './base'
const P = (page: import('@playwright/test').Page) => page.evaluate(() => { const x = (window as any).PROCESSUS; return { u: x.u, lecture: x.lecture, phase: x.phase, id: x.p.id } })
/** Part des pixels situés sur un contour : le fond est un dégradé lisse, seul un modèle dessiné en produit, même très pâle. */
const contours = (page: import('@playwright/test').Page) => page.evaluate(() => { const { m } = (window as any).ANATOMIA; m.rendre(); const W = 480, H = 300, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d')!; g.drawImage(m.canvas, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data; let n = 0; for (let y = 0; y < H; y++) for (let x = 2; x < W; x++) { const i = (y * W + x) * 4; if (Math.abs(d[i + 1] - d[i - 7]) > 4) n++ } return n / (W * H) })
test('bibliothèque : cartes, filtres et recherche', async ({ page }) => {
  await page.goto('/physiologie'); await expect(t(page, 'carte-processus')).toHaveCount(PROCESSUS.length); await t(page, 'cat-digestion').click(); await expect(t(page, 'carte-processus')).toHaveCount(PROCESSUS.filter((p) => p.cat === 'digestion').length); await t(page, 'cat-digestion').click()
  await page.getByRole('radio', { name: 'Collège' }).or(page.getByRole('button', { name: 'Collège', exact: true })).first().click(); await expect(t(page, 'carte-processus')).toHaveCount(PROCESSUS.filter((p) => niveauFilm(p.id) === 'college').length); await page.goto('/physiologie')
  await t(page, 'recherche-processus').fill('cardiaque'); await expect(t(page, 'carte-processus').first()).toContainText('Battement du cœur'); await t(page, 'recherche-processus').fill('zzzz'); await expect(page.getByText(/aucun/i).first()).toBeVisible()
})
const lots = [0, 1, 2, 3, 4, 5].map((i) => PROCESSUS.filter((_, k) => k % 6 === i))
for (const [i, lot] of lots.entries()) test(`chaque processus s’ouvre, déroule ses étapes et accepte ses réglages (${i + 1}/6)`, async ({ page }) => {
  test.setTimeout(90_000)
  for (const p of lot) await test.step(p.nom, async () => {
    await page.goto(`/physiologie/${p.id}?video=1&test=1`); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); await expect(t(page, 'titre-processus')).toHaveText(p.nom); expect((await P(page)).id).toBe(p.id)
    await expect.poll(async () => (await P(page)).u).toBeGreaterThan(0.002); const n = await t(page, 'phase').count(); expect(n).toBeGreaterThan(1)
    for (let e = 0; e < n; e++) { await t(page, 'phase').nth(e).click(); const x = await P(page); expect(x.phase).toBe(e); expect(x.lecture).toBe(false) }
    await page.waitForTimeout(150); await expect.poll(() => contours(page), { message: `${p.nom} est dessiné`, timeout: 5000 }).toBeGreaterThan(0.02) // la caméra peut encore bouger
    if (await t(page, 'affichage').count()) { await t(page, 'affichage').click(); const I = page.getByRole('switch'); for (let k = 0; k < (await I.count()); k++) { await I.nth(k).click(); await I.nth(k).click() } }
    await t(page, 'lecture').click(); expect((await P(page)).lecture).toBe(true)
  })
})
test('cœur : volumes et valves suivent le cycle', async ({ page }) => {
  await page.goto('/physiologie/coeur?video=1&test=1'); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); const lire = (u: number) => page.evaluate((u) => { const x = (window as any).PROCESSUS; x.pause(); x.aller(u); return Object.fromEntries(x.film.mesures(u)) as Record<string, string> }, u)
  const vol = (s: string) => +/\d+/.exec(s)![0]; const V = []; for (let k = 0; k <= 20; k++) V.push(await lire(k / 20)); const v = V.map((x) => vol(x['Volume du ventricule gauche'])); expect(Math.max(...v)).toBeGreaterThan(110); expect(Math.min(...v)).toBeLessThan(60)
  for (const x of V) expect(x['Valves mitrale et tricuspide'] === 'ouvertes' && x['Valves aortique et pulmonaire'] === 'ouvertes', 'jamais ouvertes ensemble').toBe(false)
})
test('mouvement combiné : mécanismes activables, même temps, corps remis au repos', async ({ page }) => {
  await page.goto('/mouvements/course?outil=1&test=1'); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); await t(page, 'affichage').click(); for (const m of ['circulation', 'coeur', 'respiration', 'nerveux']) { await t(page, `avec-${m}`).click(); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 20_000 }) }
  await expect(page).toHaveURL(/avec=circulation(,|%2C)coeur(,|%2C)respiration(,|%2C)nerveux/); await expect(page.getByLabel('Mécanismes affichés').getByRole('button')).toHaveCount(4); const K = () => page.evaluate(() => { const v = (window as any).ANATOMIA.ctl.vie; return JSON.stringify([v.etat ?? null, (window as any).JOUEUR.ajout]) })
  await expect.poll(K).toContain('respiration'); const a = await K(); await page.waitForTimeout(200); expect(await K()).not.toBe(a); await t(page, 'lecture').click(); const b = await K(); await page.waitForTimeout(200); expect(await K()).toBe(b)
  await t(page, 'avec-respiration').click(); await expect.poll(() => page.evaluate(() => (window as any).JOUEUR.ajout)).toBeNull(); await t(page, 'retour').click(); await page.goto('/explorer?test=1'); await expect(page.locator('[data-pret="1"]')).toBeVisible({ timeout: 25_000 }); expect(await page.evaluate(() => (window as any).ANATOMIA.ctl.rig)).toBeNull()
})
test('recherche et fiche mènent aux processus', async ({ page }) => {
  await page.goto('/'); await t(page, 'recherche').fill('battement'); await expect(t(page, 'resultat').first()).toContainText('Battement du cœur'); await t(page, 'recherche').press('Enter'); await expect(page).toHaveURL(/physiologie\/coeur/); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 })
  await page.goto('/explorer?s=liver&test=1'); await expect(page.locator('[data-pret="1"]')).toBeVisible({ timeout: 25_000 }); await page.getByRole('button', { name: 'En action' }).click(); await t(page, 'lien-processus').first().click(); await expect(page).toHaveURL(/physiologie\/bile/)
})
