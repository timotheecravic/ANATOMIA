/** Images de cartes de l'accueil tirées des animations, sur fond transparent, avec la place du texte en bas.
 *  node scripts/optimization/cartes-films.mjs [noms] ; DOSSIER pour essayer ailleurs ; le serveur de développement doit tourner. */
import fs from 'node:fs'
import { chromium } from 'playwright'
/** nom : adresse, instant, recul, vue au microscope, décalage de la caméra */
const CARTES = { maladies: ['maladies/fracture-os', 0.12, 0.95], svt: ['physiologie/replication', 0.55, 1.12], apprendre: ['physiologie/apprentissage', 0.6, 1.1], cellule: ['physiologie/division', 0.08, 0.88], ...JSON.parse(process.env.ESSAIS ?? '{}') }
const dir = process.env.DOSSIER ?? 'public/images', noms = process.argv[2]?.split(',') ?? Object.keys(CARTES), W = 800, H = 640
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
await Promise.all([0, 1, 2].map(async () => { const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1.5 }), p = await c.newPage(); p.on('pageerror', (e) => console.log('ERREUR', e.message))
  for (let nom; (nom = noms.shift()); ) { const [route, u, z, mic, dy = 0] = CARTES[nom]; await p.goto(`http://localhost:5173/${route}`); await p.waitForSelector('[data-pret="1"]', { state: 'attached', timeout: 30000 }); await p.waitForTimeout(1200)
    if (mic) { const v = await p.evaluate(() => window.PROCESSUS.p.vues?.[1]?.nom); if (v) { await p.getByText(v, { exact: true }).first().click(); await p.waitForTimeout(900) } }
    const d = await p.evaluate(async ({ u, z, mic, dy, W, H }) => { const P = window.PROCESSUS, m = P.a.m, w = mic && P.p.vues?.[1], v = w ? w.vue : P.p.vue; P.pause(); m.camera.margesVers = null; Object.assign(m.camera.marges, { g: 0, d: 0, h: 10, b: 90 }); m.camera.projeter(); m.camera.vers = null; m.camera.va = { t: 0, p: 0 }; const c = [...(v.c ?? [0, 0.9, 0])]; c[1] += dy; Object.assign(m.camera.pose, { c, d: (v.d ?? 1) * z, t: v.t ?? 0, p: v.p ?? 1.5 }); P.aller(u); await new Promise((r) => setTimeout(r, 400))
      const lire = (f) => { m.reglerFond(f, f); m.camera.avancer(0, true); m.rendre(); const x = document.createElement('canvas'); x.width = W; x.height = H; const g = x.getContext('2d', { willReadFrequently: true }); g.drawImage(m.canvas, 0, 0, W, H); return g.getImageData(0, 0, W, H) }
      const N = lire('#000000'), B = lire('#ffffff'), o = new ImageData(W, H); for (let i = 0; i < N.data.length; i += 4) { const a = Math.max(0, Math.min(1, 1 - (B.data[i + 1] - N.data[i + 1]) / 255)), al = a < 0.02 ? 0 : a; o.data[i + 3] = Math.round(al * 255); for (let q = 0; q < 3; q++) o.data[i + q] = al ? Math.min(255, N.data[i + q] / al) : 0 }
      const y = document.createElement('canvas'); y.width = W; y.height = H; y.getContext('2d').putImageData(o, 0, 0); return y.toDataURL('image/webp', 0.82) }, { u, z, mic, dy, W, H })
    const buf = Buffer.from(d.split(',')[1], 'base64'); fs.writeFileSync(`${dir}/${nom}.webp`, buf); console.log(nom, Math.round(buf.length / 1024), 'Ko') } }))
await b.close()
