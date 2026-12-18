# TechCruncher API

Express 5 + Mongoose API behind `admin.techcruncher.com`. Entry point: `server.js`.

## Local development

```bash
cp .env.example .env   # MONGO_URI and JWT_SECRET are required
npm install
npm run dev            # nodemon, local machine only
```

`npm run dev` is for a developer's laptop. Never run it, or any dev server, on
a server.

## Production

Deployed by `.github/workflows/deploy.yml`: CI assembles `release/` (runtime
code plus `npm ci --omit=dev`), rsyncs it to the server and reloads the process,
which runs `node server.js` with `NODE_ENV=production`. It listens on
`HOST` (default `127.0.0.1`) and `PORT` (default `7000`); nginx proxies to it.

Keep the environment outside `release/` — the deploy replaces that directory.

| Variable | Notes |
| --- | --- |
| `MONGO_URI`, `JWT_SECRET` | Required; the server exits without them |
| `NODE_ENV`, `HOST`, `PORT`, `JWT_EXPIRE` | Optional |
| `ALLOWED_ORIGINS` | Extra CORS origins, comma separated. Localhost origins are only accepted outside production |
| `SITE_URL`, `FRONTEND_URL`, `SITE_REVALIDATE_URL`, `REVALIDATE_SECRET` | Links in email and on-demand site refresh |
| `CLOUDINARY_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Media uploads |
| `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS`, `MAIL_FROM` | Optional; without them no email is sent |
| `ENABLE_AUTO_NEWS`, `CRON_TIME`, `GEMINI_API_KEY`, `GNEWS_API_KEY` | AI auto-news; runs only with `ENABLE_AUTO_NEWS=true` and both keys |

Create the first admin with `node create-admin.js <email> <password> [name]`.
