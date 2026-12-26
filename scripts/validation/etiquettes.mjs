/** Contrôle visuel des leçons : à chaque étape, aucun nom ne doit couvrir le texte, en toucher un autre, passer sous une barre ou sortir de l'écran.
 *  node scripts/validation/etiquettes.mjs /maladies/zona,/svt/t-atp [adresse] [mobile]      ou « tout » pour les 490 leçons, « tout:1/3 » pour un tiers, « bases » pour les bases seules ; PAGES_A_LA_FOIS=3 sur un ordinateur déjà occupé */
import fs from 'node:fs'
import { chromium } from 'playwright'
const [quoi = 'tout', base = 'http://localhost:4180', ecran] = process.argv.slice(2), mobile = ecran === 'mobile', noms = (d) => fs.readdirSync(`public/vignettes/${d}`).map((f) => f.replace('.webp', ''))
const maladies = [...fs.readFileSync('src/data/maladies/liste.ts', 'utf8').matchAll(/^([a-z0-9-]+)\|/gm)].map((m) => m[1]), svt = [...fs.readFileSync('src/data/svt/liste.ts', 'utf8').matchAll(/^ {2}\['([a-z0-9-]+)', '(?:c4|2de|1re|tle)'/gm)].map((m) => m[1])
const bases = noms('bases').map((x) => `/bases/${x}`)
const [, part, parts] = quoi.match(/^(?:tout|bases)(?::(\d+)\/(\d+))?$/) ?? [], L = /^(tout|bases)(:|$)/.test(quoi) ? [...bases, ...(quoi.startsWith('bases') ? [] : [...maladies.map((x) => `/maladies/${x}`), ...noms('processus').map((x) => `/physiologie/${x}`), ...svt.map((x) => `/svt/${x}`), ...noms('mouvements').map((x) => `/mouvements/${x}`)])].filter((_, i) => !part || i % +parts === +part - 1) : quoi.split(','), total = L.length
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }); let alertes = 0
const dire = (...x) => { alertes++; console.log(...x) }
/** Relevé d'une étape, dans la page. */
const releve = (mobile) => {
  const out = [], R = document.querySelector('[data-test=reperes]'), T = document.querySelector('section[aria-label="Étape"]') ?? document.body, W = innerWidth, haut = document.querySelector('[data-test=etape-nom]')?.getBoundingClientRect().top ?? innerHeight
  const rects = (el) => { const g = document.createRange(); g.selectNodeContents(el); return [...g.getClientRects()] }, commun = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)), aire = (r) => r.width * r.height
  const textes = [...T.querySelectorAll('h1,h2,p,dd,dt,li')].filter((x) => !R?.contains(x)).flatMap(rects).filter((q) => q.width > 4 && (mobile || q.left < 760)), E = R ? [...R.children].filter((x) => getComputedStyle(x).opacity > 0.5).map((x) => ({ t: x.lastElementChild.textContent, r: x.lastElementChild.getBoundingClientRect() })) : []
  for (const { t, r } of E) {
    if (textes.some((q) => commun(q, r) > 0.04 * aire(r))) out.push(`« ${t} » sur le texte`)
    if (r.left < -1 || r.right > W + 1 || (mobile ? r.bottom > haut - 30 && r.top < haut - 45 /* à moitié sous le cadre de texte ; dessous, il ne se voit pas */ : r.bottom > 822)) out.push(`« ${t} » hors de la vue`)
    if (!mobile && r.top < 62 && r.right > 780 && r.bottom > 12) out.push(`« ${t} » sous la barre`)
  }
  for (let i = 0; i < E.length; i++) for (let j = 0; j < i; j++) if (commun(E[i].r, E[j].r) > 0.12 * Math.min(aire(E[i].r), aire(E[j].r))) out.push(`« ${E[i].t} » sur « ${E[j].t} »`)
  if (document.querySelector('[data-test=panne]')) out.push('PANNE'); return out
}
const etape = (e) => (document.querySelectorAll('[role=group][aria-label="Étapes"] button')[e - 1] ?? document.querySelectorAll('section[aria-label="Étape"] > div[aria-hidden] button')[e - 1])?.click()
/** Image finale de l'extrait, celle qui reste à l'écran. */
const fin = () => { const f = window.LECON?.film; if (f) { const b = f.borne; f.pause(); if (b?.une) f.aller(Math.max(b.de, b.a - 1e-3)) } }
/** Animations réduites et caméra arrêtée : mêmes positions finales, sans attendre une durée fixe. */
const calme = (p) => p.waitForFunction(() => !window.ANATOMIA?.m.camera.enMouvement, null, { polling: 'raf', timeout: 4000 }).catch(() => {})
const ouvrier = async () => {
  const p = await b.newPage(mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' } : { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }), err = []; p.on('pageerror', (e) => err.push(String(e))); p.on('console', (m) => m.type() === 'error' && err.push(m.text()))
  for (let u; (u = L.shift()); ) try {
    await p.goto(`${base}${u}?test=1&e=1`); await p.waitForSelector('[data-pret="1"]', { state: 'attached', timeout: 25000 }); let vues = 0
    for (let e = 1; e < 40; e++) {
      if (e > 1) await p.evaluate(etape, e); await p.waitForTimeout(150); await calme(p); if (await p.locator('[aria-label="Réponses"]').count()) break
      await p.evaluate(fin); await p.waitForTimeout(120); await calme(p); vues++; let r = await p.evaluate(releve, mobile)
      if (r.length) { await p.waitForTimeout(1800); r = await p.evaluate(releve, mobile) } /* la caméra bougeait peut-être encore */ if (r.length) dire(`${u}?e=${e} : ${r.join(' ; ')}`)
    }
    if (err.length) dire(u, 'ERREUR', err.splice(0).slice(0, 2).join(' | ').slice(0, 300)); if (vues < 4) dire(u, 'étapes vues :', vues)
  } catch (x) { dire(u, 'ÉCHEC', String(x).slice(0, 160)) }
}
await Promise.all(Array.from({ length: +(process.env.PAGES_A_LA_FOIS ?? 6) }, ouvrier)); await b.close(); console.log(`${total} leçons, ${alertes} alerte${alertes > 1 ? 's' : ''}`)
