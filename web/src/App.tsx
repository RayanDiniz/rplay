import { NavLink, Route, Routes } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Filmes from './pages/Filmes'
import Assistir from './pages/Assistir'
import AoVivo from './pages/AoVivo'
import Fontes from './pages/Fontes'

export default function App() {
  return (
    <>
      <header className="topo">
        <NavLink to="/" className="marca" aria-label="RPlay, início">
          RPlay<span className="ponto">.</span>
        </NavLink>
        <nav className="menu">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/filmes">Filmes</NavLink>
          <NavLink to="/ao-vivo">Ao vivo</NavLink>
          <NavLink to="/fontes">Fontes</NavLink>
        </nav>
      </header>
      <main className="conteudo">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/filmes" element={<Filmes />} />
          <Route path="/filmes/:id" element={<Assistir />} />
          <Route path="/ao-vivo" element={<AoVivo />} />
          <Route path="/fontes" element={<Fontes />} />
          <Route path="*" element={<p className="vazio">Página não encontrada.</p>} />
        </Routes>
      </main>
      <footer className="rodape">
        Só conteúdo em domínio público ou de transmissão oficial e gratuita. <NavLink to="/fontes">Veja as fontes</NavLink>.
      </footer>
    </>
  )
}
