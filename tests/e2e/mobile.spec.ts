/** Téléphone émulé (Pixel 7, tactile) : gestes, panneaux et navigation. Ce n'est pas un appareil physique. */
import type { CDPSession, Page } from '@playwright/test'
import { calme, expect, explorer, scene, t, test } from './base'
type P = { x: number; y: number }
const pose = (page: Page) => page.evaluate(() => { const p = (window as any).ANATOMIA.m.camera.pose; return { t: p.t, p: p.p, d: p.d, c: [...p.c] } })
async function doigts(c: CDPSession, de: P[], a: P[], pas = 10, tenir = 0) { const pts = (k: number) => de.map((d, i) => ({ x: d.x + (a[i].x - d.x) * k, y: d.y + (a[i].y - d.y) * k, id: i })); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pts(0) }); if (tenir) await new Promise((r) => setTimeout(r, tenir)); for (let i = 1; i <= pas; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pts(i / pas) }); await new Promise((r) => setTimeout(r, 12)) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
const gestes = (n: string) => test.skip(n !== 'chromium', 'gestes à plusieurs points envoyés par le protocole de Chrome')
test('un doigt tourne, deux doigts zooment et déplacent', async ({ page, browserName }) => {
  gestes(browserName)
  await explorer(page, 'p=muscles'); await calme(page); const c = await page.context().newCDPSession(page), a = await pose(page)
  await doigts(c, [{ x: 120, y: 400 }], [{ x: 280, y: 405 }]); await calme(page); const b = await pose(page); expect(Math.abs(b.t - a.t)).toBeGreaterThan(0.4); expect(b.d).toBeCloseTo(a.d, 2)
  await doigts(c, [{ x: 180, y: 400 }, { x: 230, y: 400 }], [{ x: 90, y: 400 }, { x: 320, y: 400 }]); await calme(page); const z = await pose(page); expect(z.d).toBeLessThan(b.d * 0.6); expect(z.t).toBeCloseTo(b.t, 1)
  await doigts(c, [{ x: 150, y: 350 }, { x: 260, y: 350 }], [{ x: 150, y: 480 }, { x: 260, y: 480 }]); await calme(page); const d = await pose(page); expect(Math.hypot(...d.c.map((v, i) => v - z.c[i]))).toBeGreaterThan(0.03)
})
test('toucher, toucher deux fois, appui long', async ({ page, browserName }) => {
  gestes(browserName)
  await explorer(page, 'p=muscles'); await calme(page); const viser = () => page.evaluate(async () => { const { m, atlas } = (window as any).ANATOMIA; for (let y = 330; y < 520; y += 8) { const x = innerWidth / 2 - 24, k = await m.pointage.pointer(x, y); if (k) return { x, y, nom: atlas.nom(k.sid) as string } } return null }), q = await viser(); expect(q).not.toBeNull()
  await page.touchscreen.tap(q!.x, q!.y); await expect(t(page, 'fiche-titre')).toContainText(q!.nom); const boite = (await page.locator('[data-panneau=droite]').boundingBox())!; expect(boite.y).toBeGreaterThan(300); expect(boite.width).toBeGreaterThan(400)
  await page.getByRole('button', { name: /^Fermer :/ }).click(); await expect.poll(async () => (await scene(page)).selection.length).toBe(0); await calme(page); await page.waitForTimeout(400); const a = await pose(page)
  for (const pause of [40, 170]) { const r = (await viser())!; await page.touchscreen.tap(r.x, r.y); await page.waitForTimeout(pause); await page.touchscreen.tap(r.x, r.y); await expect.poll(async () => (await pose(page)).d, { timeout: 5000 }).toBeLessThan(a.d * 0.8); await expect(t(page, 'fiche-titre')).toContainText(r.nom); await page.evaluate(() => { const A = (window as any).ANATOMIA; A.useScene.getState().modifier(() => ({ selection: [] })); A.ctl.cadrer() }); await page.waitForTimeout(500); await calme(page) }
  await page.goto('/explorer?p=muscles&test=1'); await expect(page.locator('[data-pret="1"]')).toBeVisible(); await calme(page); const c = await page.context().newCDPSession(page); await doigts(c, [q!], [q!], 1, 750); await expect(t(page, 'menu-contexte')).toBeVisible(); await t(page, 'menu-contexte').getByText('Masquer', { exact: true }).click(); expect((await scene(page)).masquees.length).toBe(1)
})
test('panneau des couches : ouvrir, agrandir, filtrer, fermer', async ({ page }) => {
  await explorer(page, 'p=muscles'); await t(page, 'panneau-gauche').click(); const p = page.locator('[data-panneau=gauche]'); await expect(p).toBeVisible(); await page.waitForTimeout(400); const a = (await p.boundingBox())!; await p.getByRole('button', { name: 'Agrandir le panneau' }).click(); await page.waitForTimeout(450); expect((await p.boundingBox())!.y).toBeLessThan(a.y - 80)
  await p.getByText('Squelette', { exact: true }).first().click(); await expect.poll(async () => (await scene(page)).couches.muscles.v).toBe(false); await p.getByRole('button', { name: /^Fermer/ }).click(); await expect(p).toHaveCount(0)
})
test('vue éclatée, plus d’outils et paysage', async ({ page }) => {
  await explorer(page, 's=patella-r'); await page.getByRole('button', { name: /^Fermer :/ }).click(); await t(page, 'eclate').click(); await t(page, 'eclater').click(); await expect.poll(async () => (await scene(page)).eclate.v, { timeout: 6000 }).toBeGreaterThan(0.9); await t(page, 'plus').click(); await expect(t(page, 'mesure')).toBeVisible(); await t(page, 'plus').click()
  await page.setViewportSize({ width: 844, height: 390 }); await page.waitForTimeout(400); const b = (await page.getByRole('navigation', { name: 'Outils de la scène' }).boundingBox())!; expect(b.y + b.height).toBeLessThanOrEqual(390); expect(b.x).toBeGreaterThanOrEqual(0)
})
test('reconstruire une pièce au doigt', async ({ page, browserName }) => {
  gestes(browserName)
  await page.goto('/apprendre/reassemblage?g=coeur&test=1'); await page.waitForSelector('[data-pret]', { state: 'attached' }); await page.waitForTimeout(900); const c = await page.context().newCDPSession(page), R = t(page, 'reassemblage')
  const p = await page.evaluate(() => { const { m, ctl, atlas } = (window as any).ANATOMIA; let r: any = null; for (const [k, v] of Object.entries(ctl.scene.places) as any) { const s = atlas.structures[k], a = m.camera.projeterPoint(s.ctr.map((x: number, i: number) => x + v.p[i])), b = m.camera.projeterPoint(s.ctr); if (a[1] > 90 && a[1] < innerHeight * 0.5 && a[0] > 20 && a[0] < innerWidth - 20) r ??= { a: { x: a[0], y: a[1] }, b: { x: b[0], y: b[1] } } } return r })
  await doigts(c, [p.a], [p.b], 14); await expect(R).toHaveAttribute('data-reste', '5')
})
test('navigation basse, recherche et lecture d’un mouvement', async ({ page }) => {
  await page.goto('/?test=1'); const n = page.getByRole('navigation', { name: 'Navigation principale' }); await expect(n).toBeVisible(); await n.getByRole('link', { name: 'Mouvements' }).click(); await expect(page).toHaveURL(/mouvements/); await n.getByRole('link', { name: 'Accueil' }).click()
  await page.getByRole('combobox', { name: 'Rechercher une structure anatomique' }).fill('bissep'); await page.getByRole('option').first().click(); await expect(page).toHaveURL(/explorer/); await page.goto('/mouvements/squat?outil=1&test=1'); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); await expect.poll(() => page.evaluate(() => (window as any).JOUEUR.u)).toBeGreaterThan(0.05)
})
test('leçon guidée au doigt : le texte reste en bas, l’animation avance, rien ne se cache', async ({ page }) => {
  for (const u of ['/maladies/arthrose', '/svt/c4-digestion', '/mouvements/squat']) { await page.goto(`${u}?test=1`); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); const E = page.getByRole('region', { name: 'Étape' }); await t(page, 'suivant').tap(); await expect(E).toContainText(/1 sur \d+/); const n = +(await E.innerText()).match(/1 sur (\d+)/)![1]; expect(n, u).toBeGreaterThan(4); for (let e = 2; e <= n; e++) { await t(page, 'suivant').tap(); await expect(E).toContainText(`${e} sur ${n}`); expect((await t(page, 'etape-nom').innerText()).length).toBeGreaterThan(1); await expect(t(page, e < n ? 'suivant' : 'terminer')).toBeInViewport({ ratio: 1 }) } const b = (await E.boundingBox())!, H = page.viewportSize()!.height; expect(b.y, 'la scène garde plus de la moitié de l’écran').toBeGreaterThan(H * 0.5); expect(b.y + b.height).toBeLessThanOrEqual(H); await expect(t(page, 'terminer')).toBeInViewport(); await page.waitForTimeout(500); await t(page, 'terminer').tap(); await expect(page).toHaveURL(new RegExp(`${u.split('/')[1]}(\\?.*)?$`)) }
})
test('un texte long ne cache pas le modèle : la vue se place au-dessus', async ({ page }) => {
  for (const [u, nom] of [['/maladies/ligament-croise?e=12', 'Tibia'], ['/maladies/rupture-achille?e=9', 'Calcanéus'], ['/maladies/sciatique?e=9', 'La douleur descend']]) {
    await page.goto(`${u}&test=1`); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); const E = page.getByRole('region', { name: 'Étape' }), N = t(page, 'reperes').getByText(nom, { exact: true })
    await expect.poll(async () => { const [n, e] = [await N.boundingBox(), await E.boundingBox()]; return !!n && !!e && n.y > 50 && n.y + n.height <= e.y + 4 }, { message: `${u} : « ${nom} » au-dessus du texte`, timeout: 8000 }).toBe(true)
  }
})
test('un texte qui continue plus bas le montre, et la flèche mène à la fin', async ({ page }) => {
  await page.goto('/maladies/anxiete?e=7&test=1'); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); const plus = t(page, 'plus-bas'); await expect(plus).toBeVisible()
  await expect(async () => { if (await plus.count()) await plus.tap(); await expect(plus).toHaveCount(0, { timeout: 900 }) }).toPass({ timeout: 8000 }); await expect(page.getByRole('region', { name: 'Étape' }).getByRole('listitem').last()).toBeInViewport({ ratio: 0.9 })
  await page.goto('/maladies/ligament-croise?e=14&test=1'); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); await expect(plus).toHaveCount(0)
})
