# Mini proyecto: lista de tareas con Spring Boot + Angular

## Requisitos
- JDK 21 y Maven 3.9 o superior
- Node 24.15+ (o 22.22.3+) y npm

## Cómo viaja una petición
Navegador -> Angular (localhost:4200) -> proxy -> Spring Boot (localhost:8080)

## Paso 1. El modelo (Tarea.java)
Un `record` con `id` y `titulo`. Spring lo convierte a JSON automáticamente.

## Paso 2. El controlador (TareaController.java)
| Método | Ruta | Qué hace |
|---|---|---|
| GET | /api/tareas | Lista las tareas |
| POST | /api/tareas | Crea una tarea |
| DELETE | /api/tareas/{id} | Borra una tarea |

- `@RestController`: las respuestas salen como JSON.
- `@RequestBody`: convierte el JSON recibido en un objeto Java.
- `@PathVariable`: toma el `id` de la URL.

Los datos se guardan en memoria: se pierden al reiniciar.

## Paso 3. Arrancar el backend
    cd backend
    mvn spring-boot:run

Abre http://localhost:8080/api/tareas. Debes ver `[]`.

## Paso 4. Activar HttpClient (app.config.ts)
`provideHttpClient()` permite que Angular haga peticiones HTTP.

## Paso 5. El proxy (proxy.conf.json y angular.json)
Todo lo que empiece por `/api` se reenvía al puerto 8080. El navegador solo habla
con el 4200, así que en desarrollo no necesitas configurar CORS.

## Paso 6. El servicio (tarea.service.ts)
Reúne las llamadas HTTP. Cada método corresponde a un endpoint del controlador.
La interfaz `Tarea` tiene los mismos campos que el record de Java.

## Paso 7. El componente (app.ts y app.html)
`subscribe` envía la petición y recibe la respuesta. La lista se guarda en un
`signal`, y la pantalla se actualiza cuando cambia.

## Paso 8. Arrancar el frontend
En otra terminal, con el backend encendido:

    cd frontend
    npm install
    npm start

Abre http://localhost:4200, agrega una tarea y bórrala.

## Si algo falla
| Síntoma | Causa probable |
|---|---|
| "No se pudo conectar con el backend" | Spring Boot no está corriendo en el 8080 |
| 404 en /api/tareas | El controlador está fuera del paquete `com.ejemplo.tareas` |
| El proxy no actúa | Falta reiniciar `npm start` |
