import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api.js';
import { obtenerErrores } from '../errores.js';
import FormObra from '../components/formObra.jsx';

export default function Galeria() {
  const [obras, setObras] = useState([]);
  const [artistas, setArtistas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [artista, setArtista] = useState('');
  const [categoria, setCategoria] = useState('');
  const [version, setVersion] = useState(0);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    Promise.all([api.get('/artistas/'), api.get('/categorias/')])
      .then(([resArtistas, resCategorias]) => {
        setArtistas(resArtistas.data);
        setCategorias(resCategorias.data);
      })
      .catch((error) => setErrores(obtenerErrores(error)));
  }, []);

  useEffect(() => {
    api
      .get('/obras/', { params: { artista: artista || undefined, categoria: categoria || undefined } })
      .then((res) => {
        setObras(res.data);
        setErrores({});
      })
      .catch((error) => setErrores(obtenerErrores(error)));
  }, [artista, categoria, version]);

  return (
    <>
      <h1>Galería</h1>
      <div className="filtros">
        <select value={artista} onChange={(e) => setArtista(e.target.value)}>
          <option value="">Todos los artistas</option>
          {artistas.map((a) => <option key={a.id} value={a.id}>{a.nombre}</option>)}
        </select>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Todas las categorías</option>
          {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
        </select>
      </div>
      {errores.general && <p className="error">{errores.general}</p>}
      <div className="grilla">
        {obras.map((obra) => (
          <article key={obra.id} className="tarjeta">
            {obra.imagen && <img src={obra.imagen} alt={obra.titulo} />}
            <h3><Link to={`/obras/${obra.id}`}>{obra.titulo}</Link></h3>
            <p>{obra.artista?.nombre}</p>
            <p>{obra.categoria?.nombre ?? 'Sin categoría'}</p>
          </article>
        ))}
      </div>
      <FormObra artistas={artistas} categorias={categorias} alCrear={() => setVersion((v) => v + 1)} />
    </>
  );
}