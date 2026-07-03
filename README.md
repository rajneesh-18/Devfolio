# Devfolio

A production-ready **Personal Developer Portfolio Builder** built with Next.js 14 (App Router), TypeScript, Tailwind CSS + shadcn/ui, MongoDB/Mongoose, NextAuth v5, Cloudinary, and `@react-pdf/renderer`.

## Features

- **Auth** — Google + GitHub OAuth via NextAuth v5, protected routes via middleware.
- **Landing page** — hero, features grid, template previews, CTAs, fully responsive.
- **Dashboard** — stats cards (views, projects, skills, experience), quick actions, publish toggle.
- **Portfolio editor** — pick from 3 templates, toggle sections, edit profile, live preview, save via Server Actions.
- **Projects** — full CRUD, Cloudinary image upload, tech-stack tags, GitHub/live URLs, drag-to-reorder, featured toggle.
- **Skills** — grouped by category (Frontend/Backend/Tools) with proficiency (Beginner/Intermediate/Expert).
- **Experience & education** — work/education timeline.
- **Public portfolio** — `/[username]`, renders the chosen template, SEO metadata, view tracking, 404 when unpublished.
- **3 templates** — Minimal, Dark Pro, Gradient.
- **Resume PDF** — one-click single-page PDF at `/api/resume/[username]`.
- **Analytics** — every visit is tracked (device, referrer, timestamp) and charted with Recharts.

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and fill in real values:

```bash
cp .env.local .env.local.example   # then edit .env.local
```

Required variables (documented inline in `.env.local`):

- `MONGODB_URI`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` (unsigned preset used by the browser uploader)

3. Run the dev server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build && npm start
```

## Deployment

Ready for Vercel. Set all environment variables in the Vercel project settings and set `NEXTAUTH_URL` to your production URL. Add the OAuth callback URLs `https://<domain>/api/auth/callback/google` and `.../callback/github` in the respective provider consoles, and create an **unsigned** Cloudinary upload preset for client-side image uploads.

## Notes

- OAuth users are created automatically on first sign-in with a generated unique `username`.
- Drag-and-drop reordering uses `@hello-pangea/dnd` (a maintained, React 18–compatible drop-in for `react-beautiful-dnd`).
- SEO uses the App Router `generateMetadata` API (the modern replacement for `next/head`).
