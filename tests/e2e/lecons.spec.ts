/** Toutes les leçons guidées (maladies, corps, SVT, mouvements, bases) se lisent du début à la fin, sans erreur et avec un modèle dessiné. */
import { BASES } from '../../src/data/bases/liste'
import { MALADIES } from '../../src/data/maladies/liste'
import { MOUVEMENTS } from '../../src/data/mouvements'
import { PROCESSUS } from '../../src/data/processus/liste'
import { CHAPITRES } from '../../src/data/svt/liste'
import { expect, t, test } from './base'
type Pg = import('@playwright/test').Page
const SUJETS: [string, string][] = [...MALADIES.map((m): [string, string] => [`/maladies/${m.id}`, m.nom]), ...PROCESSUS.map((p): [string, string] => [`/physiologie/${p.id}`, p.nom]), ...CHAPITRES.map((c): [string, string] => [`/svt/${c.id}`, c.titre]), ...MOUVEMENTS.map((m): [string, string] => [`/mouvements/${m.id}`, m.nom]), ...BASES.map((b): [string, string] => [`/bases/${b.id}`, b.titre])]
const pret = (page: Pg) => expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }), titre = (page: Pg) => page.getByRole('heading', { level: 1 })
/** Part des pixels situés sur un contour, à droite du texte : le fond est lisse, seul un modèle dessiné en produit. */
const contours = (page: Pg) => page.evaluate(() => { const { m } = (window as any).ANATOMIA; m.rendre(); const W = 480, H = 300, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d')!; g.drawImage(m.canvas, 0, 0, W, H); const d = g.getImageData(0, 0, W, H).data; let n = 0; for (let y = 1; y < H; y++) for (let x = W * 0.4 | 0; x < W; x++) { const i = (y * W + x) * 4; if (Math.abs(d[i] - d[i - 4]) + Math.abs(d[i + 1] - d[i - 3]) + Math.abs(d[i] - d[i - W * 4]) > 9) n++ } return n / (W * H * 0.6) })
const aller = (page: Pg, u: string) => page.evaluate((x) => { history.pushState({}, '', x); dispatchEvent(new PopStateEvent('popstate')) }, u)
/** Avance d'une étape et attend qu'elle soit affichée : la page se met à jour juste après l'appui. */
const avancer = async (page: Pg) => { const n = page.getByRole('navigation', { name: 'Avancer' }), av = (await n.textContent())!; await t(page, 'suivant').click(); await expect(n).not.toHaveText(av) }
const N = 24
for (let i = 0; i < N; i++) test(`leçons guidées, de la première à la dernière étape (${i + 1}/${N})`, async ({ page, browserName }) => {
  test.setTimeout(150_000); const pas = browserName === 'webkit' ? 125 : 0 /* Safari refuse plus de 100 changements d'adresse en 10 secondes */, lot = SUJETS.filter((_, k) => k % N === i); await page.goto(`${lot[0][0]}?test=1`)
  for (const [u, nom] of lot) await test.step(nom, async () => {
    if (u !== lot[0][0]) await aller(page, `${u}?test=1`); await expect(titre(page)).toHaveText(nom, { timeout: 25_000 }); await pret(page)
    const n = +(await page.getByRole('navigation', { name: 'Avancer' }).innerText()).match(/\/\s*(\d+)/)![1]; expect(n, nom).toBeGreaterThan(4)
    for (let e = 1; e <= n; e++) { if (pas) await page.waitForTimeout(pas); await t(page, 'suivant').click(); await expect(page.getByRole('navigation', { name: 'Avancer' })).toContainText(`${e} / ${n}`); expect((await t(page, 'etape-nom').innerText()).length, `${nom}, étape ${e}`).toBeGreaterThan(1); if (e === (n >> 1)) await expect.poll(() => contours(page), { message: `${nom}, étape ${e} : dessiné`, timeout: 10_000 }).toBeGreaterThan(0.004) }
    await expect(t(page, 'terminer')).toBeVisible()
  })
})
const NR = 10, FILMES = SUJETS.filter(([u]) => /^\/(maladies|physiologie)\//.test(u))
for (let i = 0; i < NR; i++) test(`leçons guidées, retours en arrière (${i + 1}/${NR})`, async ({ page, browserName }) => {
  test.setTimeout(150_000); const pas = browserName === 'webkit' ? 125 : 40; let ouvert = false, nb = 0
  // ouvrir une leçon au milieu puis remonter : l'animation doit repartir en arrière sans se figer
  for (const de of [2, 6]) for (const [u, nom] of FILMES.filter((_, k) => k % NR === i)) await test.step(`${nom}, depuis l'étape ${de}`, async () => {
    const x = `${u}?test=1&e=${de}`; if (ouvert) await aller(page, x); else { await page.goto(x); ouvert = true } await expect(titre(page)).toHaveText(nom, { timeout: 25_000 }); await pret(page)
    for (let e = de - 1; e >= 1; e--) { await page.waitForTimeout(pas); await page.keyboard.press('ArrowLeft'); await expect(page.getByRole('navigation', { name: 'Avancer' })).toContainText(`${e} / `); await pret(page) } nb++
  })
  expect(nb).toBeGreaterThan(40)
})
test('une leçon : gros titre, animation qui avance, question, fiche, vidéo et suite', async ({ page }) => {
  await page.goto('/maladies/arthrose?test=1'); await pret(page); await expect(t(page, 'suivant')).toHaveText('Commencer'); await expect(page.locator('[data-panneau]')).toHaveCount(0); await t(page, 'suivant').click(); await expect(t(page, 'suivant')).toHaveText('Continuer')
  expect(await t(page, 'etape-nom').evaluate((e) => parseFloat(getComputedStyle(e).fontSize))).toBeGreaterThan(40); while (!(await t(page, 'choix').count())) await avancer(page)
  await page.locator('[data-test=choix]:not([data-juste])').first().click(); await expect(t(page, 'correction')).toContainText('Pas tout à fait'); await expect(page.getByLabel('Bonne réponse')).toBeVisible(); while (await t(page, 'suivant').count()) await avancer(page); await expect(t(page, 'score')).toBeVisible()
  await t(page, 'fiche').click(); await expect(page.getByRole('dialog')).toBeVisible(); await page.keyboard.press('Escape'); await t(page, 'video').click(); await expect(page).toHaveURL(/video=1/); await pret(page); await t(page, 'etapes').first().click(); await expect(page).not.toHaveURL(/video=1/); await pret(page)
  await t(page, 'plan').click(); await t(page, 'plan-liste').getByRole('button').last().click(); await t(page, 'suite').click(); await expect(page).toHaveURL(/\/maladies\/(?!arthrose)/); await pret(page); await expect(t(page, 'suivant')).toHaveText('Commencer')
})
test('un mouvement : le corps avance d’une étape à l’autre et mène au lecteur complet', async ({ page }) => {
  await page.goto('/mouvements/squat?test=1'); await pret(page); const g = () => page.evaluate(async () => Math.round((await (window as any).ANATOMIA.rig()).sq.P['genou.d'] ?? 0)); await t(page, 'suivant').click(); const P: number[] = []
  while (await t(page, 'suivant').count()) { await avancer(page); await page.waitForTimeout(450); P.push(await g()) } expect(Math.max(...P) - Math.min(...P), P.join(' ')).toBeGreaterThan(30)
  await t(page, 'outil').click(); await expect(page).toHaveURL(/outil=1/); await pret(page); await expect(t(page, 'transport')).toBeVisible(); await expect(t(page, 'muscle')).toHaveCount(0); await t(page, 'etapes').click(); await expect(page).toHaveURL(/\/mouvements\/squat$/); await pret(page); await expect(t(page, 'suivant')).toBeVisible()
})
test('urgence : le bon numéro s’affiche avant tout', async ({ page }) => { await page.goto('/maladies/infarctus?test=1'); await pret(page); await expect(t(page, 'alerte').first()).toContainText('15') })
test('une image dessinée avant l’arrivée des nouveaux noms ne provoque pas d’erreur', async ({ page }) => {
  await page.goto('/bases/quatre-tissus?test=1'); await pret(page); await t(page, 'suivant').click(); const noms = t(page, 'reperes').locator('> div'); await expect(noms.first()).toBeAttached()
  // le cas réel dure une image : on le rejoue avec des noms d'une autre étape, écrits autrement
  const place = await page.evaluate(() => { const { m } = (window as any).ANATOMIA, r = document.querySelector<HTMLElement>('[data-test="reperes"]')!, n = r.children[0] as HTMLElement; r.dataset.cle = 'autre étape'; n.innerHTML = '<span>Ancien nom</span>'; n.style.transform = 'none'; m.rendre(); return n.style.transform }); expect(place, 'un nom périmé n’est pas déplacé').toBe('none')
})
