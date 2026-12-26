import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api.js';
import { obtenerErrores } from '../errores.js';

export default function DetalleObra() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [obra, setObra] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [datos, setDatos] = useState({ titulo: '', descripcion: '', categoria: '' });
  const [version, setVersion] = useState(0);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    api
      .get(`/obras/${id}/`)
      .then((res) => {
        setObra(res.data);
        setDatos({
          titulo: res.data.titulo,
          descripcion: res.data.descripcion ?? '',
          categoria: res.data.categoria?.id ?? '',
        });
      })
      .catch((error) => setErrores(obtenerErrores(error)));
    api
      .get('/categorias/')
      .then((res) => setCategorias(res.data))
      .catch((error) => setErrores(obtenerErrores(error)));
  }, [id, version]);

  function cambiar(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  }

  async function guardar(e) {
    e.preventDefault();
    setErrores({});
    try {
      await api.patch(`/obras/${id}/`, { ...datos, categoria: datos.categoria || null });
      setVersion((v) => v + 1);
    } catch (error) {
      setErrores(obtenerErrores(error));
    }
  }

  async function eliminar() {
    if (!window.confirm('¿Eliminar esta obra y sus comentarios?')) return;
    try {
      await api.delete(`/obras/${id}/`);
      navigate('/');
    } catch (error) {
      setErrores(obtenerErrores(error));
    }
  }

  if (!obra) return <p>{errores.general ?? 'Cargando...'}</p>;

  return (
    <>
      <h1>{obra.titulo}</h1>
      {obra.imagen && <img className="detalle" src={obra.imagen} alt={obra.titulo} />}
      <p>{obra.descripcion}</p>
      <p>Artista: {obra.artista?.nombre}</p>
      <p>Categoría: {obra.categoria?.nombre ?? 'Sin categoría'}</p>

      <form onSubmit={guardar}>
        <h2>Editar obra</h2>
        <input name="titulo" maxLength={100} value={datos.titulo} onChange={cambiar} />
        {errores.titulo && <small className="error">{errores.titulo[0]}</small>}
        <textarea name="descripcion" value={datos.descripcion} onChange={cambiar} />
        <select name="categoria" value={datos.categoria} onChange={cambiar}>
          <option value="">Sin categoría</option>
          {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
        </select>
        {errores.general && <p className="error">{errores.general}</p>}
        <button>Guardar cambios</button>
      </form>
      <button onClick={eliminar}>Eliminar obra</button>

      <h2>Comentarios</h2>
      {obra.comentarios.map((c) => (
        <p key={c.id}><strong>{c.autor}:</strong> {c.texto}</p>
      ))}
    </>
  );
}