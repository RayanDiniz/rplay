import { useState } from 'react'
import { canais } from '../dados'
import type { Canal } from '../tipos'

export default function AoVivo() {
  const [aberto, setAberto] = useState<Canal | null>(null)

  return (
    <>
      <h1 className="titulo-tela">Ao vivo<span className="ponto">.</span></h1>
      <p className="apoio">
        Só entram aqui canais que oferecem a própria transmissão de graça, pelo site oficial ou pelo canal oficial no YouTube.
      </p>

      {aberto?.tipo === 'youtube' && aberto.canalYoutube && (
        <div className="player-moldura">
          <iframe
            title={aberto.nome}
            src={`https://www.youtube-nocookie.com/embed/live_stream?channel=${encodeURIComponent(aberto.canalYoutube)}&autoplay=1`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
          <button className="botao" onClick={() => setAberto(null)}>Fechar</button>
        </div>
      )}

      <div className="lista-canais">
        {canais.map((c) => (
          <div className="canal" key={c.id}>
            <div>
              <strong>{c.nome}</strong>
              <p className="apoio">{c.descricao}</p>
            </div>
            {c.tipo === 'youtube' ? (
              <button className="botao botao-principal" onClick={() => setAberto(c)}>Assistir</button>
            ) : (
              <a className="botao botao-principal" href={c.url} target="_blank" rel="noreferrer">Abrir no site oficial</a>
            )}
          </div>
        ))}
      </div>
    </>
  )
}
