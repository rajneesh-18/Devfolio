# Devfolio

A production-ready **Personal Developer Portfolio Builder** built with Next.js 14 (App Router), TypeScript, Tailwind CSS + shadcn/ui, MongoDB/Mongoose, NextAuth v5, Cloudinary, and `@react-pdf/renderer`.

**Live repo:** https://github.com/rajneesh-18/Devfolio

## Features

- **Auth** — Google + GitHub OAuth via NextAuth v5, protected routes via middleware.
- **Landing page** — Linear-inspired dark UI, hero with Three.js + anime.js motion, features, templates, CTAs.
- **Dashboard** — stats cards, quick actions, publish toggle with confetti.
- **Portfolio editor** — 3 templates, section toggles, profile editing, live preview.
- **Projects** — CRUD, Cloudinary uploads, drag-to-reorder, featured toggle.
- **Skills** — Frontend / Backend / Tools with proficiency levels.
- **Experience & education** — work/education timeline.
- **Public portfolio** — `/[username]`, SEO metadata, view tracking.
- **3 templates** — Minimal, Dark Pro, Gradient.
- **Resume PDF** — `/api/resume/[username]`.
- **Analytics** — device, referrer, daily views chart (Recharts).

## Getting started (local)

```bash
git clone https://github.com/rajneesh-18/Devfolio.git
cd Devfolio
npm install
cp .env.example .env.local   # fill in all values
npm run dev
```

Open http://localhost:3000.

### Environment variables

See `.env.example` for the full list. Required keys:

| Variable | Purpose |
|----------|---------|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `NEXTAUTH_SECRET` | Session signing secret (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | App URL (`http://localhost:3000` locally) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | GitHub OAuth |
| `CLOUDINARY_*` | Server-side Cloudinary API |
| `NEXT_PUBLIC_CLOUDINARY_*` | Browser image uploads (unsigned preset) |

## Deploy to Netlify

Netlify detects Next.js automatically (OpenNext adapter). This repo includes `netlify.toml` and `.nvmrc` (Node 20).

### 1. Push and import the GitHub repo

1. Push your latest code to GitHub (`https://github.com/rajneesh-18/Devfolio`).
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Choose **GitHub** and select **Devfolio**.
4. Build settings (usually auto-filled from `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Node version:** `20`

### 2. Add environment variables

In **Site configuration → Environment variables**, add every key from `.env.example` with production values.

After the first deploy, set these to your Netlify URL (e.g. `https://your-site.netlify.app`):

- `NEXTAUTH_URL`
- `AUTH_URL` (same value)

Scopes: **Production** (and **Deploy Previews** if you want OAuth on preview URLs).

### 3. MongoDB Atlas

- Allow Netlify’s outbound IPs: **Network Access → Add IP Address → Allow Access from Anywhere** (`0.0.0.0/0`).
- Confirm the database user and `devfolio` database name in `MONGODB_URI`.

### 4. OAuth callback URLs

After you know your Netlify domain, add these redirect URIs:

**Google Cloud Console** → OAuth client → Authorized redirect URIs:

```
https://<your-site>.netlify.app/api/auth/callback/google
```

**GitHub** → OAuth App → Authorization callback URL:

```
https://<your-site>.netlify.app/api/auth/callback/github
```

Also add `https://<your-site>.netlify.app` to Google **Authorized JavaScript origins**.

If you later attach a custom domain, add matching callback URLs for that domain too.

### 5. Cloudinary

1. Create an **unsigned** upload preset named `devfolio_unsigned` (or match `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`).
2. Set signing mode to **Unsigned** and allow image uploads.

### 6. Deploy

Click **Deploy site**. Netlify runs `npm run build` and serves the Next.js app (SSR, API routes, middleware).

Verify after deploy:

- `/` — landing page loads
- `/login` — Google/GitHub sign-in works
- `/dashboard` — loads after auth (MongoDB connected)

### CLI deploy (optional)

```bash
npm i -g netlify-cli
netlify login
netlify init          # link the site (or netlify link)
netlify env:import .env.local   # optional: sync env vars
netlify deploy --prod
```

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # production server
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Notes

- OAuth users are created on first sign-in with an auto-generated unique `username`.
- Drag-and-drop uses `@hello-pangea/dnd`.
- SEO uses App Router `generateMetadata`.
- `.env.local` is gitignored — never commit secrets.
