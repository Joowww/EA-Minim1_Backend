# EA-MINIMO_1 - BACKEND


Este proyecto es el backend Minimo 1 desarrollada en **Node.js + TypeScript** que utiliza **MongoDB** como base de datos.


## Nuevas Funcionalidades - Sistema de Valoraciones

Se ha implementado un sistema de valoraciones que permite a los usuarios puntuar eventos con una puntuación de 1 a 5 estrellas y opcionalmente añadir un comentario.

### Características:

- Los usuarios pueden crear, ver, actualizar y eliminar sus valoraciones
- Cada valoración está asociada a un evento y a un usuario
- Se impide que un usuario valore el mismo evento más de una vez
- Endpoints para obtener estadísticas de valoraciones por evento
- Listado paginado de valoraciones con capacidad de búsqueda
- Sistema simple sin requerir autenticación JWT

### Endpoints principales:

- `POST /api/rating` - Crear una valoración
- `GET /api/rating` - Listar valoraciones (con paginación y búsqueda)
- `GET /api/rating/:id` - Obtener una valoración por ID
- `PATCH /api/rating/:id` - Actualizar una valoración
- `DELETE /api/rating/:id` - Eliminar una valoración
- `GET /api/rating/event/:eventId/stats` - Estadísticas de un evento
- `GET /api/rating/event/:eventId` - Todas las valoraciones de un evento
- `GET /api/rating/user/:userId/event/:eventId` - Valoración específica de usuario

### Ejemplo de uso:

```json
// Crear valoración
POST /api/rating
{
  "event": "507f1f77bcf86cd799439011",
  "user": "507f1f77bcf86cd799439022", 
  "score": 5,
  "comment": "¡Evento increíble!"
}

// Obtener estadísticas
GET /api/rating/event/507f1f77bcf86cd799439011/stats
// Respuesta: {"average": 4.5, "count": 10}

Me he quedado sin tiempo para comprovar las rutas