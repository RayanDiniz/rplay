import { Link } from 'react-router-dom'
import { canais, filmes } from '../dados'
import CartaoFilme from '../components/CartaoFilme'

export default function Inicio() {
  const destaque = filmes.find((f) => f.id === 'o-grande-roubo-do-trem') ?? filmes[0]
  return (
    <>
      <section className="destaque">
        <img src={destaque.capa} alt="" className="destaque-fundo" />
        <div className="destaque-texto">
          <span className="etiqueta">Em destaque</span>
          <h1>{destaque.titulo}</h1>
          <p>{destaque.sinopse}</p>
          <Link to={`/filmes/${destaque.id}`} className="botao botao-principal">Assistir</Link>
        </div>
      </section>

      <section>
        <div className="secao-topo">
          <h2>Clássicos em domínio público<span className="ponto">.</span></h2>
          <Link to="/filmes">Ver todos</Link>
        </div>
        <div className="fileira">
          {filmes.map((f) => <CartaoFilme key={f.id} filme={f} />)}
        </div>
      </section>

      <section>
        <div className="secao-topo">
          <h2>Ao vivo<span className="ponto">.</span></h2>
          <Link to="/ao-vivo">Ver canais</Link>
        </div>
        <p className="apoio">{canais.length} {canais.length === 1 ? 'canal oficial e gratuito' : 'canais oficiais e gratuitos'} por enquanto.</p>
      </section>
    </>
  )
}
