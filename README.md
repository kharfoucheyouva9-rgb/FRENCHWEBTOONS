WeebFR - Starter MVP (Frontend + Backend)
========================================
Contenu:
  - backend/ : Node.js Express server (uploads, simple JSON "database")
  - frontend/: React (Vite) single-page app (Home, Reader, Upload)
Quick start (dev):
  1) Install backend deps:
     cd backend
     npm install
     npm run dev
     # server runs on http://localhost:4000
  2) Install frontend deps:
     cd frontend
     npm install
     npm run dev
     # vite dev server runs on http://localhost:5173 (it will proxy /api to backend)
Notes:
  - This is a minimal MVP scaffold meant to be extended:
    * Replace JSON storage with real DB (Postgres + Prisma recommended)
    * Replace local uploads with S3 + CDN
    * Add authentication, payments, moderation, and other production features
