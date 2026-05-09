# Guía de Deploy — Sitio Dante Leija

Tu aplicación tiene **3 partes** que se despliegan por separado:

1. **Frontend** (React) — sitio estático
2. **Backend** (FastAPI/Python) — API
3. **Base de Datos** (MongoDB) — usaremos MongoDB Atlas (gratis)

> **Tu dominio**: `danteleija.com`
> Estructura recomendada:
> - `https://danteleija.com` → Frontend
> - `https://api.danteleija.com` → Backend

---

## 0. Antes de empezar — MongoDB Atlas (común a todas las opciones)

1. Crea cuenta en https://www.mongodb.com/cloud/atlas/register
2. Crea un cluster **M0 (Free)** en una región cercana (ej: `us-east-1` o `aws-mexico-central`)
3. En **Database Access** → crea un usuario y contraseña (guárdalos)
4. En **Network Access** → agrega `0.0.0.0/0` (acceso desde cualquier IP) — luego puedes restringir
5. En **Connect** → "Drivers" → copia tu connection string. Se ve así:
   ```
   mongodb+srv://USUARIO:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   Esto será tu `MONGO_URL`.

---

## OPCIÓN A — La más fácil: Vercel + Render + Atlas (recomendada) ⭐

### Frontend en Vercel
1. Entra a https://vercel.com → "Add New" → "Project" → conecta tu repo de GitHub
2. **Root Directory**: `frontend`
3. **Framework Preset**: detecta automáticamente Create React App
4. **Build Command**: `yarn build`
5. **Output Directory**: `build`
6. **Environment Variables**:
   - `REACT_APP_BACKEND_URL` = `https://api.danteleija.com` (o el subdominio que te dará Render al inicio)
7. Deploy → recibes una URL `*.vercel.app`

### Backend en Render
1. Entra a https://render.com → "New" → "Web Service" → conecta tu repo
2. **Root Directory**: `backend`
3. **Runtime**: Python 3
4. **Build Command**: `pip install -r requirements.txt`
5. **Start Command**: `uvicorn server:app --host 0.0.0.0 --port $PORT`
6. **Environment Variables**:
   - `MONGO_URL` = (tu connection string de Atlas)
   - `DB_NAME` = `dante_leija_prod`
   - `CORS_ORIGINS` = `https://danteleija.com,https://www.danteleija.com`
7. Deploy → recibes URL `*.onrender.com`

> ⚠️ Render Free duerme tras 15 min de inactividad (primera petición tarda ~30s). El plan **Starter ($7/mes)** lo mantiene siempre activo.

### Conectar tu dominio danteleija.com

**En tu registrador (GoDaddy / Namecheap / Cloudflare):**

| Registro | Nombre | Valor |
|---|---|---|
| `A` | `@` | `76.76.21.21` *(IP de Vercel — la verás en Vercel → Domains)* |
| `CNAME` | `www` | `cname.vercel-dns.com` |
| `CNAME` | `api` | `tu-app.onrender.com` *(la URL que te dio Render)* |

**En Vercel:** Project → Settings → Domains → añade `danteleija.com` y `www.danteleija.com`
**En Render:** Service → Settings → Custom Domains → añade `api.danteleija.com`

Después actualiza `REACT_APP_BACKEND_URL=https://api.danteleija.com` en Vercel y vuelve a desplegar.

---

## OPCIÓN B — Todo en Railway (muy simple, todo en un lugar)

1. https://railway.app → "New Project" → "Deploy from GitHub"
2. Crea **2 servicios** desde el mismo repo:
   - **Servicio 1 (backend)**: Root `backend`, start `uvicorn server:app --host 0.0.0.0 --port $PORT`
   - **Servicio 2 (frontend)**: Root `frontend`, build `yarn install && yarn build`, start `npx serve -s build -l $PORT`
3. Variables de entorno: las mismas que en Opción A
4. Custom domains: añade `danteleija.com` al frontend, `api.danteleija.com` al backend
5. MongoDB: puedes usar el **plugin MongoDB de Railway** (en lugar de Atlas) si prefieres

---

## OPCIÓN C — Netlify + Fly.io + Atlas

### Frontend en Netlify
- Conecta repo, base directory `frontend`, build `yarn build`, publish `frontend/build`
- Variables de entorno igual que Vercel
- Tu app ya tiene un `frontend/_redirects` (creado por nosotros) para que React Router funcione

### Backend en Fly.io
1. Instala flyctl: https://fly.io/docs/hands-on/install-flyctl/
2. Desde la carpeta `backend`:
   ```bash
   fly launch --name dante-leija-api --region mia
   fly secrets set MONGO_URL="..." DB_NAME="dante_leija_prod" CORS_ORIGINS="https://danteleija.com"
   fly deploy
   ```
   Tu app ya incluye `backend/Dockerfile` y `backend/fly.toml`.

---

## OPCIÓN D — VPS propio con Docker (DigitalOcean / Hetzner / AWS EC2)

1. SSH a tu servidor (Ubuntu 22.04+)
2. Instala Docker + docker-compose
3. Clona tu repo
4. Copia `.env.example` a `.env` y rellena los valores reales
5. Ejecuta:
   ```bash
   docker-compose up -d --build
   ```
6. Configura Nginx + Certbot (Let's Encrypt) para SSL en `danteleija.com`

Archivos incluidos: `docker-compose.yml`, `backend/Dockerfile`, `frontend/Dockerfile`, `nginx.conf.example`.

---

## Variables de entorno — Resumen

### Backend
| Variable | Ejemplo |
|---|---|
| `MONGO_URL` | `mongodb+srv://user:pass@cluster.mongodb.net/...` |
| `DB_NAME` | `dante_leija_prod` |
| `CORS_ORIGINS` | `https://danteleija.com,https://www.danteleija.com` |

### Frontend
| Variable | Ejemplo |
|---|---|
| `REACT_APP_BACKEND_URL` | `https://api.danteleija.com` |

---

## Verificación post-deploy

1. Abrir `https://danteleija.com` → debe cargar el hero con la foto de Dante
2. `https://api.danteleija.com/api/` → debe devolver `{"message":"Dante Leija API","status":"ok"}`
3. Probar formulario de agendar conversación → revisar que el lead aparezca en MongoDB Atlas (Collections → `contact_requests`)
4. Probar descarga del PDF → revisar `leads`

---

## ¿Necesitas ayuda?

- Para acceder a tus contactos/leads guardados, puedes conectarte a MongoDB Atlas y ver las colecciones `contact_requests` y `leads`. O bien puedo crearte una página `/admin` protegida en una siguiente iteración.
- Si algún paso falla, copia el error y avísame por aquí.
