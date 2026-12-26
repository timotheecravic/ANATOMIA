/** Départ vers une autre adresse : le navigateur interrompt alors les téléchargements en cours, ce qui n'est pas une panne. */
let depart = -1e9
if (typeof addEventListener === 'function') addEventListener('beforeunload', () => { depart = performance.now() })
/** Vrai juste après une demande de départ ; faux de nouveau si la page est finalement restée. */
export const onPart = () => performance.now() - depart < 5000
/** Signale une vraie panne dans la console, et se tait si la page est en train d'être quittée. */
export const signaler = (e: unknown) => { if (!onPart()) console.error(e) }
