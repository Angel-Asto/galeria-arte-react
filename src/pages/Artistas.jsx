import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from '../api.js';
import { obtenerErrores } from "../errores.js";
import FormArtistas from "../components/FormArtista.jsx";


export default function Artistas(){
    const [artistas, setArtistas] = useState([]);
    const[version,setVersion] = useState(0);
    const [categoria,setCategoria] = useState('');
    const [mensaje,setMensaje] = useState('');
    const [errores,setErrores] = useEffect ({});


    useEffect(() => {
    api
        .get('/artistas/')
        .then((res) => setArtistas(res.data))
        .catch((error) => setErrores(obtenerErrores(error)));
    } , [version]);

    async function crearArtista(datos) {
        await api.post('/artistas/', datos);
        setVersion((v) => v + 1);
    }

    async function crearCategoria(e) {
        e.preventDefault();
        setErrores({});
        setMensaje('');
        try {
            await api.post('/categorias/', { nombre: categoria });
            setCategoria('');
            setMensaje('Categoría creada.');
            } catch (error) {
            setErrores(obtenerErrores(error));
        }
    }
    return (
        <>
        <h1>Artistas</h1>
        <ul>
            {artistas.map((a) => (
            <li key={a.id}><Link to={`/artistas/${a.id}`}>{a.nombre}</Link></li>
            ))}
        </ul>
        <FormArtista enviar={crearArtista} />
            <form onSubmit={crearCategoria}>
                <h2>Nueva categoría</h2>
                <input placeholder="Nombre" value={categoria} onChange={(e) => setCategoria(e.target.value)} />
                {errores.nombre && <small className="error">{errores.nombre[0]}</small>}
                {errores.general && <p className="error">{errores.general}</p>}
                {mensaje && <p>{mensaje}</p>}
                <button>Crear categoría</button>
            </form>
        </>
    );
}








