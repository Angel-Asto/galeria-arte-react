import { useState } from 'react';
import api from '../api.js';
import { obtenerErrores } from '../errores.js';

export default function FormObra({ artistas, categorias, alCrear }) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [artista, setArtista] = useState('');
  const [categoria, setCategoria] = useState('');
  const [imagen, setImagen] = useState(null);
  const [errores, setErrores] = useState({});

  async function guardar(e) {
    e.preventDefault();
    setErrores({});
    const formData = new FormData();
    formData.append('titulo', titulo);
    formData.append('descripcion', descripcion);
    formData.append('artista', artista);
    if (categoria) formData.append('categoria', categoria);
    if (imagen) formData.append('imagen', imagen);
    try {
      await api.post('/obras/', formData);
      e.target.reset();
      setTitulo('');
      setDescripcion('');
      setArtista('');
      setCategoria('');
      setImagen(null);
      alCrear();
    } catch (error) {
      setErrores(obtenerErrores(error));
    }
  }
  return (
    <form onSubmit={guardar}>
      <h2>Nueva obra</h2>
      <input placeholder="Título" maxLength={100} value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      {errores.titulo && <small className="error">{errores.titulo[0]}</small>}
      <textarea placeholder="Descripción" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
      <select value={artista} onChange={(e) => setArtista(e.target.value)}>
        <option value="">Elige un artista</option>
        {artistas.map((a) => <option key={a.id} value={a.id}>{a.nombre}</option>)}
      </select>
      {errores.artista && <small className="error">{errores.artista[0]}</small>}
      <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
        <option value="">Sin categoría</option>
        {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
      </select>
      <input type="file" accept="image/*" onChange={(e) => setImagen(e.target.files[0])} />
      {errores.imagen && <small className="error">{errores.imagen[0]}</small>}
      {errores.general && <p className="error">{errores.general}</p>}
      <button>Guardar obra</button>
    </form>
  );

}