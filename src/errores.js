// Convierte un error de Axios en mensajes para mostrar en pantalla
export function obtenerErrores(error) {
  const status = error.response?.status;
  const data = error.response?.data;

  if (!error.response) {
    return { general: 'No se pudo conectar. Revisa tu conexión a internet.' };
  }

  // En el 400 la API responde { campo: ['mensaje'] }
  if (status === 400 && typeof data === 'object') {
    if (data.detail) {
      return { general: 'La solicitud no es válida.' };
    }
    return data;
  }

  if (status === 404) {
    return { general: 'No encontramos lo que buscabas.' };
  }

  return { general: 'Ocurrió un error. Inténtalo de nuevo.' };
}
