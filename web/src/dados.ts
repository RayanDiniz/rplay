import filmesJson from './data/filmes.json'
import canaisJson from './data/canais.json'
import type { Canal, Filme } from './tipos'

export const filmes = filmesJson as Filme[]
export const canais = canaisJson as Canal[]

export function acharFilme(id: string | undefined): Filme | undefined {
  return filmes.find((f) => f.id === id)
}

export function duracao(f: Filme): string {
  if (!f.duracaoMin) return 'Curta'
  if (f.duracaoMin < 60) return `${f.duracaoMin} min`
  const h = Math.floor(f.duracaoMin / 60)
  const m = f.duracaoMin % 60
  return m ? `${h} h ${m} min` : `${h} h`
}
