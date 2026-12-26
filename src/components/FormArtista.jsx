import { useState } from "react";
import {obtenerErrores} from "../errores.js";

export default function FormArtistas({ inicial, enviar }){
    const [datos, setDatos] = useState({
        nombre: inicial?.nombre ??'',
        biografia:inicial?.biografia??'',
        contacto:inicial?.contacto??'',
    });
    const [errores,setErrores] = useState({});

    function cambiar(e){
        setDatos({...datos,[e.target.name]: e.target.value});
    }

    async function guardar(e) {
        e.preventDefault();
        setErrores({});
        if (datos.contacto && !/^\S+@\S+\.\S+$/.test(datos.contacto)) {
            setErrores({ contacto: ['Escribe un correo válido.'] });
            return;
        
    }
        try {
        await enviar(datos);
        if (!inicial) setDatos({ nombre: '', biografia: '', contacto: '' });
        } catch (error) {
        setErrores(obtenerErrores(error));
        }
    } 
    
        return (
        <form noValidate onSubmit={guardar}>
            <h2>{inicial ? 'Editar artista' : 'Nuevo artista'}</h2>
            <input name="nombre" placeholder="Nombre" maxLength={100} value={datos.nombre} onChange={cambiar} />
            {errores.nombre && <small className="error">{errores.nombre[0]}</small>}
            <textarea name="biografia" placeholder="Biografía" value={datos.biografia} onChange={cambiar} />
            <input name="contacto" type="email" placeholder="Correo" value={datos.contacto} onChange={cambiar} />
            {errores.contacto && <small className="error">{errores.contacto[0]}</small>}
            {errores.general && <p className="error">{errores.general}</p>}
            <button>Guardar</button>
        </form>
    );
    

}                                                                                                                                                                                 