import { calme, expect, explorer, pointDe, rempli, scene, stats, t, test } from './base'
test.beforeEach(({ page }) => page.setDefaultTimeout(12_000))
test('couches, opacité et profondeur', async ({ page }) => {
  await explorer(page, 'p=muscles'); const av = (await stats(page)).triangles
  await t(page, 'couche-muscles').click(); expect((await scene(page)).couches.muscles.v).toBe(false); await expect.poll(async () => (await stats(page)).triangles).toBeLessThan(av); await t(page, 'couche-muscles').click()
  await t(page, 'transparence').click(); await page.getByLabel('Muscles', { exact: true }).last().fill('0.4'); expect((await scene(page)).couches.muscles.o).toBeCloseTo(0.4, 2)
  await t(page, 'profondeur').fill('0.7'); await expect.poll(() => page.evaluate(() => { const { ctl, atlas } = (window as any).ANATOMIA; return ctl.visuel.dehors[atlas.sidParId.get('gluteus-maximus-muscle-r')] })).toBeLessThan(0.05)
})
test('isolation d’une articulation et retour', async ({ page }) => {
  await explorer(page, 'g=genou&c=r'); const v = await page.evaluate(() => (window as any).ANATOMIA.ctl.visibles().length); expect(v).toBeGreaterThan(5); expect(v).toBeLessThan(80); expect(await rempli(page)).toBeGreaterThan(0.03)
})
test('vue éclatée : intensité puis retour exact', async ({ page }) => {
  await explorer(page, 'g=genou&c=r'); await calme(page); const pos = () => page.evaluate(() => { const { ctl, atlas } = (window as any).ANATOMIA; return ctl.visibles().map((s: number) => ctl.versCourant(s, atlas.structures[s].ctr)) }), a = await pos()
  await t(page, 'eclate').click(); await t(page, 'eclate-curseur').fill('0.8'); await calme(page); const b = await pos(); const ecart = Math.max(...a.map((p: number[], i: number) => Math.hypot(...p.map((x, k) => x - b[i][k])))); expect(ecart).toBeGreaterThan(0.01)
  await t(page, 'reassembler').click(); await page.waitForTimeout(300); await calme(page); const c = await pos(); expect(Math.max(...a.map((p: number[], i: number) => Math.hypot(...p.map((x, k) => x - c[i][k]))))).toBeLessThan(1e-9)
})
test('coupe et étiquettes', async ({ page }) => {
  await explorer(page, 'p=muscles'); await t(page, 'coupe').click(); expect((await scene(page)).coupe.mode).toBe('transversal'); await t(page, 'coupe-sagittal').click(); await t(page, 'coupe-position').fill('0.5'); expect(await page.evaluate(() => (window as any).ANATOMIA.m.u.uNbPlan.value)).toBe(1); await t(page, 'coupe-double').click(); await expect.poll(() => page.evaluate(() => (window as any).ANATOMIA.m.u.uNbPlan.value)).toBe(2); await t(page, 'coupe-fin').click(); expect((await scene(page)).coupe.mode).toBe('aucune')
  await t(page, 'etiquettes').click(); await t(page, 'etq-principales').click(); await expect.poll(() => page.locator('.etq:visible').count()).toBeGreaterThan(5)
})
test('mesures de distance et d’angle', async ({ page }) => {
  await explorer(page, 'p=squelette'); await calme(page); await t(page, 'mesure').click(); const a = await pointDe(page, 'femur-r'), b = await pointDe(page, 'tibia-r'), c = await pointDe(page, 'femur-l')
  await page.mouse.click(a.x, a.y); await expect(t(page, 'mesure-aide')).toContainText('Point 1 posé'); await page.mouse.click(b.x, b.y); const m = page.locator('span[data-test=mesure]'); await expect(m).toHaveCount(1); await expect(m.first()).toContainText('cm')
  const cm = parseFloat((await m.first().innerText()).replace(',', '.')), vrai = await page.evaluate(() => { const l = JSON.parse(localStorage.getItem('anatomia.local.v1')!).mesures[0].pts.map((p: any) => p.p); return Math.hypot(l[0][0] - l[1][0], l[0][1] - l[1][1], l[0][2] - l[1][2]) * 100 }); expect(cm).toBeCloseTo(vrai, 0); expect(cm).toBeGreaterThan(20); expect(cm).toBeLessThan(80)
  await page.getByRole('button', { name: 'Angle', exact: true }).or(page.getByRole('radio', { name: 'Angle', exact: true })).first().click(); for (const p of [a, b, c]) await page.mouse.click(p.x, p.y); await expect(m).toHaveCount(2); await expect(m.nth(1)).toContainText('°')
  await page.reload(); await expect(m).toHaveCount(2, { timeout: 25_000 }); await m.first().getByRole('button').click(); await expect(m).toHaveCount(1)
})
test('annotations : épingle, flèche, dessin, persistance', async ({ page }) => {
  await explorer(page, 'p=squelette'); await calme(page); await t(page, 'annotation').click(); const a = await pointDe(page, 'femur-r'), b = await pointDe(page, 'tibia-r'); await page.mouse.click(a.x, a.y); await t(page, 'note-texte').fill('Fémur à revoir'); await t(page, 'note-texte').press('Enter'); await expect(t(page, 'note')).toContainText('Fémur à revoir')
  await t(page, 'note-fleche').click(); await page.mouse.click(a.x, a.y + 30); await page.mouse.click(b.x, b.y); await t(page, 'note-dessin').click(); const s = await pointDe(page, 'femur-l'); await page.mouse.move(s.x, s.y - 40); await page.mouse.down(); await page.mouse.move(s.x + 4, s.y, { steps: 6 }); await page.mouse.move(s.x + 6, s.y + 30, { steps: 6 }); await page.mouse.up()
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('anatomia.local.v1')!).annotations.map((x: any) => x.type).join())).toBe('epingle,fleche,dessin'); await page.reload(); await expect(t(page, 'note').first()).toContainText('Fémur à revoir', { timeout: 25_000 })
})
test('export et import de scène, lien, images', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']); await explorer(page, 's=femur-r'); await calme(page); await page.keyboard.press('t'); const av = await scene(page); await t(page, 'partager').click()
  const [f] = await Promise.all([page.waitForEvent('download'), t(page, 'export-scene').click()]), chemin = await f.path(); const [img] = await Promise.all([page.waitForEvent('download'), t(page, 'png').click()]); expect(img.suggestedFilename()).toMatch(/femur.*\.png$/)
  if (!(await t(page, 'png-hd').isVisible())) await t(page, 'partager').click(); const [hd] = await Promise.all([page.waitForEvent('download'), t(page, 'png-hd').click()]), fs = await import('node:fs'), larg = (p: string) => fs.readFileSync(p).readUInt32BE(16); expect(larg(await hd.path())).toBeGreaterThan(larg(await img.path()) * 1.9)
  if (!(await t(page, 'lien').isVisible())) await t(page, 'partager').click(); await t(page, 'lien').click(); const lien = await page.evaluate(() => navigator.clipboard.readText()); expect(lien).toContain('?scene='); await page.goto(lien + '&test=1'); await expect(page.locator('[data-pret="1"]')).toBeVisible({ timeout: 25_000 }); await expect.poll(async () => (await scene(page)).selection).toEqual(av.selection); expect((await scene(page)).opacites).toEqual(av.opacites)
  await explorer(page, 'p=muscles'); await t(page, 'partager').click(); await t(page, 'import-scene').setInputFiles(chemin); await expect.poll(async () => (await scene(page)).selection).toEqual(av.selection)
})
test('fichier de scène invalide refusé proprement', async ({ page }) => {
  await explorer(page, 'p=muscles'); await t(page, 'partager').click(); await t(page, 'import-scene').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"app":"autre"}') }); await expect(page.getByText('n’est pas une scène Anatomia')).toBeVisible()
})
test('fiche en PDF : page imprimable complète', async ({ page }) => {
  await page.addInitScript(() => { (window as any).__impr = 0; HTMLIFrameElement.prototype.toString; const o = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'contentWindow')!; Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', { get() { const w = o.get!.call(this); if (w) w.print = () => { (window as any).__impr++; (window as any).__texte = w.document.body.innerText }; return w } }) })
  await explorer(page, 's=rectus-femoris-muscle-r'); await page.getByRole('button', { name: /PDF/ }).click(); await expect.poll(() => page.evaluate(() => (window as any).__impr)).toBe(1); const tx = await page.evaluate(() => (window as any).__texte); expect(tx).toMatch(/droit fémoral/i); expect(tx).toMatch(/Origine/i)
})
test('favori, vue enregistrée et reprise après rechargement', async ({ page }) => {
  await explorer(page, 's=patella-r'); await t(page, 'favori').click(); await t(page, 'enregistrer-vue').click(); await t(page, 'nom-vue').fill('Ma rotule'); await t(page, 'nom-vue').press('Enter'); await expect(t(page, 'vue-enregistree')).toContainText('Ma rotule')
  await page.waitForTimeout(1000); await page.reload(); await expect(page.locator('[data-pret="1"]')).toBeVisible({ timeout: 25_000 }); await page.goto('/favoris'); await expect(page.getByText('Patella', { exact: false }).first()).toBeVisible(); await t(page, 'vue-enregistree').click(); await expect(t(page, 'fiche-titre')).toContainText(/patella/i, { timeout: 25_000 })
  await page.goto('/'); await t(page, 'reprendre').click(); await expect(t(page, 'fiche-titre')).toContainText(/patella/i, { timeout: 25_000 })
})
test('raccourcis clavier', async ({ page }) => {
  await explorer(page, 's=femur-r'); await calme(page); const S = () => scene(page); await page.keyboard.press('i'); expect((await S()).isole?.length).toBe(1); await page.keyboard.press('i'); expect((await S()).isole).toBeNull(); await page.keyboard.press('t'); expect(Object.keys((await S()).opacites).length).toBeGreaterThan(0)
  await page.keyboard.press('e'); expect((await S()).eclate.v).toBeGreaterThan(0); await page.keyboard.press('e'); expect((await S()).eclate.v).toBe(0); await page.keyboard.press('c'); expect((await S()).coupe.mode).not.toBe('aucune'); await page.keyboard.press('c'); expect((await S()).coupe.mode).toBe('aucune')
  await page.keyboard.press('h'); expect((await S()).masquees.length).toBe(1); await page.keyboard.press('ControlOrMeta+z'); expect((await S()).masquees.length).toBe(0); await page.keyboard.press('ControlOrMeta+Shift+z'); expect((await S()).masquees.length).toBe(1); await page.keyboard.press('ControlOrMeta+z')
  const d = () => page.evaluate(() => (window as any).ANATOMIA.m.camera.pose.d), d0 = await d(); await page.keyboard.press('r'); await calme(page); expect(await d()).toBeGreaterThan(d0); await page.keyboard.press('f'); await calme(page); expect(await d()).toBeLessThan(3); await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); expect((await S()).selection).toEqual([])
})
test('menu contextuel et structures superposées', async ({ page }) => {
  await explorer(page, 'p=muscles'); await calme(page); const p = await pointDe(page, 'rectus-femoris-muscle-r'); await page.mouse.click(p.x, p.y, { button: 'right' }); await expect(t(page, 'menu-contexte')).toBeVisible(); expect(await t(page, 'pile').count()).toBeGreaterThan(1); await page.getByRole('menuitem', { name: 'Masquer', exact: true }).click(); await expect(t(page, 'menu-contexte')).toHaveCount(0); expect((await scene(page)).masquees.length).toBe(1)
})
test('plein écran, mode sombre et configurations', async ({ page }) => {
  await explorer(page, 'p=muscles'); await t(page, 'plein-ecran').click(); await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true); await t(page, 'plein-ecran').click(); await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(false)
  for (const id of ['corps', 'squelette', 'organes', 'vaisseaux', 'nerfs', 'articulations', 'muscles-os', 'muscles-tendons', 'organes-vaisseaux', 'lymphe', 'radio']) { await t(page, `preset-${id}`).click(); await expect.poll(() => page.evaluate(() => (window as any).ANATOMIA.m.stats.triangles), { message: id }).toBeGreaterThan(5000) }
  await page.evaluate(() => (window as any).ANATOMIA.usePrefs.getState().regler({ theme: 'sombre' })); await expect(page.locator('html')).toHaveAttribute('data-theme', 'sombre')
})
test('reliefs osseux : recherche, repère, tous les points, disparition', async ({ page }) => {
  await page.goto('/?test=1'); await t(page, 'recherche').fill('grand trochanter'); await expect(t(page, 'resultat').first()).toContainText('Relief osseux · Fémur'); await t(page, 'recherche').press('Enter'); await expect(page).toHaveURL(/s=femur-r&relief=grand-trochanter/); await page.goto(page.url() + '&test=1')
  await expect(page.locator('[data-pret="1"]')).toBeVisible({ timeout: 25_000 }); await expect(t(page, 'point-relief')).toHaveCount(1); await expect(t(page, 'point-relief').locator('span')).toHaveText('Grand trochanter'); await expect(t(page, 'relief').and(page.locator('[aria-pressed="true"]'))).toHaveText('Grand trochanter')
  await calme(page); await t(page, 'reliefs-tous').click(); const n = await t(page, 'relief').count(); expect(n).toBeGreaterThan(20); await expect(t(page, 'point-relief')).toHaveCount(n); const vus = () => page.locator('[data-test="point-relief"]').evaluateAll((l) => l.filter((e) => (e as HTMLElement).style.display !== 'none').length); await expect.poll(vus).toBeGreaterThan(5); expect(await vus()).toBeLessThan(n)
  if (process.env.CAPTURES) await page.screenshot({ path: `${process.env.CAPTURES}/reliefs.png` })
  await t(page, 'relief').filter({ hasText: 'Ligne âpre' }).click(); await expect(page.locator('.relief[aria-pressed="true"] span')).toHaveText('Ligne âpre')
  await page.evaluate(() => { const A = (window as any).ANATOMIA; A.useScene.getState().modifier(() => ({ selection: [A.atlas.sidParId.get('tibia-r')] })) }); await expect(t(page, 'point-relief')).toHaveCount(0)
})
