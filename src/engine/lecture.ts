/** Horloge commune des lecteurs : position, vitesse, sens, boucle, image par image. */
export interface Partie { nom: string; de: number; a: number; texte?: string }
export interface Lecture { u: number; vitesse: number; sens: 1 | -1; boucle: boolean; lecture: boolean; readonly phase: number; on(f: () => void): () => void; aller(u: number): void; image_(pas: 1 | -1): void; jouer(): void; pause(): void; arreter(): void; basculer(): void }
