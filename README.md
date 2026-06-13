# BuildOS

BuildOS is a Next.js 14 MVP that turns one app or website idea into:

- Product requirements
- Features
- User stories
- Database schema
- User flows
- Wireframes
- UI design system
- Screen specifications
- Frontend code
- Downloadable ZIP project

## Stack

Next.js 14 App Router, TypeScript, Tailwind CSS, shadcn-style UI components, Supabase Auth/Postgres/Storage-ready setup, API routes, Zustand, React Query, JSZip, OpenAI API, and Vercel.

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Optional: add Supabase keys to enable real auth and database persistence.

4. Optional: add `OPENAI_API_KEY` to enable live AI generation. Without it, BuildOS uses structured mock responses so the MVP still runs locally.

5. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Supabase

Run `supabase/migrations/0001_buildos_schema.sql` in your Supabase SQL editor or through the Supabase CLI. The schema creates:

- `profiles`
- `projects`
- `artifacts`
- Row level security policies
- Auth trigger for profile creation

## Vercel

For the simplest cloud-first path, follow `CLOUD_DEPLOY.md`.

Set these environment variables in Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY`
- `OPENAI_MODEL`

Then deploy with the default Next.js preset.

## MVP behavior

BuildOS works without external keys. Missing OpenAI keys trigger mock AI artifacts, and missing Supabase keys leave auth in local-mode messaging. The user can still enter a prompt, see structured outputs, view frontend files, and download a ZIP.
