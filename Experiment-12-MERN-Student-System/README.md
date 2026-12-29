# Experiment 12: Student Management System Using MERN, Docker and Render (Value Added)

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Build a full-stack Student Management System using React (Vite), Express.js, and MongoDB, containerize it with Docker, and deploy it on Render.

## Project Structure
```text
Experiment-12-MERN-Student-System/
├── backend/
│   ├── models/Student.js
│   ├── .dockerignore
│   ├── .env.example
│   ├── .gitignore
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── services/studentService.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── .env.example
│   ├── .gitignore
│   ├── Dockerfile
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── docker-compose.yml
└── README.md
```

## Steps to Run Locally (Two Terminals)
### 1. Backend
```bash
cd Experiment-12-MERN-Student-System/backend
npm install
# Copy .env.example to .env and configure MONGODB_URI
npm run dev
```
### 2. Frontend
```bash
cd Experiment-12-MERN-Student-System/frontend
npm install
# Copy .env.example to .env (VITE_API_BASE_URL=http://localhost:5000)
npm run dev
```
Open `http://localhost:5173`.

## Run with Docker Compose
Generate `package-lock.json` inside `backend/` and `frontend/` via `npm install`, then:
```bash
cd Experiment-12-MERN-Student-System
docker compose up --build
```
- Frontend: `http://localhost:8080`
- Backend API: `http://localhost:5000/api/students`
- Health check: `http://localhost:5000/health`

## Deploy on Render
1. **Backend (Web Service)**
   - Root Directory: `Experiment-12-MERN-Student-System/backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: `MONGODB_URI`, `CLIENT_ORIGIN` (your frontend Render URL), `PORT` (provided by Render)
2. **Frontend (Static Site)**
   - Root Directory: `Experiment-12-MERN-Student-System/frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Environment Variable: `VITE_API_BASE_URL` (your deployed backend Render URL)
3. Update backend `CLIENT_ORIGIN` to the deployed frontend URL and verify adding/deleting a student persists after page refresh.

## Result
A full-stack MERN Student Management System with Docker configuration and Render deployment instructions was created with separate backend and frontend layers, CORS protection, and environment-based configuration.

## Screenshot
Save screenshots of the running UI, API verification (`/health`, `/api/students`), and deployment verification in `../output/Experiment-12.png`.
