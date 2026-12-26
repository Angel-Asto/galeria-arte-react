import { Link, Route, Routes } from 'react-router-dom';
import Galeria from './pages/galeria.jsx';
import DetalleObra from './pages/detalleobra.jsx';
import DetalleArtista from './pages/DetalleArtista.jsx';
import Exposiciones from './pages/Exposiciones.jsx';

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Galería</Link>
        <Link to="/artistas">Artistas</Link>{' '}
        <Link to="/exposiciones">Exposiciones</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Galeria />} />
          <Route path="/obras/:id" element={<DetalleObra />} />
          <Route path="*" element={<p>Página no encontrada.</p>} />
          <Route path="/artistas/:id" element={<DetalleArtista />} />
          <Route path="/exposiciones" element={< Exposiciones />} />
          <Route path="*" element={<p>Página no encontrada.</p>} />
        </Routes>
      </main>
    </>
  );
}