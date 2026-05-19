# Vacation Management App (Intern Test)

This repository contains a minimal Vacation Management application: a Vue 3 frontend and a Node.js (TypeScript + Express) backend using TypeORM and PostgreSQL.

Quick start (requires Docker, Node.js, npm):

1. Start Postgres with Docker Compose:

```bash
docker-compose up -d
```

2. Backend:

```bash
cd backend
npm install
cp .env.example .env
# edit .env if needed
npm run dev
```

3. Frontend:

```bash
cd frontend
npm install
npm run dev
```

Run tests:

```bash
# backend tests
cd backend
npm test

# frontend tests
cd frontend
npm test
```

Notes: This is a scaffold for the intern test. See `backend/` and `frontend/` for details.

Git / Bitbucket
---------------
To initialize a Git repository and push to Bitbucket (example):

```bash
git init
git add .
git commit -m "Initial scaffold: frontend + backend"
# Create a Bitbucket repo and add remote, e.g.:
git remote add origin git@bitbucket.org:your-team/your-repo.git
git branch -M main
git push -u origin main
```

Replace the remote URL with your Bitbucket repository path.
