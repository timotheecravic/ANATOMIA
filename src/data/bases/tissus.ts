/** Les quatre familles de tissus : un nom, une couleur et une leçon, partout les mêmes. */
export type Tissu = 'epithelial' | 'musculaire' | 'nerveux' | 'conjonctif'
export const TISSUS: Record<Tissu, { nom: string; col: string; lecon: string; role: string }> = {
  epithelial: { nom: 'Tissu épithélial', col: '#D9668F', lecon: 'epithelium', role: 'couvre, tapisse et fabrique' },
  musculaire: { nom: 'Tissu musculaire', col: '#C2483F', lecon: 'trois-muscles', role: 'se contracte' },
  nerveux: { nom: 'Tissu nerveux', col: '#5B79D6', lecon: 'tissu-nerveux', role: 'reçoit et envoie des messages' },
  conjonctif: { nom: 'Tissu conjonctif', col: '#D19A2A', lecon: 'conjonctif', role: 'soutient, relie, remplit et nourrit' },
}
export const TEINTE = Object.fromEntries(Object.entries(TISSUS).map(([k, x]) => [k, x.col])) as Record<Tissu, string>
