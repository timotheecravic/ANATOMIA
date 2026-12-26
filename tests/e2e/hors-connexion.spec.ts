/** Hors connexion : un vrai serveur local est arrêté pendant le test, rien n'est simulé. */
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import type { AddressInfo } from 'node:net'
import { expect, test, type Page } from '@playwright/test'
const T: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' }
test.skip(!!process.env.ANATOMIA_URL, 'demande la version compilée')
async function serveur() {
  const S = { url: '', lent: 0, demandes: [] as string[], fermer: async () => {} }, h = http.createServer(async (q, r) => { const p = decodeURIComponent(q.url!.split('?')[0]).slice(1); S.demandes.push(p); if (S.lent && q.url!.includes('?v=')) await new Promise((x) => setTimeout(x, S.lent)); let f = path.join('dist', p); if (!p || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { if (path.extname(p)) { r.writeHead(404); return r.end() } f = 'dist/index.html' } r.writeHead(200, { 'content-type': T[path.extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(r) })
  await new Promise<void>((x) => h.listen(0, '127.0.0.1', x)); S.url = `http://localhost:${(h.address() as AddressInfo).port}`; S.fermer = () => new Promise((x) => { h.closeAllConnections(); h.close(() => x()) }); return S
}
const pris = (page: Page) => page.evaluate(async () => { await navigator.serviceWorker.ready; if (!navigator.serviceWorker.controller) await new Promise((r) => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true })) }), P = (page: Page, id: string) => page.locator(`[data-test=paquet-${id}]`)
// deux de ces tests remplacent dist/sw.js le temps d'un essai : l'un après l'autre
test.describe.configure({ mode: 'serial' })
test('télécharger un ensemble, couper le serveur, continuer', async ({ page }) => {
  test.setTimeout(90_000); const s = await serveur(); await page.goto(`${s.url}/parametres`); await pris(page); await expect(P(page, 'corps')).toHaveAttribute('data-etat', 'absent'); const avant = s.demandes.filter((x) => x.startsWith('models/')).length; expect(avant, 'aucun modèle téléchargé sans demande').toBe(0)
  await P(page, 'corps').locator('[data-test=telecharger]').click(); await expect(P(page, 'corps')).toHaveAttribute('data-etat', 'complet', { timeout: 40_000 }); await expect(page.locator('[data-test=utilise]')).toContainText('Mo')
  await s.fermer(); await page.goto(`${s.url}/`); await expect(page.getByRole('heading', { name: 'Explorez le corps humain.' })).toBeVisible()
  await page.goto(`${s.url}/explorer?p=squelette&test=1`); await expect(page.locator('[data-pret="1"]')).toBeVisible({ timeout: 25_000 }); await page.waitForFunction(() => (window as any).ANATOMIA.m.stats.triangles > 3e4)
  await page.goto(`${s.url}/apprendre/associer`); await expect(page.locator('[data-test=nom]')).toHaveCount(5)
  await page.goto(`${s.url}/mouvements/squat?test=1`); await expect(page.getByText('Impossible de charger', { exact: false })).toBeVisible({ timeout: 20_000 }); await expect(page.getByRole('heading', { level: 2, name: 'Squat' })).toBeVisible(); await expect(page.locator('[data-test=reessayer]')).toBeVisible()
})
test('les bases, leçon et images, sans connexion', async ({ page }) => {
  test.setTimeout(120_000); const s = await serveur(); await page.goto(`${s.url}/parametres`); await pris(page); await P(page, 'animations').locator('[data-test=telecharger]').click(); await expect(P(page, 'animations')).toHaveAttribute('data-etat', 'complet', { timeout: 60_000 }); await s.fermer()
  await page.goto(`${s.url}/bases`); const c = page.locator('[data-test=carte-base]'); await expect(c).toHaveCount(37); await c.last().scrollIntoViewIfNeeded(); await expect.poll(() => c.last().locator('img').evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  for (const [id, titre] of [['fait-os-micro', 'L’os au microscope'], ['systemes', '']]) { await page.goto(`${s.url}/bases/${id}?test=1`); await expect(page.locator('[data-pret="1"]')).toBeAttached({ timeout: 25_000 }); if (titre) await expect(page.getByRole('heading', { level: 1 })).toHaveText(titre); await page.locator('[data-test=suivant]').click(); await expect(page.locator('[data-test=etape-nom]')).not.toBeEmpty(); await expect(page.getByText('Impossible de charger', { exact: false })).toHaveCount(0) }
})
test('annuler, reprendre, puis supprimer', async ({ page }) => {
  test.setTimeout(90_000); const s = await serveur(); try {
    await page.goto(`${s.url}/parametres`); await pris(page); s.lent = 60; const l = P(page, 'muscles'); await l.locator('[data-test=telecharger]').click(); await expect(l).toHaveAttribute('data-etat', 'cours'); await expect.poll(async () => +(await l.getByRole('progressbar').getAttribute('aria-valuenow'))!, { timeout: 15_000 }).toBeGreaterThan(5); await l.locator('[data-test=annuler-tel]').click(); await expect(l).toHaveAttribute('data-etat', 'partiel')
    const garde = await page.evaluate(async () => (await (await caches.open('anatomia-ressources')).keys()).length); expect(garde).toBeGreaterThan(0); await page.reload(); await expect(l).toHaveAttribute('data-etat', 'partiel'); await expect(l.locator('[data-test=telecharger]')).toContainText('Reprendre')
    s.lent = 0; s.demandes.length = 0; await l.locator('[data-test=telecharger]').click(); await expect(l).toHaveAttribute('data-etat', 'complet', { timeout: 40_000 }); const total = await page.evaluate(async () => (await (await caches.open('anatomia-ressources')).keys()).length); expect(s.demandes.filter((x) => /^(models|images|vignettes)\//.test(x)).length, 'seuls les fichiers manquants sont repris').toBeLessThanOrEqual(total - garde + 2)
    await l.locator('[data-test=supprimer]').click(); await expect(l).toHaveAttribute('data-etat', 'absent')
  } finally { await s.fermer() }
})
test('serveur coupé pendant un téléchargement : message et reprise possible', async ({ page }) => {
  const s = await serveur(); await page.goto(`${s.url}/parametres`); await pris(page); s.lent = 80; const l = P(page, 'organes'); await l.locator('[data-test=telecharger]').click(); await expect(l).toHaveAttribute('data-etat', 'cours'); await page.waitForTimeout(700); await s.fermer(); await expect(page.getByRole('alert')).toContainText('rien n’est perdu'); await expect(l).not.toHaveAttribute('data-etat', 'cours')
})
test('une nouvelle version est proposée, puis appliquée', async ({ page }) => {
  test.setTimeout(60_000); const s = await serveur(), f = 'dist/sw.js', origine = fs.readFileSync(f, 'utf8'); try {
    await page.goto(`${s.url}/parametres`); await pris(page); await page.waitForTimeout(500); fs.writeFileSync(f, origine.replace(/VERSION = '[^']+'/, "VERSION = 'essai'")); await page.getByRole('button', { name: 'Rechercher une mise à jour' }).click(); await expect(page.locator('[data-test=maj]')).toBeVisible({ timeout: 15_000 })
    await Promise.all([page.waitForEvent('load'), page.locator('[data-test=maj]').click()]); await expect(page.getByRole('heading', { name: 'Paramètres' })).toBeVisible(); expect(await page.evaluate(() => caches.keys())).toContain('anatomia-app-essai'); expect((await page.evaluate(() => caches.keys())).filter((x: string) => x.startsWith('anatomia-app-')).length).toBe(1)
  } finally { fs.writeFileSync(f, origine); await s.fermer() }
})
test('une version prête s’applique toute seule à la visite suivante', async ({ page }) => {
  test.setTimeout(60_000); const s = await serveur(), f = 'dist/sw.js', origine = fs.readFileSync(f, 'utf8'); try {
    await page.goto(`${s.url}/parametres`); await pris(page); await page.waitForTimeout(500); fs.writeFileSync(f, origine.replace(/VERSION = '[^']+'/, "VERSION = 'essai2'")); await page.evaluate(async () => { await (await navigator.serviceWorker.getRegistration())!.update() })
    const m = page.getByText('Une nouvelle version est prête.').first(); await expect(m).toBeVisible({ timeout: 15_000 }); await page.waitForTimeout(7500); await expect(m).toBeVisible()
    await page.goto(`${s.url}/aide`); await expect.poll(() => page.evaluate(async () => (await caches.keys()).filter((x) => x.startsWith('anatomia-app-'))).catch(() => []), { timeout: 15_000 }).toEqual(['anatomia-app-essai2']); await expect(page.getByRole('heading', { name: 'Aide' }).first()).toBeVisible(); await page.waitForTimeout(800); await expect(page.getByText('Une nouvelle version est prête.')).toHaveCount(0)
  } finally { fs.writeFileSync(f, origine); await s.fermer() }
})
