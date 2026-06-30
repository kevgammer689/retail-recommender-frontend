# retail-recommender-frontend

Demo local en React, Vite y TypeScript para consumir la API FastAPI de
`retail-recommender-mlops`.

## Experiencia

- **Productos:** catálogo local de 65 productos con imágenes y filtros por
  categoría.
- **Carrito:** productos seleccionados y hasta tres recomendaciones del modelo.
- **Métricas:** estado del backend, información del artifact y métricas
  operativas.
- Las imágenes viven en `public/product-images/` y sus licencias están
  documentadas en `public/product-images/ATTRIBUTIONS.md`.
- Los productos sin fotografía específica usan placeholders SVG reutilizables
  por categoría en `public/product-images/placeholders/`.
- El catálogo demo está definido en `src/data/sampleProducts.ts` y la UI visible
  está traducida al español para demo técnica.

El frontend no entrena modelos ni accede directamente a PostgreSQL.

## Ejecución local

Requiere Node.js 20 o posterior y el backend disponible en
`http://127.0.0.1:8000`.

```cmd
copy .env.example .env
npm install
npm run dev
```

La interfaz queda disponible en `http://127.0.0.1:5173`.

`VITE_API_BASE_URL` puede apuntar directamente al backend o usar `/api` para el
proxy local definido en `vite.config.ts`.

## Validación

```cmd
npm run lint
npm run build
```

## Límites actuales

- No hay autenticación ni gestión de usuarios.
- No existe despliegue productivo.
- El frontend no está integrado en Docker Compose.
- No consume Vertex AI directamente.
