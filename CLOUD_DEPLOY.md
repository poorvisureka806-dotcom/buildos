# BuildOS Cloud Deployment

This route does not require npm, npx, git, Supabase, or OpenAI on your computer.

## Upload to GitHub

1. Go to https://github.com/new.
2. Repository name: `buildos`.
3. Visibility: private or public.
4. Do not add a README, `.gitignore`, or license on GitHub because this folder already includes project files.
5. Click **Create repository**.
6. On the new empty repository page, choose **uploading an existing file**.
7. Open this folder on your computer:

```text
C:\Users\poorvi agarwal\Documents\Codex\2026-06-13\project-name-buildos-build-the-mvp\buildos
```

8. Select everything inside the `buildos` folder and drag it into GitHub's upload area.
9. Commit message: `Initial BuildOS MVP`.
10. Click **Commit changes**.

## Import to Vercel

1. Go to https://vercel.com/new.
2. Choose **Import Git Repository**.
3. Select the GitHub repo named `buildos`.
4. Framework Preset should show **Next.js**.
5. Root Directory should be the repo root. Leave it unchanged if you uploaded the contents of the `buildos` folder directly.
6. Build Command: `npm run build`.
7. Install Command: `npm install`.
8. Output Directory: leave blank.
9. Environment Variables: skip all of them for the first deployment.
10. Click **Deploy**.

## First Preview Test

After Vercel finishes, open the preview link and go to:

```text
/projects/new
```

Use this prompt:

```text
A simple marketplace where local chefs sell weekly meal plans, customers subscribe, leave reviews, and choose delivery windows.
```

Expected result: BuildOS generates structured outputs and the **Download ZIP** button downloads a project ZIP.

## Optional Environment Variables

These can be skipped for the first deployment:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY`
- `OPENAI_MODEL`

Without Supabase keys, auth shows local-mode messaging.
Without an OpenAI key, BuildOS uses mock AI responses.
