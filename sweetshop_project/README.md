# Sweet Shop Management System - Minimal Scaffold

This is a minimal ready-to-run scaffold for the **Sweet Shop Management System** assessment.
Stack: **Node.js + Express** (backend), **SQLite** (database), **React (Vite)** (frontend).

## What is included
- Backend API with routes for auth and sweets.
- SQLite DB and migration script.
- Frontend React app to list sweets and show purchase button.
- Basic tests for auth (Jest + Supertest).
- README with setup & GitHub push instructions.

## How to run locally

### 1) Backend
```bash
cd backend
# install
npm install
# migrate (create tables)
npm run migrate
# start (in dev use: npm run dev)
npm start
# server runs at http://localhost:4000
```

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
# Open the Vite URL (usually http://localhost:5173)
```

### 3) Tests
```bash
cd backend
npm test
```

## How to push to GitHub (one-time quick steps)

1. Create a new GitHub repository (e.g., sweetshop-assessment).
2. From your project root:
```bash
git init
git add .
git commit -m "feat: initial scaffold. Co-authored-by: ChatGPT <AI@users.noreply.github.com>"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

**Replace** `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repository name.

## Notes about AI usage
If you used an AI assistant anywhere, please mention it in your README `My AI Usage` section before submitting — per assessment rules.

---

Good luck! If you want, I can:
- Customize this scaffold (add full auth UI, admin pages).
- Create commit history examples and multiple commits showing TDD red/green/refactor.
- Prepare final screenshots and test report.

Tell me what next.