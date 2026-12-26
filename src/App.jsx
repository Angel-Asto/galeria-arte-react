import { Link, Route, Routes } from 'react-router-dom';
import Galeria from './pages/galeria.jsx';
import DetalleObra from './pages/detalleobra.jsx';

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
        </Routes>
      </main>
    </>
  );
}