# API REST · Demo (M8 · AE1)

API REST básica con Express que expone los recursos `usuarios` y `productos` (solo lectura), versionada bajo `/api/v1`, e incluye una pequeña interfaz web que consume la API.

## Requisitos

- Node.js 18 o 20
- npm

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev    # con nodemon (recarga automática)
# o
npm start      # con node
```

El servidor queda disponible en `http://localhost:3000`.

## Interfaz web

- `http://localhost:3000/` — home con acceso a Usuarios y Productos.
- `http://localhost:3000/usuarios.html` — listado de usuarios, filtro por nombre y detalle por `:id`.
- `http://localhost:3000/productos.html` — listado de productos y detalle por `:id`.

## Endpoints de la API

| Método | Ruta                     | Descripción                    |
|--------|--------------------------|---------------------------------|
| GET    | /api/v1/usuarios         | Lista de usuarios               |
| GET    | /api/v1/usuarios/:id     | Detalle de un usuario           |
| GET    | /api/v1/productos        | Lista de productos              |
| GET    | /api/v1/productos/:id    | Detalle de un producto          |

### Formato de respuesta

Éxito (200 OK):

```json
{ "ok": true, "data": ... }
```

Error (404 Not Found, cuando `:id` no existe):

```json
{ "ok": false, "mensaje": "Usuario no encontrado" }
```

### URLs de prueba

- http://localhost:3000/api/v1/usuarios
- http://localhost:3000/api/v1/usuarios/2
- http://localhost:3000/api/v1/productos
- http://localhost:3000/api/v1/productos/3
