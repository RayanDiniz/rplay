import { Link, useParams } from 'react-router-dom'
import { acharFilme, duracao } from '../dados'

export default function Assistir() {
  const { id } = useParams()
  const filme = acharFilme(id)

  if (!filme) {
    return (
      <p className="vazio">
        Filme não encontrado. <Link to="/filmes">Voltar aos filmes</Link>
      </p>
    )
  }

  return (
    <article className="assistir">
      <video
        key={filme.id}
        className="player"
        src={filme.video}
        poster={filme.capa}
        controls
        preload="metadata"
        playsInline
      />
      <h1>{filme.titulo}</h1>
      <p className="apoio">
        {filme.tituloOriginal !== filme.titulo && <>{filme.tituloOriginal} · </>}
        {filme.ano} · {filme.pais} · {duracao(filme)}{filme.mudo ? ' · Mudo' : ''}
      </p>
      {filme.aviso && <p className="aviso">{filme.aviso}</p>}
      <p>{filme.sinopse}</p>
      <p className="apoio">Direção: {filme.direcao}</p>

      <section className="direitos">
        <h2>Por que este filme pode estar aqui</h2>
        <p>
          <strong>No Brasil:</strong> foi lançado em {filme.ano}. A Lei 9.610, art. 44, protege filmes por 70 anos
          contados a partir do ano seguinte ao lançamento, então ele já está em domínio público.
        </p>
        <p><strong>Nos EUA:</strong> {filme.direitosEUA}</p>
        <p>
          Vídeo e capa vêm do acervo da {filme.acervo}.{' '}
          <a href={filme.fonte} target="_blank" rel="noreferrer">Ver a ficha no acervo</a>
        </p>
      </section>
    </article>
  )
}
