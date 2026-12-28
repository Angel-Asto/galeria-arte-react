# Galería de Arte

Aplicación web en React que consume la API REST de Artistas para explorar y administrar obras, artistas, categorías, comentarios y exposiciones.

## Integrantes

- Angel Astorga Torrejón
- Kinerett Castillo Bravo

## Tecnologías

- React con Vite
- React Router
- Axios
- ESLint

## Requisitos

- Node.js (versión LTS)
- Git

## Instalación

```bash
git clone https://github.com/Angel-Asto/galeria-arte-react.git
cd galeria-arte-react
npm install
```

## Ejecución

```bash
npm run dev
```

Abrir en el navegador la dirección que muestra la terminal, normalmente http://localhost:5173.

Para revisar el código con ESLint:

```bash
npm run lint
```

## Funcionalidades

- Galería de obras con filtros por artista y categoría.
- Detalle, creación (con imagen), edición y eliminación de obras.
- Comentarios en cada obra.
- Listado, perfil, creación, edición y eliminación de artistas.
- Creación de categorías.
- Listado y creación de exposiciones.
- Mensajes para errores de validación (400), elementos no encontrados (404) y problemas de red.

## Rutas

| Ruta | Página |
|---|---|
| `/` | Galería |
| `/obras/:id` | Detalle de obra |
| `/artistas` | Artistas y categorías |
| `/artistas/:id` | Perfil de artista |
| `/exposiciones` | Exposiciones |


## Uso de inteligencia artificial

Usamos Claude (Claude Code) en estas partes:

- Generación del código de la conexión con la API, el manejo de errores, los componentes, las páginas y las rutas.
- Ayuda con los comandos de Git para trabajar en equipo.
- Redacción de este README.

## API

URL base: `https://artistas.pythonanywhere.com/api/`
