// Compresse les poids (8 octets par sommet) -> public/models/rig/<l|d>-<bloc>.bin
import fs from 'node:fs'
import { MeshoptEncoder as E } from 'meshoptimizer/encoder'
await E.ready; const S = new URL('../../sources/work/rig/', import.meta.url), D = new URL('../../public/models/rig/', import.meta.url); fs.mkdirSync(D, { recursive: true }); let n = 0, k = { l: 0, d: 0 }
for (const f of fs.readdirSync(S)) if (f.endsWith('.raw')) { const b = fs.readFileSync(new URL(f, S)), e = E.encodeVertexBuffer(new Uint8Array(b), b.length / 8, 8); fs.writeFileSync(new URL(f.replace('.raw', '.bin'), D), e); k[f[0]] += e.length; n++ }
console.log(n, 'fichiers ; léger', (k.l / 1e6).toFixed(2), 'Mo, détail', (k.d / 1e6).toFixed(2), 'Mo')
