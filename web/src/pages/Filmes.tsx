import { useState } from 'react'
import { filmes } from '../dados'
import CartaoFilme from '../components/CartaoFilme'

function normalizar(t: string) {
  return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

export default function Filmes() {
  const [busca, setBusca] = useState('')
  const termo = normalizar(busca.trim())
  const lista = filmes
    .filter((f) => !termo || normalizar(`${f.titulo} ${f.tituloOriginal} ${f.direcao} ${f.ano}`).includes(termo))
    .sort((a, b) => a.ano - b.ano)

  return (
    <>
      <h1 className="titulo-tela">Filmes<span className="ponto">.</span></h1>
      <input
        className="busca"
        type="search"
        placeholder="Buscar por título, direção ou ano"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />
      {lista.length === 0 ? (
        <p className="vazio">Nenhum filme encontrado.</p>
      ) : (
        <div className="grade">
          {lista.map((f) => <CartaoFilme key={f.id} filme={f} />)}
        </div>
      )}
    </>
  )
}
