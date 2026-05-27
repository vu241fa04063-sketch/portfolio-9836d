Backend (Node.js + Express + MongoDB)

Setup

1. Copy `.env.example` to `.env` and fill `MONGODB_URI`.
2. Install dependencies:

```bash
npm install
```

3. Seed database (optional):

```bash
npm run seed
```
cmd /c "where heroku"

4. Run server locally:

```bash
npm run dev
# or
npm start
```

Notes

- If you do not provide a `MONGODB_URI`, the backend will automatically use a file-based fallback stored at `backend/data/projects.json` so the app still works for local testing.

API

- `GET /api/projects` — list projects
- `POST /api/projects` — create project { title, description, link, tech[], image }
