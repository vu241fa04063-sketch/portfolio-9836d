Full-stack Portfolio (Node.js + Express + MongoDB + Vanilla Frontend)

Structure

- `backend/` — Express API, Mongoose models, seed script
- `frontend/` — static HTML, CSS, JS served by Express

Quick start (local)

1. Install Node.js (v16+ recommended)
2. Setup backend env: copy `backend/.env.example` to `backend/.env` and fill `MONGODB_URI`.
3. Install backend deps:

```bash
cd backend
npm install
```

4. Seed DB (optional):

```bash
npm run seed
```

5. Run server:

```bash
npm run dev
```

6. Open `http://localhost:5000` in your browser.

Deploy

- Backend + static frontend: host on Heroku or Render. Set `MONGODB_URI` in the platform's env.
- Alternatively, deploy frontend to Vercel/Netlify and backend to Heroku; update frontend fetch URLs accordingly.

Heroku Quick Deploy (automatic install & start)

1. Install the Heroku CLI and log in: `heroku login`
2. From the repo root run:

```bash
git init
git add .
git commit -m "Initial commit"
heroku create
git push heroku main
```

Notes

- If you do not provide a `MONGODB_URI`, the app will use a file-based fallback at `backend/data/projects.json`. On Heroku the filesystem is ephemeral — this fallback won't persist across dyno restarts. For persistent storage, create a MongoDB Atlas cluster and set `MONGODB_URI` on the Heroku app:

```bash
heroku config:set MONGODB_URI="your-connection-string"
heroku restart
```

Would you like me to attempt creating a Heroku app and pushing the code now from this machine?