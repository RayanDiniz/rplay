import { Link } from 'react-router-dom'
import type { Filme } from '../tipos'
import { duracao } from '../dados'

export default function CartaoFilme({ filme }: { filme: Filme }) {
  return (
    <Link to={`/filmes/${filme.id}`} className="cartao">
      <div className="cartao-capa">
        <img src={filme.capa} alt="" loading="lazy" />
      </div>
      <div className="cartao-texto">
        <strong>{filme.titulo}</strong>
        <span>{filme.ano} · {duracao(filme)}{filme.mudo ? ' · Mudo' : ''}</span>
      </div>
    </Link>
  )
}
