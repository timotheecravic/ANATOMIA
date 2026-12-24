/** Message clair quand un contenu ne peut pas être chargé, avec ou sans connexion. */
export const panne = (quoi: string) => navigator.onLine ? `Impossible de charger ${quoi}. Vérifiez votre connexion, puis réessayez.` : `Hors connexion, impossible de charger ${quoi}. Une fois connecté, téléchargez ce contenu dans les paramètres.`
