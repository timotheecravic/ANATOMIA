/** Aperçu des liens partagés et logo : balises, image et icônes. */
import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
const html = readFileSync('index.html', 'utf8'), meta = (n: string) => html.match(new RegExp(`<meta (?:property|name)="${n}" content="([^"]+)"`))?.[1]
/** Largeur et hauteur lues dans l'en-tête d'un JPEG. */
const taille = (b: Buffer) => { let i = 2; while (i < b.length) { const m = b[i + 1], l = b.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + l } return [0, 0] }
describe('partage et logo', () => {
  it('titre, description et image sont présents, avec une adresse complète', () => { for (const n of ['og:title', 'og:description', 'og:image:alt', 'og:site_name']) expect(meta(n), n).toBeTruthy(); expect(meta('og:image')).toMatch(/^https:\/\/[^/]+\/partage\.jpg$/); expect(meta('twitter:card')).toBe('summary_large_image') })
  it('aucune adresse unique imposée : un lien vers une page précise reste précis', () => { expect(html).not.toMatch(/property="og:url"|rel="canonical"/) })
  it('l’image a la taille annoncée et reste assez légère pour WhatsApp', () => { const b = readFileSync('public/partage.jpg'); expect(taille(b)).toEqual([Number(meta('og:image:width')), Number(meta('og:image:height'))]); expect(b.length).toBeLessThan(300_000) })
  it('le logo de l’en-tête est le même que l’icône du site', () => { const d = (s: string) => [...s.matchAll(/ d="([^"]+)"/g)].map((x) => x[1]), a = d(readFileSync('public/icone.svg', 'utf8')); expect(a.length).toBe(2); expect(d(readFileSync('src/components/Logo.tsx', 'utf8'))).toEqual(a) })
  it('toutes les icônes déclarées existent', () => { const l = [...html.matchAll(/rel="(?:icon|apple-touch-icon)" href="\/([^"]+)"/g)].map((x) => x[1]).concat(JSON.parse(readFileSync('public/manifest.webmanifest', 'utf8')).icons.map((x: { src: string }) => x.src)); expect(l.length).toBeGreaterThan(5); for (const f of l) expect(existsSync(`public/${f}`), f).toBe(true) })
})
