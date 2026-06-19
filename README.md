# retail-recommender-frontend

Frontend demo en React, Vite y TypeScript para consumir la API FastAPI de
recomendaciones de productos del proyecto `retail-recommender-mlops`.

## Arquitectura

Este repositorio contiene únicamente la interfaz web. El backend, el modelo
item-item, PostgreSQL, el logging de requests y las métricas operativas viven
en el repositorio relacionado `retail-recommender-mlops`.

El frontend:

- consume el backend mediante HTTP;
- no entrena modelos;
- no consulta ni modifica PostgreSQL directamente;
- no consume Vertex AI directamente.

## Requisitos

- Node.js 20 o posterior.
- npm.
- Backend FastAPI ejecutándose en `http://127.0.0.1:8000`.

## Variables de entorno

El archivo `.env.example` documenta la URL esperada del backend:

```text
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Crear el archivo local desde CMD:

```cmd
copy .env.example .env
```

`VITE_API_BASE_URL` se incorpora durante el arranque o build de Vite. Reiniciar
el servidor de desarrollo después de modificarla.

En el entorno local actual también puede usarse:

```text
VITE_API_BASE_URL=/api
```

Con `/api`, Vite usa el proxy definido en `vite.config.ts` y reenvía las
solicitudes a `http://127.0.0.1:8000`. Este modo evita requerir cambios de CORS
en el backend durante desarrollo.

## Instalación

```cmd
npm install
```

## Ejecución local

Primero confirmar que el backend esté disponible y luego ejecutar:

```cmd
npm run dev
```

URL esperada:

```text
http://127.0.0.1:5173
```

## Validación

Lint:

```cmd
npm run lint
```

Build de producción:

```cmd
npm run build
```

El resultado se genera en `dist/`.

## Funcionalidades actuales

- Estado de disponibilidad del backend mediante `/health`.
- Información del artifact mediante `/model-info`.
- Edición de IDs del carrito y cantidad `top_k`.
- Solicitud y visualización de recomendaciones mediante `/recommend`.
- Visualización y refresco de métricas mediante `/metrics/summary`.
- Manejo independiente de errores por sección.

## Flujo de uso

1. Levantar el backend desde `retail-recommender-mlops`.
2. Levantar este frontend con `npm run dev`.
3. Abrir `http://127.0.0.1:5173`.
4. Usar el carrito de prueba `[24852, 21137, 47766]`.
5. Seleccionar **Get recommendations**.
6. Revisar los productos y señales retornadas.
7. Seleccionar **Refresh** para actualizar las métricas.

## Límites actuales

- No hay autenticación ni gestión de usuarios.
- No existe un despliegue productivo.
- El frontend todavía no está integrado en Docker Compose.
- No es un frontend ecommerce completo.
- No accede directamente a PostgreSQL.
- No consume Vertex AI directamente.

## Troubleshooting

### Backend apagado

La interfaz muestra que la API no está disponible o que una sección no pudo
cargar. Verificar:

```cmd
curl http://127.0.0.1:8000/health
```

### `VITE_API_BASE_URL` incorrecto

Confirmar el valor de `.env` y reiniciar `npm run dev`. Para el backend local,
usar la URL directa o `/api` con el proxy de Vite.

### Puerto 5173 ocupado

Vite puede seleccionar otro puerto automáticamente. Revisar la URL mostrada en
la terminal o liberar el puerto antes de iniciar el servidor.

### La API devuelve un error

Revisar el mensaje mostrado en la sección afectada y los logs del backend. Un
fallo de recomendaciones o métricas no bloquea el resto de la interfaz.

### CORS o proxy de Vite

La URL directa `http://127.0.0.1:8000` requiere que el backend permita el origen
del frontend. Si CORS no está configurado, usar:

```text
VITE_API_BASE_URL=/api
```

El proxy solo se aplica durante el desarrollo con Vite; no sustituye la
configuración de red o CORS de un despliegue productivo.

## Repositorio relacionado

**Related repository: `retail-recommender-mlops`**

Contiene FastAPI, el artifact del recomendador, PostgreSQL, logging, métricas,
tests y la configuración Docker del backend.
