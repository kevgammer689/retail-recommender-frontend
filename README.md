# Retail Recommender Frontend

React + Vite + TypeScript interface for the local retail recommender API.

## Requirements

- Node.js 20 or newer
- FastAPI backend running at `http://127.0.0.1:8000`

## Local development

```bash
npm install
npm run dev
```

The committed `.env.example` documents the direct backend URL. Local
development uses `.env` with `/api` so Vite can proxy requests to FastAPI
without requiring backend CORS changes.

## Validation

```bash
npm run lint
npm run build
```
