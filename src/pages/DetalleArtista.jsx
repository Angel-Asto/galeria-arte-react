import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api.js';
import { obtenerErrores } from '../errores.js';
import FormArtista from '../components/FormArtista.jsx';

    export default function DetalleArtista() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [artista, setArtista] = useState(null);
    const [obras, setObras] = useState([]);
    const [version, setVersion] = useState(0);
    const [errores, setErrores] = useState({});

        useEffect(() => {
        api
        .get(`/artistas/${id}/`)
        .then((res) => setArtista(res.data))
        .catch((error) => setErrores(obtenerErrores(error)));
        api
        .get('/obras/', { params: { artista: id } })
        .then((res) => setObras(res.data))
        .catch((error) => setErrores(obtenerErrores(error)));
    }, [id, version]);

    async function editar(datos) {
        await api.patch(`/artistas/${id}/`, datos);
        setVersion((v) => v + 1);
    }

    async function eliminar() {
        if (!window.confirm('Se eliminarán el artista y TODAS sus obras. ¿Continuar?')) return;
        try {
        await api.delete(`/artistas/${id}/`);
        navigate('/artistas');
        } catch (error) {
        setErrores(obtenerErrores(error));
        }
    }

        if (!artista) return <p>{errores.general ?? 'Cargando...'}</p>;
        return (
        <>
            <h1>{artista.nombre}</h1>
            <p>{artista.biografia}</p>
            <p>{artista.contacto}</p>
            {errores.general && <p className="error">{errores.general}</p>}
            <h2>Obras</h2>
        <ul>
            {obras.map((o) => (
            <li key={o.id}><Link to={`/obras/${o.id}`}>{o.titulo}</Link></li>
            ))}
        </ul>
        <FormArtista key={artista.id} inicial={artista} enviar={editar} />
        <button onClick={eliminar}>Eliminar artista</button>
        </>
    );
    }