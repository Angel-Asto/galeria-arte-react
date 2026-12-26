import { Link, Route, Routes } from 'react-router-dom';
import Galeria from './pages/galeria.jsx';
import DetalleObra from './pages/detalleobra.jsx';
import DetalleArtista from './pages/DetalleArtista.jsx';

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">Galería</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Galeria />} />
          <Route path="/obras/:id" element={<DetalleObra />} />
          <Route path="*" element={<p>Página no encontrada.</p>} />
          <Route path="/artistas/:id" element={<DetalleArtista />} />
        </Routes>
      </main>
    </>
  );
}