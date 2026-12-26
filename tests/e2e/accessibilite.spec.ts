/** Contrôle automatique axe-core (WCAG 2.2 A et AA) en clair et en sombre, puis parcours au clavier. Un contrôle automatique ne remplace pas un essai avec un lecteur d'écran. */
import { createRequire } from 'node:module'
import type { Page } from '@playwright/test'
import { calme, expect, explorer, scene, t, test } from './base'
const AXE = createRequire(import.meta.url).resolve('axe-core/axe.min.js')
const PAGES = ['/', '/parcourir/muscles', '/mouvements', '/physiologie', '/maladies', '/svt', '/svt/c4-digestion/fiche', '/bases', '/apprendre', '/apprendre/parcours/college', '/apprendre/associer', '/favoris', '/parametres', '/aide', '/aide/sources'], SCENES = ['/explorer?s=femur-r&test=1', '/mouvements/squat?e=4&test=1', '/mouvements/squat?outil=1&test=1', '/physiologie/coeur?e=3&test=1', '/physiologie/coeur?video=1&test=1', '/maladies/arthrose?video=1&test=1', '/maladies/infarctus?test=1', '/svt/c4-digestion?e=4&test=1', '/bases/quatre-tissus?e=6&test=1', '/explorer?p=tissus&test=1', '/physiologie/vaccination?test=1', '/apprendre/quiz?theme=squelette&types=nommer&test=1', '/apprendre/visite/genou?test=1', '/apprendre/reassemblage?g=coeur&test=1', '/comparer?test=1', '/apprendre/visite/cellule?e=1&test=1']
test.use({ bypassCSP: true }) // axe-core est injecté dans la page, ce que la politique de sécurité du site interdit à juste titre
async function analyser(page: Page) {
  await page.addScriptTag({ path: AXE }); return page.evaluate(async () => { const r = await (window as any).axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'], resultTypes: ['violations'] }); return r.violations.flatMap((v: any) => v.nodes.slice(0, 6).map((n: any) => `${v.id} [${v.impact}] ${n.target.join(' ')} · ${n.html.slice(0, 110)} · ${(n.any[0]?.message ?? n.all[0]?.message ?? '').slice(0, 130)}`)) })
}
for (const th of ['clair', 'sombre'] as const) {
  test(`axe, pages, thème ${th}`, async ({ page }) => { await page.emulateMedia({ colorScheme: th === 'sombre' ? 'dark' : 'light', reducedMotion: 'reduce' }); for (const u of PAGES) { await page.goto(u); await page.locator('main').first().waitFor(); await page.waitForTimeout(250); expect.soft(await analyser(page), u).toEqual([]) } })
  test(`axe, scènes 3D, thème ${th}`, async ({ page }) => { test.setTimeout(100_000); await page.emulateMedia({ colorScheme: th === 'sombre' ? 'dark' : 'light', reducedMotion: 'reduce' }); for (const u of SCENES) { await page.goto(u); await page.locator('canvas').first().waitFor({ timeout: 25_000 }); await page.waitForTimeout(900); expect.soft(await analyser(page), u).toEqual([]) } })
}
test('raccourcis de l’explorateur', async ({ page }) => {
  await explorer(page, 's=biceps-brachii-r'); await calme(page).catch(() => {}); const sid = (await scene(page)).selection
  if (!sid.length) await page.evaluate(() => { const { useScene, atlas } = (window as any).ANATOMIA; const s = atlas.sidParId.get('femur-r'); useScene.getState().modifier(() => ({ selection: [s] })) })
  await page.locator('canvas').first().focus(); const vu = await page.evaluate(() => { const s = getComputedStyle(document.activeElement!.closest('.scene-hote') ?? document.activeElement!, '::after'); return s.content !== 'none' && s.borderTopWidth !== '0px' }); expect(vu, 'focus visible sur la scène').toBe(true)
  const angle = () => page.evaluate(() => (window as any).ANATOMIA.m.camera.pose.t), a = await angle(); await page.keyboard.press('ArrowRight'); await expect.poll(angle).not.toBeCloseTo(a, 2)
  await page.keyboard.press('i'); expect((await scene(page)).isole).toBeTruthy(); await page.keyboard.press('i'); expect((await scene(page)).isole).toBeFalsy()
  await page.keyboard.press('h'); await expect.poll(async () => (await scene(page)).masquees.length).toBeGreaterThan(0); await page.keyboard.press('ControlOrMeta+z'); await expect.poll(async () => (await scene(page)).masquees.length).toBe(0); await page.keyboard.press('ControlOrMeta+Shift+z'); await expect.poll(async () => (await scene(page)).masquees.length).toBeGreaterThan(0)
  await page.keyboard.press('e'); await expect.poll(async () => (await scene(page)).eclate.v).toBeGreaterThan(0.3); await page.keyboard.press('e'); await expect.poll(async () => (await scene(page)).eclate.v).toBeLessThan(0.05)
  await page.keyboard.press('c'); await expect.poll(async () => (await scene(page)).coupe.mode).not.toBe('aucune'); await page.keyboard.press('c'); await expect.poll(async () => (await scene(page)).coupe.mode).toBe('aucune')
})
test('les raccourcis n’agissent pas pendant la saisie', async ({ page }) => {
  await explorer(page, 'p=muscles'); await page.locator('[data-panneau=gauche] input').first().fill(''); await page.locator('[data-panneau=gauche] input').first().pressSequentially('hice'); const s = await scene(page); expect(s.masquees.length).toBe(0); expect(s.eclate.v).toBe(0); expect(s.coupe.mode).toBe('aucune')
})
test('tout au clavier : rechercher, ouvrir la fiche, changer d’onglet, fermer', async ({ page }) => {
  await page.goto('/?test=1'); for (let i = 0; i < 14; i++) { await page.keyboard.press('Tab'); if (await page.evaluate(() => document.activeElement?.getAttribute('role') === 'combobox')) break }
  await page.keyboard.type('femur'); await page.getByRole('option').first().waitFor(); await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowUp'); await page.keyboard.press('Enter'); await expect(page).toHaveURL(/explorer/); await expect(t(page, 'fiche-titre')).toContainText(/f[ée]mur/i, { timeout: 25_000 })
  await page.getByRole('tab', { name: 'Présentation' }).focus(); await page.keyboard.press('ArrowRight'); await expect(page.getByRole('tab', { name: 'Anatomie' })).toHaveAttribute('aria-selected', 'true')
  await page.locator('canvas').first().focus(); await page.keyboard.press('Escape'); await expect(t(page, 'fiche-titre')).toHaveCount(0)
})
test('espace lance et arrête un mouvement', async ({ page }) => {
  await page.goto('/mouvements/squat?outil=1&test=1'); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); const lit = () => page.evaluate(() => (window as any).JOUEUR.lecture), a = await lit(); await page.locator('canvas').first().focus(); await page.keyboard.press('Space'); await expect.poll(lit).toBe(!a); await page.keyboard.press('Space'); await expect.poll(lit).toBe(a)
})
