/** Filet de sécurité : une erreur d'affichage n'efface jamais les données de l'utilisateur. */
import { Component, type ReactNode } from 'react'
export class Limite extends Component<{ children: ReactNode; cle: string }, { e: Error | null }> {
  state = { e: null as Error | null }
  static getDerivedStateFromError(e: Error) { return { e } }
  componentDidUpdate(p: { cle: string }) { if (p.cle !== this.props.cle && this.state.e) this.setState({ e: null }) }
  render() { return this.state.e ? <main className="grid min-h-dvh place-items-center p-6"><div className="max-w-md text-center"><h1 className="text-xl font-semibold">Un problème est survenu</h1><p className="mt-2 text-doux">La page n’a pas pu s’afficher. Vos favoris, notes et réglages sont conservés sur cet appareil.</p><p className="mt-3 rounded-xl bg-creux p-3 text-left font-mono text-xs break-words text-doux">{this.state.e.message}</p><div className="mt-5 flex justify-center gap-2"><button type="button" onClick={() => location.reload()} className="min-h-11 rounded-xl bg-plein px-5 text-sm font-medium text-white">Recharger</button><a href="/" className="grid min-h-11 place-items-center rounded-xl px-4 text-sm font-medium text-doux">Accueil</a></div></div></main> : this.props.children }
}
