/** Lecteur GLB minimal pour les blocs du projet (KHR_mesh_quantization + EXT_meshopt_compression). */
import { MeshoptDecoder } from 'meshoptimizer/decoder'
import { prendre } from './avance'
export interface MailleBloc { nom: string; decalage: [number, number, number]; echelle: number; pos: Uint16Array; nor: Int8Array; etat: Uint16Array; index: Uint16Array | Uint32Array }
let pret: Promise<void> | null = null
function init() { return (pret ??= MeshoptDecoder.ready.then(() => { try { MeshoptDecoder.useWorkers?.(Math.min(4, Math.max(1, (navigator.hardwareConcurrency || 4) - 2))) } catch { /* décodage sur le fil principal */ } })) }
export async function lireGLB(url: string, signal?: AbortSignal): Promise<MailleBloc[]> {
  const [avance] = await Promise.all([prendre(url), init()]), r = avance ? new Response(avance) : await fetch(url, { signal })
  if (!r.ok) throw new Error(r.headers.has('x-hors-connexion') ? 'hors-connexion' : `Modèle indisponible : ${url} (${r.status})`)
  const b = await r.arrayBuffer(), h = new DataView(b)
  if (h.getUint32(0, true) !== 0x46546c67) throw new Error(`Fichier GLB invalide : ${url}`)
  const n = h.getUint32(12, true), g = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 20, n))), bin = new Uint8Array(b, 28 + n)
  const vues: Uint8Array[] = await Promise.all(g.bufferViews.map((v: any) => { const e = v.extensions.EXT_meshopt_compression; return MeshoptDecoder.decodeGltfBufferAsync(e.count, e.byteStride, bin.subarray(e.byteOffset, e.byteOffset + e.byteLength), e.mode, e.filter) }))
  return g.nodes.map((nd: any) => {
    const p = g.meshes[nd.mesh].primitives[0], v = (a: number) => { const x = vues[g.accessors[a].bufferView]; return x.byteOffset % 4 ? x.slice() : x }, ix = g.accessors[p.indices]
    const P = v(p.attributes.POSITION), N = v(p.attributes.NORMAL), E = v(p.attributes._ETAT), I = v(p.indices)
    return { nom: nd.name, decalage: nd.translation, echelle: nd.scale[0], pos: new Uint16Array(P.buffer, P.byteOffset, P.byteLength >> 1), nor: new Int8Array(N.buffer, N.byteOffset, N.byteLength), etat: new Uint16Array(E.buffer, E.byteOffset, E.byteLength >> 1), index: ix.componentType === 5123 ? new Uint16Array(I.buffer, I.byteOffset, I.byteLength >> 1) : new Uint32Array(I.buffer, I.byteOffset, I.byteLength >> 2) }
  })
}
