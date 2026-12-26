import { useState } from 'react';
import api from '../api.js';
import { obtenerErrores } from '../errores.js';

export default function Comentarios({ obra, alCambiar }) {
    const [autor, setAutor] = useState('');
    const [texto, setTexto] = useState('');
    const [errores, setErrores] = useState({});

    async function comentar(e) {
        e.preventDefault();
        setErrores({});
        if (!autor.trim() || !texto.trim()) {
        setErrores({ general: 'Escribe tu nombre y el comentario.' });
        return;
        }
        try {
            await api.post('/comentarios/', { autor, obra: obra.id, texto });
            setTexto('');
            alCambiar();
            } catch (error) {
            setErrores(obtenerErrores(error));
        }
    }

    async function eliminar(id) {
        if (!window.confirm('¿Eliminar este comentario?')) return;
        try {
            await api.delete(`/comentarios/${id}/`);
            alCambiar();
            } catch (error) {
            setErrores(obtenerErrores(error));
        }
    }

    return (
        <>
        <h2>Comentarios</h2>
        {obra.comentarios.map((c) => (
            <p key={c.id}>
                <strong>{c.autor}:</strong> {c.texto} <button onClick={() => eliminar(c.id)}>Eliminar</button>
            </p>
        ))}
        <form onSubmit={comentar}>
            <input placeholder="Tu nombre" maxLength={100} value={autor} onChange={(e) => setAutor(e.target.value)} />
            {errores.autor && <small className="error">{errores.autor[0]}</small>}
            <textarea placeholder="Comentario" value={texto} onChange={(e) => setTexto(e.target.value)} />
            {errores.texto && <small className="error">{errores.texto[0]}</small>}
            {errores.general && <p className="error">{errores.general}</p>}
            <button>Comentar</button>
        </form>
        </>
    );
    }