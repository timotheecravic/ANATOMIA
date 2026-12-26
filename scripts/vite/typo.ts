/** Espaces insécables de la ponctuation française, posées à la compilation dans les textes de l'interface. */
import type { Plugin } from 'vite'
const NB = '\u00a0', DEDANS = /([\p{L}\p{N}»)’%°]) ([;:?!»%])(?=[\s,.)|]|$)/gu, OUVRE = /« (?=\S)/g, UNITE = /(\d) (?=(?:°C|km|cm|mm|kg|ml|kcal|Hz|dB|mmHg)(?!\p{L}))/gu
export const typo = (s: string) => (/[{}=]|\/\//.test(s) ? s : s.replace(DEDANS, `$1${NB}$2`).replace(OUVRE, `«${NB}`).replace(UNITE, `$1${NB}`))
type Noeud = { type: string; start: number; end: number; value?: unknown; [k: string]: unknown }
export function typographie(): Plugin {
  return {
    name: 'anatomia-typographie', enforce: 'post',
    transform(code, id) {
      if (!/\/src\/(features|components|data|App)/.test(id) || !/\.tsx?(\?|$)/.test(id)) return null
      const L: [number, number, string][] = []; const voir = (n: unknown): void => {
        if (Array.isArray(n)) return n.forEach(voir); if (!n || typeof n !== 'object') return; const x = n as Noeud
        if ((x.type === 'Literal' && typeof x.value === 'string') || x.type === 'TemplateElement') { const b = code.slice(x.start, x.end), t = x.type === 'TemplateElement' ? b.replace(DEDANS, `$1${NB}$2`).replace(/^ ([;:?!»%])(?=[\s,.)]|$)/u, `${NB}$1`).replace(OUVRE, `«${NB}`).replace(UNITE, `$1${NB}`) : b[0] + typo(b.slice(1, -1)).replace(/^ ([;:?!»%])(?=[\s,.)]|$)/u, `${NB}$1`) + b[b.length - 1]; if (t !== b && !/gl_|vec[234]|void main/.test(b)) L.push([x.start, x.end, t]); return }
        for (const k in x) if (k !== 'type' && k !== 'start' && k !== 'end') voir(x[k])
      }; voir(this.parse(code)); if (!L.length) return null; let o = '', p = 0; for (const [a, b, t] of L.sort((a, b) => a[0] - b[0])) { o += code.slice(p, a) + t; p = b } return { code: o + code.slice(p), map: null }
    },
  }
}
