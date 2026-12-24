/** Captures du cahier des charges (§46), depuis la version compilée. Usage : node scripts/validation/captures.mjs [adresse] [noms séparés par des virgules] ; écrit docs/captures/*.webp */
import { chromium } from 'playwright'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
const base = process.argv[2] ?? 'http://localhost:4173', D = 'docs/captures'; fs.mkdirSync(D, { recursive: true })
const sc = (x) => `const A = window.ANATOMIA; A.usePrefs.getState().regler({ tuto: true }); ${x}`
const L = [
  ['accueil', '/', ''], ['corps-entier', '/explorer?p=corps', ''], ['muscles', '/explorer?p=muscles&s=long-head-of-biceps-brachii-r', ''],
  ['muscles-tous', '/explorer?p=muscles', ''], ['squelette', '/explorer?p=squelette', ''], ['organes', '/explorer?p=organes', ''], ['reliefs', '/explorer?s=femur-r&relief=grand-trochanter', ''],
  ['vue-eclatee', '/explorer?p=articulations&r=genou&c=r', sc("const s = A.useScene.getState(); const G = s.scene.region; s.modifier((x) => ({ couches: { ...x.couches, muscles: { ...x.couches.muscles, v: false } }, eclate: { ...x.eclate, v: 0.62, portee: 'region' } })); await new Promise((r) => setTimeout(r, 900)); const P = A.m.camera.pose; A.m.camera.aller({ d: P.d * 1.75, t: -0.5 }, 0)")],
  ['coupe', '/explorer?p=organes', sc("A.useScene.getState().modifier((x) => ({ coupe: { ...x.coupe, mode: 'sagittal', pos: 0.5 }, couches: { ...x.couches, squelette: { ...x.couches.squelette, o: 1 }, muscles: { ...x.couches.muscles, v: true, o: 1 } } })); A.m.camera.aller({ t: 1.1, d: 1.9, c: [0, 1.32, 0] }, 0)")],
  ['animation-squat', '/mouvements/squat', "const J = window.JOUEUR; if (J) { J.pause?.(); }"], ['physiologie-coeur', '/physiologie/coeur', ''], ['physiologie-peau', '/physiologie/peau', ''], ['apprendre', '/apprendre', ''],
  ['oeil', '/explorer?p=corps', sc("const a = A.atlas, k = a.sidParId.get('iris-r'), { min, max } = a.bornes([k]); A.m.camera.aller({ t: 0.35, p: 1.5, c: min.map((v, i) => (v + max[i]) / 2), d: 0.16 }, 0)")], ['pose', '/mouvements/squat?pose=1', "window.JOUEUR.poserLibre({ 'epaule.abd.d': 0 }); const g = async (id, x, y) => { const e = document.querySelector(`[data-test='poignee-${id}']`), b = e.getBoundingClientRect(), o = (t, dx, dy) => e.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 1, button: 0, buttons: 1, clientX: b.x + b.width / 2 + dx, clientY: b.y + b.height / 2 + dy })); o('pointerdown', 0, 0); for (let i = 1; i <= 24; i++) { o('pointermove', x * i / 24, y * i / 24); await new Promise((r) => setTimeout(r, 30)) } o('pointerup', x, y); await new Promise((r) => setTimeout(r, 200)) }; await g('pied.d', -40, -190); await g('main.g', 60, -330)"],
  ['sombre', '/explorer?p=nerfs', '', { t: 1 }], ['mobile-accueil', '/', '', { m: 1 }], ['mobile-explorateur', '/explorer?p=muscles', '', { m: 1 }], ['mobile-fiche', '/explorer?s=femur-r', '', { m: 1 }], ['mobile-mouvement', '/mouvements/curl-biceps', '', { m: 1 }],
]
const choix = process.argv[3]?.split(','), b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), file = L.filter((x) => !choix || choix.includes(x[0]))
const faire = async () => { for (let x; (x = file.shift()); ) { const [nom, url, js, o = {}] = x, c = await b.newContext({ viewport: o.m ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: o.m ? 2 : 1, isMobile: !!o.m, hasTouch: !!o.m, colorScheme: o.t ? 'dark' : 'light', locale: 'fr-FR', serviceWorkers: 'block' })
  await c.addInitScript(() => { try { const k = 'anatomia.prefs.v1'; if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ tuto: true })) } catch {} }); const p = await c.newPage(); p.on('pageerror', (e) => console.log(nom, 'ERREUR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log(nom, 'console', m.text().slice(0, 200)))
  await p.goto(base + url + (url.includes('?') ? '&' : '?') + 'test=1'); if (/explorer|mouvements\/|physiologie\//.test(url)) await p.waitForSelector('[data-pret="1"]', { state: 'attached', timeout: 25000 }); await p.waitForTimeout(2500)
  if (js) { await p.evaluate(async (s) => { const F = Object.getPrototypeOf(async function () {}).constructor; await new F(s)() }, js); await p.waitForTimeout(2200) }
  await p.screenshot({ path: `${D}/${nom}.png` }); await c.close() } }
await Promise.all([faire(), faire(), faire()]); await b.close()
execFileSync('.venv/bin/python', ['-c', `import glob,os\nfrom PIL import Image\nfor f in glob.glob('${D}/*.png'):\n  Image.open(f).convert('RGB').save(f[:-3]+'webp',quality=84,method=6); os.remove(f)`])
console.log(fs.readdirSync(D).length, 'captures')
