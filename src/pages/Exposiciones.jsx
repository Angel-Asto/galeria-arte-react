import { useEffect, useState } from 'react';
import api from '../api.js';
import { obtenerErrores } from '../errores.js';

const vacio = { titulo: '', descripcion: '', fecha_inicio: '', fecha_fin: '', obras: [] };

export default function Exposiciones() {
    const [exposiciones, setExposiciones] = useState([]);
    const [obras, setObras] = useState([]);
    const [datos, setDatos] = useState(vacio);
    const [version, setVersion] = useState(0);
    const [errores, setErrores] = useState({});

    useEffect(() => {
        api
            .get('/exposiciones/')
            .then((res) => setExposiciones(res.data))
            .catch((error) => setErrores(obtenerErrores(error)));
        api
            .get('/obras/')
            .then((res) => setObras(res.data))
            .catch((error) => setErrores(obtenerErrores(error)));
    }, [version]);

    function cambiar(e) {
        setDatos({ ...datos, [e.target.name]: e.target.value });
    }

    function marcarObra(id) {
        const elegidas = datos.obras.includes(id)
        ? datos.obras.filter((o) => o !== id)
        : [...datos.obras, id];
        setDatos({ ...datos, obras: elegidas });
    }

    async function guardar(e) {
        e.preventDefault();
        setErrores({});
        if (datos.fecha_inicio && datos.fecha_fin && datos.fecha_fin < datos.fecha_inicio) {
        setErrores({ fecha_fin: ['La fecha de término no puede ser anterior a la de inicio.'] });
        return;
        }
        try {
        await api.post('/exposiciones/', datos);
        setDatos(vacio);
        setVersion((v) => v + 1);
        } catch (error) {
        setErrores(obtenerErrores(error));
        }
    }

    return (
        <>
        <h1>Exposiciones</h1>
        {exposiciones.map((expo) => (
            <article key={expo.id} className="tarjeta">
            <h3>{expo.titulo}</h3>
            <p>{expo.fecha_inicio} a {expo.fecha_fin}</p>
            <p>Obras: {expo.obras.map((o) => o.titulo).join(', ')}</p>
            </article>
        ))}
        <form onSubmit={guardar}>
            <h2>Nueva exposición</h2>
            <input name="titulo" placeholder="Título" maxLength={100} value={datos.titulo} onChange={cambiar} />
            {errores.titulo && <small className="error">{errores.titulo[0]}</small>}
            <textarea name="descripcion" placeholder="Descripción" value={datos.descripcion} onChange={cambiar} />
            <label>Inicio <input type="date" name="fecha_inicio" value={datos.fecha_inicio} onChange={cambiar} /></label>
            {errores.fecha_inicio && <small className="error">{errores.fecha_inicio[0]}</small>}
            <label>Término <input type="date" name="fecha_fin" value={datos.fecha_fin} onChange={cambiar} /></label>
            {errores.fecha_fin && <small className="error">{errores.fecha_fin[0]}</small>}
            <fieldset>
            <legend>Obras</legend>
            {obras.map((o) => (
                <label key={o.id}>
                <input type="checkbox" checked={datos.obras.includes(o.id)} onChange={() => marcarObra(o.id)} />
                {o.titulo}
                <br />
                </label>
            ))}
            </fieldset>
            {errores.obras && <small className="error">{errores.obras[0]}</small>}
            {errores.general && <p className="error">{errores.general}</p>}
            <button>Crear exposición</button>
        </form>
        </>
    );
    }