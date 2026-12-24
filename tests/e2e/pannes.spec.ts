/** Pannes provoquées : perte du contexte graphique, fichiers absents, appareil sans WebGL 2, stockage bloqué. */
import { test as brut } from '@playwright/test'
import { calme, expect, explorer, rempli, scene, t, test } from './base'
// le service worker répondrait à la place du réseau : la panne simulée n'arriverait jamais
brut.use({ serviceWorkers: 'block' })
test('perte du contexte graphique : message, reprise, vue conservée', async ({ page }) => {
  await explorer(page, 's=femur-r'); await calme(page); const avant = await rempli(page); expect(avant).toBeGreaterThan(0.01)
  await page.evaluate(() => { const w = window as any; w.perte = w.ANATOMIA.m.canvas.getContext('webgl2').getExtension('WEBGL_lose_context'); w.perte.loseContext() }); await expect(page.getByText('L’affichage 3D a été interrompu')).toBeVisible()
  await page.evaluate(() => (window as any).perte.restoreContext()); await expect(page.getByText('L’affichage 3D a été interrompu')).toHaveCount(0); await expect.poll(() => rempli(page), { timeout: 15_000 }).toBeGreaterThan(avant * 0.6); expect((await scene(page)).selection.length).toBe(1)
})
brut('modèle absent : l’application reste utilisable et le dit', async ({ page }) => {
  const ex: string[] = []; page.on('pageerror', (e) => ex.push(e.message)); await page.route(/models\/leger\/tendons\.glb/, (r) => r.fulfill({ status: 404, body: '' })); await page.goto('/explorer?p=muscles&test=1'); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); await page.waitForFunction(() => (window as any).ANATOMIA.m.stats.triangles > 50_000)
  await expect(page.getByText(/Impossible de charger le système « tendons/i).first()).toBeVisible(); await page.unroute(/models\/leger\/tendons\.glb/); const n = await page.evaluate(() => (window as any).ANATOMIA.m.blocs.filter((b: any) => b.id.startsWith('tendons') && b.niveau > 0).length); await page.getByRole('button', { name: 'Réessayer' }).click(); await expect.poll(() => page.evaluate(() => (window as any).ANATOMIA.m.blocs.filter((b: any) => b.id.startsWith('tendons') && b.niveau > 0).length)).toBeGreaterThan(n); expect(ex).toEqual([])
})
brut('catalogue absent : message clair et nouvel essai', async ({ page }) => {
  let bloque = true; const ex: string[] = []; page.on('pageerror', (e) => ex.push(e.message)); await page.route(/data\/atlas\.json/, (r) => (bloque ? r.abort() : r.continue())); await page.goto('/explorer?p=muscles&test=1'); const b = page.getByRole('button', { name: /réessayer|recharger/i }).first(); await expect(b).toBeVisible({ timeout: 15_000 }); bloque = false; await b.click(); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); expect(ex).toEqual([])
})
brut('appareil sans WebGL 2 : explication, le reste fonctionne', async ({ page }) => {
  await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, k: string, ...a: unknown[]) { return k === 'webgl2' ? null : (g as any).call(this, k, ...a) } as any }); await page.goto('/explorer?p=muscles'); await expect(page.getByText(/WebGL|3D/).first()).toBeVisible(); await expect(page.getByRole('link', { name: /accueil/i }).or(page.getByRole('button', { name: /accueil/i })).first()).toBeVisible(); await page.goto('/parcourir/muscles'); await expect(page.getByRole('heading').first()).toBeVisible()
})
brut('stockage du navigateur bloqué : pas de plantage', async ({ page }) => {
  const ex: string[] = []; page.on('pageerror', (e) => ex.push(e.message)); await page.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('refusé', 'SecurityError') } }) }); await page.goto('/parametres'); await expect(page.getByRole('heading', { name: 'Paramètres' }).first()).toBeVisible(); await page.goto('/explorer?s=femur-r&test=1'); await expect(t(page, 'fiche-titre')).toContainText('Fémur', { timeout: 25_000 }); await t(page, 'favori').click(); await expect(page.getByText(/refuse d’enregistrer/)).toBeVisible(); expect(ex).toEqual([])
})
brut('adresse inconnue : page d’aide, pas d’écran vide', async ({ page }) => { await page.goto('/nexiste/pas'); await expect(page.getByRole('heading').first()).toBeVisible(); await expect(page.getByRole('link').first()).toBeVisible(); await page.goto('/mouvements/inconnu'); await expect(page.getByRole('heading').first()).toBeVisible() })
