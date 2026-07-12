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

## Deploy to Vercel

### 1. Import the GitHub repo

1. Go to [vercel.com/new](https://vercel.com/new).
2. Import **rajneesh-18/Devfolio**.
3. Framework preset: **Next.js** (auto-detected).
4. Root directory: `./` (default).

### 2. Add environment variables

In **Project → Settings → Environment Variables**, add every key from `.env.example` with your production values.

Set `NEXTAUTH_URL` (and `AUTH_URL` if used) to your Vercel URL, e.g. `https://devfolio.vercel.app` (update after first deploy if the domain differs).

Apply variables to **Production**, **Preview**, and **Development**.

### 3. MongoDB Atlas

- Allow Vercel’s dynamic IPs: **Network Access → Add IP Address → Allow Access from Anywhere** (`0.0.0.0/0`), or use Atlas **Vercel integration**.
- Confirm the database user and `devfolio` database name in `MONGODB_URI`.

### 4. OAuth callback URLs

After you know your production domain, add these redirect URIs:

**Google Cloud Console** → OAuth client → Authorized redirect URIs:

```
https://<your-domain>/api/auth/callback/google
```

**GitHub** → OAuth App → Authorization callback URL:

```
https://<your-domain>/api/auth/callback/github
```

Also add `https://<your-domain>` to Google **Authorized JavaScript origins** if required.

### 5. Cloudinary

1. Create an **unsigned** upload preset named `devfolio_unsigned` (or match `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`).
2. Set signing mode to **Unsigned** and allow image uploads.

### 6. Deploy

Click **Deploy**. Vercel runs `next build` automatically.

Verify after deploy:

- `/` — landing page loads
- `/login` — Google/GitHub sign-in works
- `/dashboard` — loads after auth (MongoDB connected)

### CLI deploy (optional)

```bash
npm i -g vercel
vercel login
vercel link
vercel env pull .env.local   # optional: sync env from Vercel
vercel --prod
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
