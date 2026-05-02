# AI Aerial Intelligence Dashboard

Revolutionizing Autonomous Aerial Intelligence — a comprehensive drone monitoring and control dashboard with AI-powered features.

## Quick Start

1. Backend (Flask): create a virtual environment, install Python deps, then run the server.
2. Frontend (React + Vite): install npm deps and run the dev server.

## Packages

**Frontend (root `package.json`)**
- **Dependencies:**
	- react: ^18.2.0
	- react-dom: ^18.2.0
	- react-router-dom: ^6.20.0
	- recharts: ^2.10.0
	- lucide-react: ^0.294.0
	- framer-motion: ^10.16.0
	- i18next: ^23.7.0
	- react-i18next: ^13.5.0
	- date-fns: ^2.30.0
- **DevDependencies:**
	- @types/node, @types/react, @types/react-dom
	- @vitejs/plugin-react: ^4.2.1
	- typescript: ^5.2.2
	- vite: ^5.0.8

**Backend (Flask) (`backend-flask/requirements.txt`)**
- Flask==3.1.0
- flask-cors==5.0.0
- Flask-SQLAlchemy==3.1.1
- python-dotenv==1.0.1
- PyJWT==2.10.1
- bcrypt==4.2.1

**Deprecated Node backend**: `backend/package.json` is left in the repo but marked deprecated — use the Flask backend instead.

## Environment variables

Create or edit `backend-flask/.env` with:

- `FLASK_ENV` (development)
- `PORT` (default 5000)
- `CLIENT_ORIGIN` (set to your Vite frontend origin, e.g. http://localhost:5173)
- `JWT_SECRET` (a long secret string)
- `SQLALCHEMY_DATABASE_URI` (defaults to `sqlite:///app.db`)
- `BOOTSTRAP_ADMIN_EMAIL` (optional admin seed email)
- `BOOTSTRAP_ADMIN_PASSWORD` (optional admin seed password)

## Run commands

Open two terminals (backend and frontend).

1) Backend (Flask)

```bash
cd backend-flask
# optional: create venv
python -m venv .venv
# Windows
.\.venv\Scripts\activate
pip install -r requirements.txt
python run.py
```

The backend will run on `http://localhost:5000` (health endpoint: `/health`). The Flask backend uses SQLite by default (`app.db`) unless you set a different `SQLALCHEMY_DATABASE_URI`.

2) Frontend (Vite + React)

```bash
cd .
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` by default. Vite proxies `/api` to the backend (`http://localhost:5000`) during development — do not hardcode backend URLs in the frontend.

## Notes & Troubleshooting

- If the frontend shows `Failed to fetch` on register/login, ensure:
	- Flask is running on port 5000
	- `CLIENT_ORIGIN` in `backend-flask/.env` matches your frontend origin (http://localhost:5173)
	- You restarted Flask after editing `.env`
- The Node `backend/` is deprecated; the active backend is `backend-flask/`.
- To create an admin automatically, set `BOOTSTRAP_ADMIN_EMAIL` and `BOOTSTRAP_ADMIN_PASSWORD` in `backend-flask/.env` before first run.

## API Endpoints (used by frontend)

- POST `/api/auth/register` — create user (returns `token` + `user`)
- POST `/api/auth/login` — login (returns `token` + `user`)
- GET `/api/me` — returns authenticated user details (requires `Authorization: Bearer <token>`)

---

If you'd like, I can also add a small `make`/PowerShell script to start both backend and frontend together.
