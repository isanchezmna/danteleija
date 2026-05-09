# Sitio Web Dante Leija — Psicólogo Clínico

Sitio profesional con dos rutas: terapia personal (online o presencial Monterrey) y servicios empresariales (CEO Learning).

## Stack

- **Frontend**: React 19 + React Router + Tailwind + shadcn/ui
- **Backend**: FastAPI + Motor (MongoDB async)
- **Base de datos**: MongoDB

## Desarrollo local

```bash
# Backend
cd backend
cp .env.example .env  # rellena MONGO_URL
pip install -r requirements.txt
uvicorn server:app --reload --port 8001

# Frontend
cd frontend
cp .env.example .env  # ajusta REACT_APP_BACKEND_URL
yarn install
yarn start
```

## Deploy a producción

Ver **[DEPLOYMENT.md](./DEPLOYMENT.md)** para instrucciones detalladas de:
- Vercel + Render + MongoDB Atlas (recomendado)
- Railway (todo en uno)
- Netlify + Fly.io
- VPS propio con Docker

## Estructura

```
.
├── backend/
│   ├── server.py              # FastAPI app
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── Procfile               # para Heroku/Railway
│   ├── fly.toml               # para Fly.io
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/             # Home, Persona, Empresa
│   │   ├── components/        # Navbar, Footer, ContactDialog, LeadCaptureDialog
│   │   └── lib/api.js
│   ├── public/_redirects      # SPA fallback (Netlify)
│   ├── vercel.json            # SPA fallback (Vercel)
│   ├── Dockerfile
│   └── .env.example
├── docker-compose.yml         # VPS / self-hosted
├── nginx.conf.example         # VPS reverse proxy
├── render.yaml                # Render blueprint
└── DEPLOYMENT.md
```

## Endpoints de API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/` | Healthcheck |
| POST | `/api/contact` | Crear solicitud de contacto (audience: persona\|empresa) |
| GET | `/api/contact` | Listar solicitudes |
| POST | `/api/lead` | Crear lead (regalo PDF) |
| GET | `/api/lead` | Listar leads |
