import { defineConfig, devices } from '@playwright/test'
/** `npm run test:e2e` : serveur compilé par défaut ; `ANATOMIA_URL=http://localhost:5173` pour le serveur de développement. */
const url = process.env.ANATOMIA_URL ?? 'http://localhost:4173', gpu = { channel: 'chrome' as const, launchOptions: { args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] } }
export default defineConfig({
  testDir: 'tests/e2e', outputDir: 'test-results', fullyParallel: true, workers: process.env.CI ? 1 : 4, timeout: 45_000, expect: { timeout: 10_000 }, retries: 0, reporter: [['list']],
  use: { baseURL: url, viewport: { width: 1440, height: 900 }, locale: 'fr-FR', trace: 'retain-on-failure', actionTimeout: 10_000 },
  webServer: process.env.ANATOMIA_URL ? undefined : { command: 'npm run preview', url, reuseExistingServer: true, timeout: 20_000 },
  projects: [
    { name: 'chrome', use: { ...gpu }, testIgnore: /(mobile|stabilite)/ },
    { name: 'stabilite', use: { ...gpu }, testMatch: /stabilite/ },
    { name: 'mobile', use: { ...devices['Pixel 7'], ...gpu }, testMatch: /mobile/ },
    { name: 'webkit', use: { browserName: 'webkit' }, testMatch: /(essentiel|lecons|mouvements|physiologie|maladies|svt|bases|apprendre|reglages)\.spec/ },
    { name: 'iphone', use: { ...devices['iPhone 15'] }, testMatch: /mobile\.spec/ },
    { name: 'firefox', use: { browserName: 'firefox' }, testMatch: /essentiel\.spec/ },
  ],
})
